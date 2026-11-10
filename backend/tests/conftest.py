import os
import sys
from pathlib import Path
from dotenv import load_dotenv

# Ensure backend root is discoverable regardless of pytest working directory
backend_dir = Path(__file__).resolve().parents[1]
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

root_dir = backend_dir.parent
env_file = root_dir / '.env'
if env_file.exists():
    load_dotenv(env_file)

# Route test suite to dedicated test database
TEST_DB_URL = os.getenv(
    "TEST_DATABASE_URL",
    "postgresql+psycopg://postgres:postgres@127.0.0.1:5432/neuroinsight_test_db",
)
os.environ["DATABASE_URL"] = TEST_DB_URL

import pytest
from sqlalchemy import text
from neuroinsight.database import init_db_engine

test_engine, test_session_factory = init_db_engine(TEST_DB_URL)

@pytest.fixture(autouse=True)
def isolate_test_database():
    """Ensure every test executes against a pristine PostgreSQL schema."""
    with test_engine.begin() as conn:
        conn.execute(
            text(
                "TRUNCATE TABLE user_sessions, users, audit_logs, prediction_records, clinical_metadata, jobs, research_subjects, model_metadata CASCADE"
            )
        )
    yield
