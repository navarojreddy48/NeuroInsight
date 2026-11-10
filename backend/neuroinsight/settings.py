import os
from dataclasses import dataclass, field
from pathlib import Path
from dotenv import load_dotenv

# Ensure .env is loaded
env_file = Path(__file__).resolve().parents[2] / '.env'
if env_file.exists():
    load_dotenv(env_file)
else:
    load_dotenv()

@dataclass
class Settings:
    base: Path
    runtime: Path
    token: str
    origins: list[str]
    database_url: str = field(
        default_factory=lambda: os.getenv(
            'DATABASE_URL',
            'postgresql+psycopg://postgres:postgres@127.0.0.1:5432/neuroinsight_db'
        )
    )
    retention_hours: int = 24
    max_jobs: int = 3

    @classmethod
    def load(cls):
        base = Path(os.getenv('NEURO_PROJECT_BASE', r'D:\NeuroInsight New')).resolve()
        runtime = Path(os.getenv('NEURO_RUNTIME_DIR', str(base / 'NeuroInsight_Web_Portal_v1/runtime/platform'))).resolve()
        if not os.getenv('NEURO_RUNTIME_DIR'):
            runtime.relative_to(base)
        origins = [v.strip() for v in os.getenv('NEURO_ALLOWED_ORIGINS', 'http://127.0.0.1:4173').split(',') if v.strip()]
        if '*' in origins:
            raise RuntimeError('Explicit CORS origins are required.')
        database_url = os.getenv('DATABASE_URL', 'postgresql+psycopg://postgres:postgres@127.0.0.1:5432/neuroinsight_db')
        token = os.getenv('NEURO_SERVICE_TOKEN', '')
        retention = int(os.getenv('NEURO_RETENTION_HOURS', '24'))
        max_jobs = int(os.getenv('NEURO_MAX_PENDING_JOBS', '3'))
        return cls(base, runtime, token, origins, database_url, retention, max_jobs)
