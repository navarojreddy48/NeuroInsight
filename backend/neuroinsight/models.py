"""SQLAlchemy 2.0 declarative models for the NeuroInsight multimodal research platform."""
from datetime import datetime
from typing import Optional, List, Any
from sqlalchemy import (
    String,
    Text,
    Float,
    Integer,
    Boolean,
    DateTime,
    ForeignKey,
    UniqueConstraint,
    Index,
    func,
)
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column, relationship
from .database import Base

class ResearchSubject(Base):
    """Represents a research subject within clinical and imaging cohorts."""
    __tablename__ = "research_subjects"

    case_id: Mapped[str] = mapped_column(String(64), primary_key=True)
    cohort_group: Mapped[Optional[str]] = mapped_column(String(16), nullable=True)  # 'CN', 'MCI', 'AD'
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), onupdate=func.now()
    )

    # Relationships
    clinical_records: Mapped[List["ClinicalMetadata"]] = relationship(
        back_populates="subject", cascade="all, delete-orphan"
    )
    prediction_records: Mapped[List["PredictionRecord"]] = relationship(
        back_populates="subject"
    )

    def __repr__(self) -> str:
        return f"<ResearchSubject(case_id='{self.case_id}', cohort='{self.cohort_group}')>"


class ClinicalMetadata(Base):
    """Standardized demographic, psychometric, and genetic features."""
    __tablename__ = "clinical_metadata"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    case_id: Mapped[Optional[str]] = mapped_column(
        String(64), ForeignKey("research_subjects.case_id", ondelete="CASCADE"), nullable=True, index=True
    )
    age: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    sex: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)  # 1 = Male, 2 = Female
    education: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    mmse: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    adas_cog13: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    cdr_global: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    apoe4: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)  # 0 = Non-carrier, 1 = Carrier
    raw_json: Mapped[Optional[dict[str, Any]]] = mapped_column(JSONB, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())

    subject: Mapped[Optional["ResearchSubject"]] = relationship(back_populates="clinical_records")

    def __repr__(self) -> str:
        return f"<ClinicalMetadata(id={self.id}, case_id='{self.case_id}')>"


class Job(Base):
    """Asynchronous inference task lifecycle and telemetry record."""
    __tablename__ = "jobs"

    id: Mapped[str] = mapped_column(String(32), primary_key=True)
    owner: Mapped[str] = mapped_column(String(64), nullable=False, index=True)
    idem: Mapped[str] = mapped_column(String(128), nullable=False)
    fingerprint: Mapped[str] = mapped_column(String(64), nullable=False)
    case_id: Mapped[str] = mapped_column(String(64), nullable=False, index=True)
    status: Mapped[str] = mapped_column(String(32), nullable=False, default="queued", index=True)
    stage: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    created: Mapped[float] = mapped_column(Float, nullable=False, index=True)
    updated: Mapped[float] = mapped_column(Float, nullable=False, index=True)
    result: Mapped[Optional[dict[str, Any]]] = mapped_column(JSONB, nullable=True)
    error: Mapped[Optional[str]] = mapped_column(Text, nullable=True)

    __table_args__ = (
        UniqueConstraint("owner", "idem", name="uq_jobs_owner_idem"),
        Index("ix_jobs_owner_created", "owner", "created"),
    )

    # Relationships
    prediction_record: Mapped[Optional["PredictionRecord"]] = relationship(
        back_populates="job", cascade="all, delete-orphan", uselist=False
    )

    def __repr__(self) -> str:
        return f"<Job(id='{self.id}', case='{self.case_id}', status='{self.status}')>"


class PredictionRecord(Base):
    """Archival record of a completed diagnostic classification and attribution."""
    __tablename__ = "prediction_records"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    job_id: Mapped[str] = mapped_column(
        String(32), ForeignKey("jobs.id", ondelete="CASCADE"), unique=True, nullable=False, index=True
    )
    case_id: Mapped[Optional[str]] = mapped_column(
        String(64), ForeignKey("research_subjects.case_id", ondelete="SET NULL"), nullable=True, index=True
    )
    predicted_class: Mapped[str] = mapped_column(String(8), nullable=False)  # 'CN', 'MCI', 'AD'
    confidence: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    probabilities: Mapped[Optional[dict[str, Any]]] = mapped_column(JSONB, nullable=True)
    weights: Mapped[Optional[dict[str, Any]]] = mapped_column(JSONB, nullable=True)
    model_sha256: Mapped[str] = mapped_column(String(64), nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())

    job: Mapped["Job"] = relationship(back_populates="prediction_record")
    subject: Mapped[Optional["ResearchSubject"]] = relationship(back_populates="prediction_records")

    def __repr__(self) -> str:
        return f"<PredictionRecord(id={self.id}, job='{self.job_id}', class='{self.predicted_class}')>"


class ModelMetadata(Base):
    """Frozen model registry and checkpoint lineage parameters."""
    __tablename__ = "model_metadata"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    model_name: Mapped[str] = mapped_column(String(128), nullable=False)
    model_sha256: Mapped[str] = mapped_column(String(64), unique=True, nullable=False)
    pipeline_id: Mapped[str] = mapped_column(String(64), nullable=False)
    classes: Mapped[Optional[dict[str, Any]]] = mapped_column(JSONB, nullable=True)
    weights: Mapped[Optional[dict[str, Any]]] = mapped_column(JSONB, nullable=True)
    active: Mapped[bool] = mapped_column(Boolean, default=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())

    def __repr__(self) -> str:
        return f"<ModelMetadata(name='{self.model_name}', sha256='{self.model_sha256[:8]}...')>"


class AuditLog(Base):
    """Immutable audit trail for all research actions, queries, and downloads."""
    __tablename__ = "audit_logs"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    timestamp: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), index=True
    )
    owner: Mapped[Optional[str]] = mapped_column(String(64), nullable=True, index=True)
    action: Mapped[str] = mapped_column(String(64), nullable=False)
    case_id: Mapped[Optional[str]] = mapped_column(String(64), nullable=True, index=True)
    job_id: Mapped[Optional[str]] = mapped_column(String(32), nullable=True, index=True)
    details: Mapped[Optional[dict[str, Any]]] = mapped_column(JSONB, nullable=True)

    def __repr__(self) -> str:
        return f"<AuditLog(id={self.id}, action='{self.action}', job='{self.job_id}')>"


class User(Base):
    """Registered research platform user."""
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    email: Mapped[str] = mapped_column(String(255), unique=True, nullable=False, index=True)
    full_name: Mapped[str] = mapped_column(String(255), nullable=False)
    password_hash: Mapped[str] = mapped_column(String(255), nullable=False)
    role: Mapped[str] = mapped_column(String(32), nullable=False, default="researcher")
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), onupdate=func.now()
    )

    sessions: Mapped[List["UserSession"]] = relationship(
        back_populates="user", cascade="all, delete-orphan"
    )

    def __repr__(self) -> str:
        return f"<User(id={self.id}, email='{self.email}', role='{self.role}')>"


class UserSession(Base):
    """Active authenticated session token."""
    __tablename__ = "user_sessions"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    user_id: Mapped[int] = mapped_column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    token: Mapped[str] = mapped_column(String(128), unique=True, nullable=False, index=True)
    expires_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False, index=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())

    user: Mapped["User"] = relationship(back_populates="sessions")

    def __repr__(self) -> str:
        return f"<UserSession(id={self.id}, user_id={self.user_id})>"
