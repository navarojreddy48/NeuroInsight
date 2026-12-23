"""Sign-in protection and plain error messages."""
import json,secrets
import pytest
from fastapi.testclient import TestClient
from neuroinsight.api import create_app
from neuroinsight.auth import LoginGuard,password_problem,registration_allowed
from test_platform import FixtureAdapter,HEADERS,client,config,wait
from test_regional_models import FULL

def account(client,password='quiet-river-lamp-42'):
    email=secrets.token_hex(6)+'@example.test';r=client.post('/api/auth/register',json={'email':email,'full_name':'Test Person','password':password});return email,r
def test_weak_passwords_are_refused(client):
    for p in ['12345678','1234567890','password123','Password2026!','aaaaaaaaaaaa','short']:
        assert account(client,p)[1].status_code==422,p
    assert password_problem('Priyanka2026',name='Priyanka Rao') and password_problem('quiet-river-lamp-42') is None
    assert account(client)[1].status_code==201
def test_password_guessing_is_paused(client):
    email,_=account(client);login=lambda p:client.post('/api/auth/login',json={'email':email,'password':p})
    assert [login('wrong').status_code for _ in range(6)]==[401]*5+[429]
    r=login('quiet-river-lamp-42');assert r.status_code==429 and 'minutes' in r.json()['detail']
def test_pause_ends_and_success_resets():
    now=[0.];g=LoginGuard(lambda:now[0])
    for _ in range(5):g.failed('a','h')
    assert g.blocked('a','h')==15 and not g.blocked('b','h');now[0]=901;assert not g.blocked('a','h')
    for _ in range(4):g.failed('a','h')
    g.clear('a','h');g.failed('a','h');assert not g.blocked('a','h')
def test_accounts_only_from_this_computer(monkeypatch):
    monkeypatch.delenv('NEURO_ALLOW_REGISTRATION',raising=False);assert registration_allowed('127.0.0.1') and not registration_allowed('192.168.1.20')
    monkeypatch.setenv('NEURO_ALLOW_REGISTRATION','0');assert not registration_allowed('127.0.0.1')
def test_published_token_never_works(config):
    config.token='NeuroInsight-Local-Operator-Session-'+'Token-2026-Ready'
    with TestClient(create_app(config,FixtureAdapter)) as c:assert c.get('/api/health',headers={'Authorization':'Bearer '+config.token}).status_code==401
META={'tracer':'AV45','nominal_fwhm_mm':6,'static_3d':True,'paired_subject':True,'attenuation_corrected':True,'t1_weighted_mri':True}
def upload(client,name,key=None):
    client.app.state.raw_tools.ready=lambda:True
    return client.post('/api/predictions',headers=HEADERS|{'Idempotency-Key':key or secrets.token_hex(12)},data={'case_id':'CHECK-1','mode':'raw','clinical':json.dumps(FULL),'preparation':'{}','acknowledged':'true','raw_metadata':json.dumps(META)},files={'mri':(name,b'x'*300),'pet':(name,b'x'*300)})
def test_unreadable_scan_gives_a_reason(client):
    d=wait(client,upload(client,'scan.nii').json()['id']);assert d['status']=='failed' and 'could not be read' in d['error']
@pytest.mark.parametrize('name',['scan.jpg','scan.npy','scan.dcm'])
def test_wrong_file_type_is_explained(client,name):
    r=upload(client,name);assert r.status_code==422 and 'NIfTI' in r.json()['detail']
def test_half_copied_scan_is_caught_before_processing(client,tmp_path):
    import numpy as np,SimpleITK as sitk
    p=tmp_path/'a.nii.gz';sitk.WriteImage(sitk.GetImageFromArray(np.random.default_rng(0).random((40,40,40)).astype(np.float32)),str(p))
    from neuroinsight.raw_pipeline import RawHold,RawPipeline
    assert RawPipeline.image(p).GetSize()==(40,40,40)
    data=p.read_bytes();p.write_bytes(data[:len(data)//2])
    with pytest.raises(RawHold,match='incomplete or damaged'):RawPipeline.image(p)
def test_slices_are_upright():
    import numpy as np
    from neuroinsight.api import upright
    v=np.zeros((5,7,9));v[4,:,:]+=1;v[:,0,:]+=10;v[:,:,8]+=100   # top, front, patient's left
    axial,coronal,sagittal=[upright(v,2,a) for a in range(3)]
    assert axial.shape==(5+2,9) and axial[-1,4]>=10 and axial[3,0]>=100        # front at the top, left on the left
    assert coronal[-1,4]%10==1 and coronal[2,0]>=100 and sagittal[-1,3]%10==1 and sagittal[2,-1]>=10
