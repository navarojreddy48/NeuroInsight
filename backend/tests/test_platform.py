"""Controller and preprocessing tests use synthetic nonpatient inputs, not clinical evidence."""
import hashlib,io,json,sys,time,tempfile
from pathlib import Path
import numpy as np
import pytest
from fastapi.testclient import TestClient
from neuroinsight.api import create_app
from neuroinsight.settings import Settings
from neuroinsight.store import Store,Conflict
from neuroinsight.preprocessing import PreparationEngine

ROOT=Path(__file__).resolve().parents[2]
LOCKS=json.loads((ROOT/'backend/neuroinsight/contract.json').read_text())
TOKEN='test-operator-token-not-a-real-secret-1234567890'
HEADERS={'Authorization':'Bearer '+TOKEN,'Idempotency-Key':'synthetic-request-key-001'}
CLINICAL={'age':70,'sex':1,'mmse':28,'adas_cog13':None,'cdr_global':.5,'apoe4':0}
class FixtureAdapter:
    pipeline_id=LOCKS['pipeline_id']
    def predict(self,a,b,c):
        assert a.shape==b.shape==(1,128,128,128,1)
        return {'CN':.6,'MCI':.3,'AD':.1}
@pytest.fixture
def config():
    runtime=ROOT/'runtime/test_runs';runtime.mkdir(parents=True,exist_ok=True)
    with tempfile.TemporaryDirectory(dir=runtime) as t:
        yield Settings(ROOT.parent,Path(t),TOKEN,['http://127.0.0.1:4173'])
@pytest.fixture
def client(config):
    with TestClient(create_app(config,FixtureAdapter)) as c:yield c
def arrays():
    x=np.zeros((128,128,128,1),np.float32);x[30:90,30:90,30:90]=1
    def save(a):s=io.BytesIO();np.save(s,a,allow_pickle=False);return s.getvalue()
    return save(x),save(x*2)
def payload(a,b):
    q={'case_id':'SYNTHETIC-001','pipeline_id':LOCKS['pipeline_id'],'reviewed':True,'paired_subject':True,'registration_passed':True,'grid_mm':[2,2,2],'mri_sha256':hashlib.sha256(a).hexdigest(),'pet_sha256':hashlib.sha256(b).hexdigest()}
    return {'case_id':q['case_id'],'clinical':json.dumps(CLINICAL),'preparation':json.dumps(q),'mode':'prepared','acknowledged':'true'}
def send(client,a,b,data=None,key=None,names=None):
    return client.post('/api/predictions',headers=HEADERS|({'Idempotency-Key':key} if key else {}),data=data or payload(a,b),files={'mri':((names or ['mri.npy','pet.npy'])[0],a),'pet':((names or ['mri.npy','pet.npy'])[1],b)})
def wait(client,jid):
    for _ in range(100):
        d=client.get('/api/predictions/'+jid,headers=HEADERS).json()
        if d['status'] not in ['queued','running']:return d
        time.sleep(.02)
    raise AssertionError('Fixture worker did not complete.')
def test_auth_and_readiness(client):
    assert client.get('/api/health').status_code==401
    assert client.get('/api/model-info',headers=HEADERS).json()['encoded_clinical_count']==15
    assert client.get('/api/predictions',headers=HEADERS).json()['items']==[]
    assert client.get('/api/predictions/not-a-job',headers=HEADERS).status_code==404
    assert client.get('/api/health',headers=HEADERS).headers['cache-control']=='no-store'
def test_job_result_idempotency_and_cleanup(client,config):
    a,b=arrays();response=send(client,a,b);assert response.status_code==202,response.text
    jid=response.json()['id'];d=wait(client,jid)
    assert d['status']=='completed' and d['result']['predicted_class']=='CN'
    assert d['result']['explanations']['status']=='not_generated'
    assert not list((config.runtime/'uploads').iterdir())
    assert send(client,a,b).json()['id']==jid
    modified=payload(a,b);modified['clinical']=json.dumps(CLINICAL|{'mmse':27})
    assert send(client,a,b,modified).status_code==409
    assert client.get('/api/predictions/'+jid+'/report',headers=HEADERS).status_code==200
    assert len(client.get('/api/predictions',headers=HEADERS).json()['items'])==1
def test_invalid_inputs(client,config):
    a,b=arrays()
    assert send(client,b,a,payload(a,b)).status_code==422
    assert send(client,a,b,names=['../../fake.nii','pet.npy']).status_code==422
    data=payload(a,b);data['clinical']=json.dumps({'age':70})
    assert send(client,a,b,data).status_code==422
    data=payload(a,b);data['clinical']=json.dumps(CLINICAL|{'mmse':31})
    assert send(client,a,b,data).status_code==422
    bad=b'invalid array'.ljust(128,b'x')
    assert send(client,bad,b).status_code==422
    assert not list((config.runtime/'uploads').iterdir())
def test_failed_worker_never_returns_prediction(config):
    class Broken(FixtureAdapter):
        def predict(self,*args):raise RuntimeError('private internal details')
    with TestClient(create_app(config,Broken)) as c:
        a,b=arrays();jid=send(c,a,b).json()['id'];d=wait(c,jid)
        assert d['status']=='failed' and 'result' not in d and 'private internal' not in d['error']
        assert not list((config.runtime/'uploads').iterdir())
def test_startup_failure_is_not_ready(config):
    def broken():raise RuntimeError('missing weights')
    with TestClient(create_app(config,broken)) as c:
        assert c.get('/api/health',headers=HEADERS).json()['prepared_volume_inference'] is False
        a,b=arrays();assert send(c,a,b).status_code==503
def test_store_ownership_restart_and_retention(config):
    from sqlalchemy import text
    from neuroinsight.database import session_scope
    s=Store()
    j,_=s.create('owner','key','fingerprint','CASE-001')
    assert s.get(j['id'],'other') is None
    s.interrupted();assert s.get(j['id'],'owner')['status']=='interrupted'
    with session_scope(s.session_factory) as session:
        session.execute(text('UPDATE jobs SET updated = 0 WHERE id = :jid'), {'jid': j['id']})
    s.expired(24)
    assert s.get(j['id'],'owner') is None
    s.close()
def test_original_nifti_tensor_function(config):
    import SimpleITK as sitk
    engine=PreparationEngine(config.base,LOCKS)
    folder=config.runtime/'nifti';folder.mkdir()
    zz,yy,xx=np.mgrid[:96,:96,:96];mask=((xx-48)**2+(yy-48)**2+(zz-48)**2)<30**2
    roi=((xx-48)**2+(yy-48)**2+(zz-30)**2)<6**2
    values={'mri':(xx+2*yy+3*zz+np.sin(xx)).astype(np.float32),'pet':(1+xx/100+zz/300).astype(np.float32),'mask':mask.astype(np.uint8),'roi':roi.astype(np.uint8)}
    images=[]
    for key,array in values.items():
        image=sitk.GetImageFromArray(array);image.SetSpacing((2,2,2));image.SetOrigin((-96,-96,-96));sitk.WriteImage(image,str(folder/(key+'.nii.gz')));images.append(image)
    stages=[];a,b,metrics=engine.prepare(folder,'reviewed_nifti',stages.append)
    direct=engine.original_function()(*images,LOCKS['policy'])
    np.testing.assert_array_equal(a[0],direct[0]);np.testing.assert_array_equal(b[0],direct[1])
    assert a.shape==b.shape==(1,128,128,128,1)
    assert metrics['metrics']['PET_renormalized'] is False
    assert metrics['metrics']['tensor_array_order']=='ZYX1'
    assert 'Running original MRI / PET tensor preparation' in stages
def test_images_are_kept_as_long_as_the_result(tmp_path):
    import os,time
    from neuroinsight.artifacts import Artifacts
    store=Artifacts(tmp_path,720);old,recent='a'*32,'b'*32
    for jid,days in [(old,31),(recent,29)]:
        store.folder(jid).mkdir();store.finish(jid)
        then=time.time()-days*24*3600;os.utime(store.folder(jid)/'FINISHED.json',(then,then))
    store.purge()
    assert not store.folder(old).exists() and store.folder(recent).exists()
