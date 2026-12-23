"""Hybrid network: pinned weights, explanation sums, job behaviour and agreement with the held-out test. No patient data is stored here."""
import json
import numpy as np
import pytest
from neuroinsight.hybrid import EXPECTED_SHA,GROUPS,HybridNetwork,draw_gradcam
from test_platform import ROOT,arrays,client,config,payload,send,wait
from test_regional_models import FULL,measured,models

@pytest.fixture(scope='module')
def net():return HybridNetwork()
def scans():
    z=np.indices((128,)*3)-64.;ball=(z**2).sum(0)<40**2;r=np.random.default_rng(0)
    return np.where(ball,r.normal(size=ball.shape),0).astype(np.float32)[...,None],np.where(ball,1.2+.2*r.random(ball.shape),0).astype(np.float32)[...,None]
def test_changed_weights_are_refused(tmp_path):
    p=tmp_path/'m.npz';np.savez(p,meta=np.zeros(1))
    with pytest.raises(RuntimeError):HybridNetwork(p,EXPECTED_SHA)
def test_answer_is_the_published_variant(net):
    results=json.loads((ROOT.parent/'hybrid_dl_upgrade_v1/final_results/results/FINAL_RESULTS.json').read_text())['three']['hybrid network, set C, MRI+PET+clinical']
    assert {k:results[k] for k in net.meta['tested_on']}==net.meta['tested_on'] and net.meta['locked_model_sha256'].startswith('c6630f3799f0')
@pytest.mark.parametrize('gone',[[],['education'],['education','apoe4']])
def test_probabilities_weights_and_shares(net,gone):
    m,p=scans();a,e,cam=net.predict(m,p,measured(),FULL|{k:None for k in gone})
    assert sum(a['probabilities'].values())==pytest.approx(1) and sum(a['modality_weights'].values())==pytest.approx(1)
    assert a['predicted_class']==max(a['probabilities'],key=a['probabilities'].get)==e['towards'] and [t['name'] for t in e['totals']]==[g[0] for g in GROUPS]
    q=np.log(list(a['probabilities'].values()));base=np.log(net.fuse([np.zeros((1,20)),np.zeros((1,20)),np.zeros((1,10))])[0][0]);k=['CN','MCI','AD'].index(e['towards'])
    assert sum(t['value'] for t in e['totals'])==pytest.approx((q[k]-q.mean())-(base[k]-base.mean()),abs=1e-3)
    assert all(v.shape==(128,)*3 and 0<=v.min() and v.max()<=1 for v in cam.values())
def test_gradcam_colours_only_the_brain(net,tmp_path):
    from PIL import Image
    m,p=scans();a,_,cam=net.predict(m,p,measured(),FULL);share=draw_gradcam(m,p,{k:np.ones((128,)*3) for k in cam},tmp_path/'c.png')
    x=np.asarray(Image.open(tmp_path/'c.png').convert('RGB')).astype(int);assert x.shape[1]>1000
    brain=(np.indices((128,)*3)-64.)**2;assert share['mri']==pytest.approx((brain.sum(0)<40**2).mean(),rel=.01)
    colour=x.max(2)-x.min(2)>25;assert colour.any()
    h,w=x.shape[0]//2,x.shape[1]//3
    for r in range(2):
        for c in range(3):   # with a map that is hot everywhere, the corners outside the round "brain" must stay uncoloured
            q=colour[r*h:(r+1)*h,c*w:(c+1)*w];ys,xs=np.where(q);assert len(ys) and q[ys.min():ys.max()+1,xs.min():xs.max()+1].mean()<.9
def test_map_outside_the_brain_is_not_coloured(tmp_path):
    from PIL import Image
    m,p=scans();far=np.zeros((128,)*3);far[:10]=1;far[64,64,64]=.001;share=draw_gradcam(m,p,{'mri':far,'pet':far},tmp_path/'c.png',through_peak=True)
    x=np.asarray(Image.open(tmp_path/'c.png').convert('RGB')).astype(int);assert share['mri']<.01 and (x.max(2)-x.min(2)).max()<10
def run_with(client,regions=None):
    prepare=client.app.state.jobs.preprocessing.prepare
    def with_regions(*a):
        m,p,q=prepare(*a);return m,p,q|{'regional_measurements':regions or measured()}
    client.app.state.jobs.preprocessing.prepare=with_regions
    a,b=arrays();d=payload(a,b);d['clinical']=json.dumps(FULL);return wait(client,send(client,a,b,d).json()['id'])
def test_uploaded_scans_use_only_the_current_models(client):
    def never(*a):raise AssertionError('The earlier network must not run on uploaded scans.')
    client.app.state.jobs.model.predict=never
    r=run_with(client)['result'];g=r['regional_models'];want=models().predict(measured(),FULL)
    assert r['probabilities']==g['three_class']['probabilities'] and g['three_class']['model']=='hybrid_network_C' and r['model_sha256']==EXPECTED_SHA
    assert g['main_model']=='hybrid_network' and g['cn_vs_ad']==want['cn_vs_ad'] and g['baseline_three_class']==want['three_class']
    assert 'deep_learning' not in r and r['explanations']['status']=='not_generated' and g['gradcam_status']=='completed' and set(g['gradcam_inside_brain'])=={'mri','pet'}
def test_previous_gradcam_is_only_a_comparison(client,monkeypatch):
    jobs=client.app.state.jobs;jobs.model.eai_capable=True;calls=[]
    def previous(mri,pet,clinical,path):calls.append(clinical);path.write_bytes(b'png');return {'status':'completed','predicted_class':'CN','inside_brain':{'mri':1.,'pet':1.}}
    monkeypatch.setattr(jobs.preprocessing.explainer,'previous_gradcam',previous)
    d=run_with(client);g=d['result']['regional_models'];assert g['previous_gradcam']['predicted_class']=='CN' and 'education' not in calls[0]
    assert d['result']['probabilities']==g['three_class']['probabilities'] and 'deep_learning' not in d['result']
def test_failed_previous_gradcam_does_not_affect_the_result(client,monkeypatch):
    jobs=client.app.state.jobs;jobs.model.eai_capable=True
    def broken(*a):raise RuntimeError('x')
    monkeypatch.setattr(jobs.preprocessing.explainer,'previous_gradcam',broken)
    d=run_with(client);assert d['status']=='completed' and d['result']['regional_models']['previous_gradcam']=={'status':'failed'}
def test_nothing_is_predicted_without_the_network(client):
    client.app.state.jobs.hybrid=None;d=run_with(client);assert d['status']=='failed' and 'Nothing was predicted' in d['error'] and not d.get('result')
def test_reduced_segmentation_stops_the_analysis(client):
    d=run_with(client,measured()|{'segmentation_mode':'fast'});assert d['status']=='failed' and 'memory' in d['error']
def test_invalid_scan_stops_the_network(net):
    m,p=scans();m[0]=np.nan
    with pytest.raises(ValueError):net.predict(m,p,measured(),FULL)
def test_health_reports_the_current_models(client):
    from test_platform import HEADERS
    h=client.get('/api/health',headers=HEADERS).json();assert h['ready'] and h['hybrid_network'] and h['model_sha256']==EXPECTED_SHA
