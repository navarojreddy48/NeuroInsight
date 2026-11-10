"""Database configuration and session management for NeuroInsight using SQLAlchemy 2.0."""
import os
import logging
from contextlib import contextmanager
from typing import Generator
from pathlib import Path
from dotenv import load_dotenv
from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker, Session, DeclarativeBase

logger = logging.getLogger('neuroinsight.database')

# Ensure environment variables are loaded
env_file = Path(__file__).resolve().parents[2] / '.env'
if env_file.exists():
    load_dotenv(env_file)
else:
    load_dotenv()

DEFAULT_DATABASE_URL = "postgresql+psycopg://postgres:postgres@127.0.0.1:5432/neuroinsight_db"

def get_database_url() -> str:
    url = os.getenv("DATABASE_URL", DEFAULT_DATABASE_URL)
    # Ensure psycopg dialect is specified if standard postgresql:// is provided
    if url.startswith("postgresql://"):
        url = url.replace("postgresql://", "postgresql+psycopg://", 1)
    return url

class Base(DeclarativeBase):
    """Base declarative class for all NeuroInsight SQLAlchemy 2.0 models."""
    pass

# Global engine and sessionmaker
engine = None
SessionLocal = None

def init_db_engine(database_url: str | None = None):
    global engine, SessionLocal
    target_url = database_url or get_database_url()
    
    # Configure production-ready connection pool
    engine = create_engine(
        target_url,
        pool_size=10,
        max_overflow=20,
        pool_pre_ping=True,
        pool_recycle=300,
        echo=False,
    )
    SessionLocal = sessionmaker(
        bind=engine,
        autoflush=False,
        expire_on_commit=False,
    )
    return engine, SessionLocal

# Initialize default engine on module load
init_db_engine()

def get_db() -> Generator[Session, None, None]:
    """FastAPI dependency for injecting database sessions per request."""
    if SessionLocal is None:
        init_db_engine()
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@contextmanager
def session_scope(custom_session_factory=None) -> Generator[Session, None, None]:
    """Provide a transactional scope around a series of database operations."""
    factory = custom_session_factory or SessionLocal
    if factory is None:
        init_db_engine()
        factory = SessionLocal
    session = factory()
    try:
        yield session
        session.commit()
    except Exception:
        session.rollback()
        raise
    finally:
        session.close()

def check_db_connection(target_engine=None) -> tuple[bool, str]:
    """Verify active database connectivity and return status tuple (ready, message)."""
    eng = target_engine or engine
    if eng is None:
        return False, "Database engine has not been initialized."
    try:
        with eng.connect() as conn:
            conn.execute(text("SELECT 1"))
        return True, "PostgreSQL connection verified."
    except Exception as exc:
        logger.error(f"PostgreSQL connection check failed: {exc}")
        return False, f"Database connection error: {exc}"

def close_db_engine():
    """Dispose of engine connection pool on application shutdown."""
    global engine, SessionLocal
    if engine is not None:
        engine.dispose()
        logger.info("Database engine connections disposed.")
