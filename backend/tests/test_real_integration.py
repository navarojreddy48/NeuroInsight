"""Runs only when the authentic frozen model/reference bundle is materialized.
Never fall back to a fixture adapter in this integration test.
"""
import json,os,time
from pathlib import Path
import numpy as np
import pytest
from fastapi.testclient import TestClient
from neuroinsight.api import create_app
from neuroinsight.settings import Settings

ROOT=Path(__file__).resolve().parents[2]
ASSETS=ROOT/'runtime/model_assets'
@pytest.mark.skipif(not (ASSETS/'PATHS.json').exists(),reason='Canonical ensemble and real prepared reference volumes are absent locally; no mock integration substitute.')
def test_real_frozen_model_api_roundtrip(monkeypatch):
    paths=json.loads((ASSETS/'PATHS.json').read_text())
    for k,v in paths.items():monkeypatch.setenv(k,v)
    monkeypatch.setenv('NEURO_ENABLE_PREPARED_INFERENCE','1')
    token='real-local-integration-test-token-1234567890'
    settings=Settings(ROOT.parent,ROOT/'runtime/real_integration',token,['http://127.0.0.1:4173'])
    headers={'Authorization':'Bearer '+token,'Idempotency-Key':'real-reference-'+str(time.time_ns())}
    package=Path(paths['NEURO_MODEL_PACKAGE'])
    row=next(r for r in json.loads((package/'VALIDATION82_MANIFEST.json').read_text())['rows'] if r['subject_id']==os.environ['NEURO_REFERENCE_CASE'])
    clinical={k:float(v) if v is not None else None for k,v in row['clinical'].items()}
    q=json.loads((ASSETS/'reference_preparation.json').read_text())
    with TestClient(create_app(settings)) as client:
        assert client.get('/api/health',headers=headers).json()['ready'] is True
        with (ASSETS/'mri.npy').open('rb') as mri,(ASSETS/'pet.npy').open('rb') as pet:
            response=client.post('/api/predictions',headers=headers,data={'case_id':row['subject_id'],'mode':'prepared','clinical':json.dumps(clinical),'preparation':json.dumps(q),'acknowledged':'true'},files={'mri':('mri.npy',mri),'pet':('pet.npy',pet)})
        assert response.status_code==202,response.text
        jid=response.json()['id'];end=time.monotonic()+600
        while time.monotonic()<end:
            value=client.get('/api/predictions/'+jid,headers=headers).json()
            if value['status'] not in ['queued','running']:break
            time.sleep(.5)
        assert value['status']=='completed',value
        p=value['result']['probabilities']
        np.testing.assert_allclose([p[k] for k in ['CN','MCI','AD']],[.6410650014877319,.2953813374042511,.06355367600917816],atol=2.5e-5,rtol=2e-5)
        report={'status':'REAL_MODEL_API_ROUNDTRIP_PASSED','subject_id':row['subject_id'],'job_id':jid,'probabilities':p,'mock_model':False,'test_partition_accessed':False}
        # Holds a real participant ID, so it stays in the untracked runtime folder.
        (ROOT/'runtime/REAL_MODEL_INTEGRATION.json').write_text(json.dumps(report,indent=2))
