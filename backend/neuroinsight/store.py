"""PostgreSQL repository using SQLAlchemy 2.0.
Token-scoped research jobs, audit telemetry, and prediction records.
"""
import json
import logging
import time
import uuid
from typing import Any, Dict, List, Optional, Tuple

from sqlalchemy import select, func, delete, update
from sqlalchemy.orm import Session, sessionmaker

from .database import (
    Base,
    init_db_engine,
    session_scope,
    get_database_url,
    SessionLocal,
    engine as default_engine,
)
from .models import Job, ResearchSubject, ClinicalMetadata, PredictionRecord, AuditLog

logger = logging.getLogger("neuroinsight.store")


class Conflict(Exception):
    """Raised when request violates idempotency or queue saturation constraints."""
    pass


def to_dict(job: Job) -> Dict[str, Any]:
    """Convert SQLAlchemy Job model instance to dictionary representation."""
    res = job.result
    if isinstance(res, str):
        try:
            res = json.loads(res)
        except Exception:
            pass

    return {
        "id": job.id,
        "owner": job.owner,
        "idem": job.idem,
        "fingerprint": job.fingerprint,
        "case_id": job.case_id,
        "status": job.status,
        "stage": job.stage,
        "created": job.created,
        "updated": job.updated,
        "result": res,
        "error": job.error,
    }


class Store:
    """PostgreSQL-backed store for prediction jobs, subjects, and audit records."""

    def __init__(self, database_url_or_path: Any = None, session_factory: Optional[sessionmaker] = None):
        if session_factory is not None:
            self.session_factory = session_factory
            self._custom_engine = None
        elif database_url_or_path is not None:
            raw = str(database_url_or_path)
            if raw.startswith("postgresql"):
                self._custom_engine, self.session_factory = init_db_engine(raw)
            else:
                # If path or non-postgres URL is provided, use default PostgreSQL config
                self.session_factory = SessionLocal or init_db_engine()[1]
                self._custom_engine = None
        else:
            self.session_factory = SessionLocal or init_db_engine()[1]
            self._custom_engine = None

    def create(
        self,
        owner: str,
        idem: str,
        fingerprint: str,
        case_id: str,
        max_pending: int = 3,
    ) -> Tuple[Dict[str, Any], bool]:
        """Create or retrieve idempotent prediction job within a database transaction."""
        with session_scope(self.session_factory) as session:
            # 1. Check idempotency
            existing = session.execute(
                select(Job).where(Job.owner == owner, Job.idem == idem)
            ).scalar_one_or_none()

            if existing is not None:
                if existing.fingerprint != fingerprint:
                    raise Conflict("Idempotency key was already used for different inputs.")
                return to_dict(existing), False

            # 2. Check active queue limit
            pending_count = session.execute(
                select(func.count())
                .select_from(Job)
                .where(Job.status.in_(["queued", "running"]))
            ).scalar_one()

            if pending_count >= max_pending:
                raise Conflict("Research queue is full. Try again after a running analysis completes.")

            # 3. Create new Job record
            now = time.time()
            jid = uuid.uuid4().hex
            job = Job(
                id=jid,
                owner=owner,
                idem=idem,
                fingerprint=fingerprint,
                case_id=case_id,
                status="queued",
                stage="Queued for the local inference worker",
                created=now,
                updated=now,
                result=None,
                error=None,
            )
            session.add(job)

            # 4. Ensure ResearchSubject exists
            subject = session.get(ResearchSubject, case_id)
            if subject is None:
                session.add(ResearchSubject(case_id=case_id))

            # 5. Log audit trail
            session.add(
                AuditLog(
                    owner=owner,
                    action="PREDICTION_QUEUED",
                    case_id=case_id,
                    job_id=jid,
                    details={"idem": idem, "fingerprint": fingerprint},
                )
            )

            session.flush()
            return to_dict(job), True

    def get(self, jid: str, owner: str) -> Optional[Dict[str, Any]]:
        """Retrieve job record by ID and owner."""
        with session_scope(self.session_factory) as session:
            job = session.execute(
                select(Job).where(Job.id == jid, Job.owner == owner)
            ).scalar_one_or_none()
            return to_dict(job) if job is not None else None

    def list(self, owner: str) -> List[Dict[str, Any]]:
        """Retrieve latest jobs for the authorized owner."""
        with session_scope(self.session_factory) as session:
            jobs = session.execute(
                select(Job)
                .where(Job.owner == owner)
                .order_by(Job.created.desc())
                .limit(100)
            ).scalars().all()
            return [to_dict(j) for j in jobs]

    def update(self, jid: str, **fields: Any) -> None:
        """Update job fields, create structured prediction records, and log telemetry."""
        allowed = {"status", "stage", "result", "error"}
        if set(fields) - allowed:
            raise ValueError("Unsupported job field.")

        now = time.time()
        with session_scope(self.session_factory) as session:
            job = session.get(Job, jid)
            if job is None:
                return

            for k, v in fields.items():
                setattr(job, k, v)
            job.updated = now

            # If job succeeded, persist structured PredictionRecord and AuditLog
            if fields.get("status") == "completed" and fields.get("result"):
                res = fields["result"]
                if isinstance(res, str):
                    try:
                        res = json.loads(res)
                    except Exception:
                        res = {}

                pred_class = res.get("predicted_class", "MCI")
                probs = res.get("probabilities", {})
                conf = probs.get(pred_class) if probs else None

                # Upsert PredictionRecord
                existing_rec = session.execute(
                    select(PredictionRecord).where(PredictionRecord.job_id == jid)
                ).scalar_one_or_none()

                if existing_rec is None:
                    rec = PredictionRecord(
                        job_id=jid,
                        case_id=job.case_id,
                        predicted_class=pred_class,
                        confidence=conf,
                        probabilities=probs,
                        weights=res.get("weights"),
                        model_sha256=res.get("model_sha256", ""),
                    )
                    session.add(rec)
                else:
                    existing_rec.predicted_class = pred_class
                    existing_rec.confidence = conf
                    existing_rec.probabilities = probs
                    existing_rec.weights = res.get("weights")
                    existing_rec.model_sha256 = res.get("model_sha256", "")

                session.add(
                    AuditLog(
                        owner=job.owner,
                        action="PREDICTION_COMPLETED",
                        case_id=job.case_id,
                        job_id=jid,
                        details={"predicted_class": pred_class, "confidence": conf},
                    )
                )

            elif fields.get("status") == "failed":
                session.add(
                    AuditLog(
                        owner=job.owner,
                        action="PREDICTION_FAILED",
                        case_id=job.case_id,
                        job_id=jid,
                        details={"error": fields.get("error")},
                    )
                )

    def interrupted(self) -> None:
        """Mark active in-flight jobs as interrupted on server restart."""
        now = time.time()
        with session_scope(self.session_factory) as session:
            session.execute(
                update(Job)
                .where(Job.status.in_(["queued", "running"]))
                .values(
                    status="interrupted",
                    stage="Service restarted; inputs were cleared",
                    error="The previous process stopped before completion. Review and resubmit with a new request key.",
                    updated=now,
                )
            )

    def expired(self, hours: float) -> None:
        """Purge jobs that have exceeded retention threshold."""
        cutoff = time.time() - (hours * 3600)
        with session_scope(self.session_factory) as session:
            session.execute(
                delete(Job).where(
                    Job.updated < cutoff,
                    ~Job.status.in_(["queued", "running"]),
                )
            )

    def close(self) -> None:
        """Cleanly close connection resources."""
        if self._custom_engine is not None:
            self._custom_engine.dispose()


def public(row: Dict[str, Any], include_result: bool = False) -> Dict[str, Any]:
    """Format dictionary representation for public API responses matching frontend contracts."""
    answer = {
        k: row.get(k)
        for k in ["id", "case_id", "status", "stage", "created", "updated", "error"]
    }

    result = row.get("result")
    if isinstance(result, str):
        try:
            result = json.loads(result)
        except Exception:
            result = None

    if result:
        answer["predicted_class"] = result.get("predicted_class")

    if include_result and result:
        answer["result"] = result

    return answer
