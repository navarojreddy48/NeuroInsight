"""PostgreSQL integration tests verifying connection, schema, CRUD, constraints, and API compatibility."""
import json
import os
import time
import uuid
import pytest
from sqlalchemy import select, text, func
from sqlalchemy.exc import IntegrityError
from fastapi.testclient import TestClient

from neuroinsight.database import (
    Base,
    init_db_engine,
    session_scope,
    get_db,
    check_db_connection,
    close_db_engine,
)
from neuroinsight.models import (
    Job,
    ResearchSubject,
    ClinicalMetadata,
    PredictionRecord,
    ModelMetadata,
    AuditLog,
)
from neuroinsight.store import Store, Conflict, public
from neuroinsight.api import create_app
from neuroinsight.settings import Settings

TEST_DB_URL = os.getenv(
    "TEST_DATABASE_URL",
    "postgresql+psycopg://postgres:postgres@127.0.0.1:5432/neuroinsight_test_db",
)


@pytest.fixture(scope="module")
def pg_engine_and_factory():
    """Module-level PostgreSQL engine connected to the dedicated test database."""
    engine, factory = init_db_engine(TEST_DB_URL)
    ready, msg = check_db_connection(engine)
    assert ready, f"PostgreSQL test database connection failed: {msg}"
    yield engine, factory
    engine.dispose()


@pytest.fixture(autouse=True)
def clean_tables(pg_engine_and_factory):
    """Truncate tables before each test to maintain strict test isolation."""
    engine, _ = pg_engine_and_factory
    with engine.begin() as conn:
        conn.execute(
            text(
                "TRUNCATE TABLE audit_logs, prediction_records, clinical_metadata, jobs, research_subjects, model_metadata CASCADE"
            )
        )
    yield


def test_postgres_connection_and_schema(pg_engine_and_factory):
    """Verify live PostgreSQL 16 connectivity and active schema."""
    engine, _ = pg_engine_and_factory
    with engine.connect() as conn:
        version = conn.execute(text("SELECT version()")).scalar()
        assert "PostgreSQL" in version
        tables = conn.execute(
            text(
                "SELECT table_name FROM information_schema.tables WHERE table_schema = current_schema() ORDER BY table_name"
            )
        ).scalars().all()
        assert "jobs" in tables
        assert "research_subjects" in tables
        assert "clinical_metadata" in tables
        assert "prediction_records" in tables
        assert "model_metadata" in tables
        assert "audit_logs" in tables


def test_session_lifecycle_and_transaction_rollback(pg_engine_and_factory):
    """Verify session creation, transaction commit, and safe rollback on error."""
    _, factory = pg_engine_and_factory

    # 1. Commit transaction
    with session_scope(factory) as session:
        subject = ResearchSubject(case_id="SUBJ-TX-001", cohort_group="CN")
        session.add(subject)

    with session_scope(factory) as session:
        found = session.get(ResearchSubject, "SUBJ-TX-001")
        assert found is not None
        assert found.cohort_group == "CN"

    # 2. Rollback transaction on exception
    with pytest.raises(RuntimeError):
        with session_scope(factory) as session:
            session.add(ResearchSubject(case_id="SUBJ-TX-ROLLBACK", cohort_group="AD"))
            raise RuntimeError("Forced simulation error")

    with session_scope(factory) as session:
        assert session.get(ResearchSubject, "SUBJ-TX-ROLLBACK") is None


def test_crud_operations_all_entities(pg_engine_and_factory):
    """Verify CRUD operations across all six core PostgreSQL tables."""
    _, factory = pg_engine_and_factory

    with session_scope(factory) as session:
        # Create Subject
        subj = ResearchSubject(case_id="SUBJ-DEMO-0001", cohort_group="MCI")
        session.add(subj)

        # Create Clinical Metadata
        clin = ClinicalMetadata(
            case_id="SUBJ-DEMO-0001",
            age=72.5,
            sex=1,
            education=16.0,
            mmse=27.0,
            adas_cog13=18.5,
            cdr_global=0.5,
            apoe4=1,
            raw_json={"apoe4_alleles": [3, 4]},
        )
        session.add(clin)

        # Create Job
        now = time.time()
        job = Job(
            id="job1234567890abcdef1234567890ab",
            owner="researcher_alpha",
            idem="idem-key-001",
            fingerprint="fp-sha256-test",
            case_id="SUBJ-DEMO-0001",
            status="completed",
            stage="Completed",
            created=now,
            updated=now,
            result={"predicted_class": "MCI", "probabilities": {"CN": 0.3, "MCI": 0.6, "AD": 0.1}},
        )
        session.add(job)

        # Create Prediction Record
        rec = PredictionRecord(
            job_id="job1234567890abcdef1234567890ab",
            case_id="SUBJ-DEMO-0001",
            predicted_class="MCI",
            confidence=0.60,
            probabilities={"CN": 0.3, "MCI": 0.6, "AD": 0.1},
            weights={"mri": 0.1, "pet": 0.2, "clinical": 0.7},
            model_sha256="6dbdfa82eba42eaf097acb4b4fc93228eb25bfb8cf3b8d3955b9b8445d71adfe",
        )
        session.add(rec)

        # Create Model Metadata
        model = ModelMetadata(
            model_name="ResNet3D-LateFusion-v2",
            model_sha256="6dbdfa82eba42eaf097acb4b4fc93228eb25bfb8cf3b8d3955b9b8445d71adfe",
            pipeline_id="neuroinsight.pipeline.v1",
            classes={"classes": ["CN", "MCI", "AD"]},
            weights={"mri": 0.1, "pet": 0.2, "clinical": 0.7},
            active=True,
        )
        session.add(model)

        # Create Audit Log
        audit = AuditLog(
            owner="researcher_alpha",
            action="PREDICTION_SUBMITTED",
            case_id="SUBJ-DEMO-0001",
            job_id="job1234567890abcdef1234567890ab",
            details={"modalities": ["mri", "pet", "clinical"]},
        )
        session.add(audit)

    # Verify retrieval
    with session_scope(factory) as session:
        j = session.get(Job, "job1234567890abcdef1234567890ab")
        assert j is not None
        assert j.case_id == "SUBJ-DEMO-0001"
        assert j.prediction_record is not None
        assert j.prediction_record.predicted_class == "MCI"
        assert j.prediction_record.confidence == 0.60

        audits = session.execute(
            select(AuditLog).where(AuditLog.case_id == "SUBJ-DEMO-0001")
        ).scalars().all()
        assert len(audits) == 1
        assert audits[0].action == "PREDICTION_SUBMITTED"


def test_unique_constraint_owner_idem(pg_engine_and_factory):
    """Verify that duplicate (owner, idem) violates the unique constraint in PostgreSQL."""
    _, factory = pg_engine_and_factory
    now = time.time()

    with session_scope(factory) as session:
        j1 = Job(
            id=uuid.uuid4().hex,
            owner="owner_a",
            idem="shared_idem_key",
            fingerprint="fp1",
            case_id="CASE_A",
            status="queued",
            created=now,
            updated=now,
        )
        session.add(j1)

    # Attempt inserting duplicate (owner_a, shared_idem_key)
    with pytest.raises(IntegrityError):
        with session_scope(factory) as session:
            j2 = Job(
                id=uuid.uuid4().hex,
                owner="owner_a",
                idem="shared_idem_key",
                fingerprint="fp2",
                case_id="CASE_B",
                status="queued",
                created=now,
                updated=now,
            )
            session.add(j2)


def test_foreign_key_cascade_deletion(pg_engine_and_factory):
    """Verify foreign key constraint and cascade deletion on Job -> PredictionRecord."""
    _, factory = pg_engine_and_factory
    jid = uuid.uuid4().hex
    now = time.time()

    with session_scope(factory) as session:
        session.add(ResearchSubject(case_id="C-1"))
        job = Job(
            id=jid,
            owner="user1",
            idem="idem-cascade",
            fingerprint="fp",
            case_id="C-1",
            status="completed",
            created=now,
            updated=now,
        )
        session.add(job)
        rec = PredictionRecord(
            job_id=jid,
            case_id="C-1",
            predicted_class="CN",
            confidence=0.85,
            model_sha256="test-sha",
        )
        session.add(rec)

    # Verify record was created
    with session_scope(factory) as session:
        assert session.execute(
            select(PredictionRecord).where(PredictionRecord.job_id == jid)
        ).scalar_one_or_none() is not None

        # Delete job
        job_to_delete = session.get(Job, jid)
        session.delete(job_to_delete)

    # Verify prediction record was cascaded
    with session_scope(factory) as session:
        assert session.execute(
            select(PredictionRecord).where(PredictionRecord.job_id == jid)
        ).scalar_one_or_none() is None


def test_store_repository_idempotency_and_queue(pg_engine_and_factory):
    """Verify Store create, duplicate check, fingerprint conflict, and queue saturation."""
    _, factory = pg_engine_and_factory
    store = Store(session_factory=factory)

    # 1. First creation
    j1, created = store.create("owner1", "idem-1", "fp-1", "CASE-001", max_pending=2)
    assert created is True
    assert j1["status"] == "queued"

    # 2. Duplicate submission with same fingerprint returns existing
    j1_dup, created2 = store.create("owner1", "idem-1", "fp-1", "CASE-001", max_pending=2)
    assert created2 is False
    assert j1_dup["id"] == j1["id"]

    # 3. Duplicate idempotency key with DIFFERENT fingerprint raises Conflict
    with pytest.raises(Conflict, match="Idempotency key was already used"):
        store.create("owner1", "idem-1", "fp-DIFFERENT", "CASE-001", max_pending=2)

    # 4. Create second pending job
    j2, created_j2 = store.create("owner1", "idem-2", "fp-2", "CASE-002", max_pending=2)
    assert created_j2 is True

    # 5. Third pending job exceeds max_pending=2 -> Conflict
    with pytest.raises(Conflict, match="Research queue is full"):
        store.create("owner1", "idem-3", "fp-3", "CASE-003", max_pending=2)


def test_store_update_creates_prediction_record_and_audit(pg_engine_and_factory):
    """Verify updating a completed job automatically persists PredictionRecord and AuditLog."""
    _, factory = pg_engine_and_factory
    store = Store(session_factory=factory)

    j, _ = store.create("owner_audited", "idem-up", "fp-up", "CASE-AUDIT-01")
    jid = j["id"]

    result_payload = {
        "predicted_class": "AD",
        "probabilities": {"CN": 0.05, "MCI": 0.15, "AD": 0.80},
        "weights": {"mri": 0.1, "pet": 0.2, "clinical": 0.7},
        "model_sha256": "6dbdfa82eba42eaf097acb4b4fc93228eb25bfb8cf3b8d3955b9b8445d71adfe",
    }

    store.update(jid, status="completed", stage="Completed; uploaded volumes cleared", result=result_payload)

    # Verify Job updated
    updated = store.get(jid, "owner_audited")
    assert updated["status"] == "completed"
    assert updated["result"]["predicted_class"] == "AD"

    # Verify PredictionRecord in PostgreSQL
    with session_scope(factory) as session:
        rec = session.execute(
            select(PredictionRecord).where(PredictionRecord.job_id == jid)
        ).scalar_one()
        assert rec.predicted_class == "AD"
        assert rec.confidence == 0.80

        # Verify audit logs
        audits = session.execute(
            select(AuditLog).where(AuditLog.job_id == jid).order_by(AuditLog.id.asc())
        ).scalars().all()
        assert len(audits) == 2
        assert audits[0].action == "PREDICTION_QUEUED"
        assert audits[1].action == "PREDICTION_COMPLETED"


def test_api_compatibility_and_db_dependency(pg_engine_and_factory, tmp_path):
    """Verify FastAPI endpoints integrate with PostgreSQL sessions via Depends(get_db)."""
    _, factory = pg_engine_and_factory
    token = "test-token-postgres-integration-1234567890"

    settings = Settings(
        base=tmp_path,
        runtime=tmp_path / "runtime",
        token=token,
        origins=["http://127.0.0.1:4173"],
        database_url=TEST_DB_URL,
    )

    class DummyAdapter:
        pipeline_id = "test.pipeline"

    app = create_app(settings, DummyAdapter)

    # Override get_db dependency to point to the test session
    def override_get_db():
        session = factory()
        try:
            yield session
        finally:
            session.close()

    fastapi_app = getattr(app, 'app', app)
    fastapi_app.dependency_overrides[get_db] = override_get_db

    headers = {"Authorization": f"Bearer {token}"}

    with TestClient(app) as client:
        # 1. Health check includes PostgreSQL status
        health = client.get("/api/health", headers=headers).json()
        assert health["database"] == "postgresql"
        assert health["database_connected"] is True

        # 2. History returns clean empty list
        history = client.get("/api/predictions", headers=headers).json()
        assert history["items"] == []

        # 3. Create job directly via store
        import hashlib
        owner_hash = hashlib.sha256(token.encode()).hexdigest()
        store = fastapi_app.state.store
        j, _ = store.create(
            owner_hash,
            "idem-api-test",
            "fp-api",
            "CASE-API-1",
        )

        # 4. Status endpoint
        status_res = client.get(f"/api/predictions/{j['id']}/status", headers=headers)
        assert status_res.status_code == 200
        assert status_res.json()["case_id"] == "CASE-API-1"
        assert status_res.json()["status"] == "queued"
        status_res = client.get(f"/api/predictions/{j['id']}/status", headers={"Authorization": f"Bearer {token}"})
        # Note: request.state.owner matches token hash
