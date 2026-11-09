import os
from dataclasses import dataclass
from pathlib import Path

@dataclass
class Settings:
    base:Path
    runtime:Path
    token:str
    origins:list[str]
    retention_hours:int=24
    max_jobs:int=3
    @classmethod
    def load(cls):
        base=Path(os.getenv('NEURO_PROJECT_BASE',r'D:\NeuroInsight New')).resolve()
        runtime=Path(os.getenv('NEURO_RUNTIME_DIR',str(base/'NeuroInsight_Web_Portal_v1/runtime/platform'))).resolve()
        if not os.getenv('NEURO_RUNTIME_DIR'):
            runtime.relative_to(base)
        origins=[v.strip() for v in os.getenv('NEURO_ALLOWED_ORIGINS','http://127.0.0.1:4173').split(',') if v.strip()]
        if '*' in origins:raise RuntimeError('Explicit CORS origins are required.')
        return cls(base,runtime,os.getenv('NEURO_SERVICE_TOKEN',''),origins)
