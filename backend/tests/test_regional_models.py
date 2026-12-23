"""Regional models: parity with the frozen originals, model choice and job behaviour. No patient data is stored here."""
import json
import numpy as np
import pytest
from neuroinsight.jobs import Jobs
from neuroinsight.regional import EXPECTED_SHA,RegionalModels,features,measure
from test_platform import ROOT,CLINICAL,HEADERS,arrays,client,config,payload,send,wait

RESULTS=ROOT.parent/'new_subject_test_v1'
FULL={'age':75.,'sex':2,'education':16.,'apoe4':1,'mmse':26.,'adas_cog13':18.,'cdr_global':.5}
def models():return RegionalModels(expected=EXPECTED_SHA)
def measured():
    ids=models().ids;return {'segmentation_mode':'standard','label_ids':ids,'volumes_mm3':[3000.+100*i for i in range(len(ids))],'regional_ratio':[1.2+.01*i for i in range(len(ids))]}
def test_changed_model_file_is_refused(tmp_path):
    p=tmp_path/'m.json';p.write_text('{}')
    with pytest.raises(RuntimeError):RegionalModels(p,EXPECTED_SHA)
@pytest.mark.skipif(not (RESULTS/'SCAN_RESULTS.json').exists(),reason='Study results are not on this computer.')
def test_reproduces_the_published_cn_vs_ad_predictions():
    import csv
    saved=json.loads((RESULTS/'SCAN_RESULTS.json').read_text());m=models();n=0
    with open(ROOT.parent/'independent_cohort_readiness_v1/NEW_SUBJECT_CLINICAL_SOURCE_COVERAGE.csv',encoding='utf-8-sig',newline='') as source:c={x['subject_id']:x for x in csv.DictReader(source)}
    def num(v):
        try:return float(v)
        except ValueError:return np.nan
    for sid,p in zip(saved['subjects'],saved['probabilities']['cnad_image_demo']):
        r=c[sid];f=json.loads((RESULTS/'colab_results'/(sid+'.json')).read_text());v={'age':num(r['MRI_age_values_exact_imageID']),'sex':{'Male':1,'Female':2}[r['sex_source_values']],'education':num(r['education_values']) if r['education_consistent']=='True' else np.nan,'apoe4':num(r['APOE4_copy_count_candidate']) if r['APOE_genotype_consistent']=='True' else np.nan}
        got=m.predict(f,{'mmse':26,'adas_cog13':18,'cdr_global':.5}|{k:None if np.isnan(x) else x for k,x in v.items()})['cn_vs_ad']['probabilities'];np.testing.assert_allclose([got['CN'],got['AD']],p,atol=1e-9);n+=1
    assert n==123
def test_measure_counts_volume_and_mean_uptake():
    labels=np.array([[[2,2,0],[41,41,41]]]);ratio=np.array([[[1.,3.,9.],[2.,2.,5.]]])
    assert measure(labels,ratio,1.5,[2,41])==([3.,4.5],[2.,3.])
    with pytest.raises(ValueError):measure(labels,ratio,1.,[2,41,17])
@pytest.mark.parametrize('field',['age','sex','mmse','adas_cog13','cdr_global'])
def test_every_required_field_is_needed(field):
    assert models().predict(measured(),FULL|{field:None})['status']=='unavailable'
def test_only_the_cdr_three_class_model_is_shipped():
    m=models();assert set(m.spec['models'])=={'cn_ad','three_cdr'} and m.predict(measured(),FULL)['three_class']['model']=='all_cdr__ref'
def test_scan_upload_without_cdr_is_refused(client):
    client.app.state.raw_tools.ready=lambda:True
    a,b=arrays();meta={'tracer':'AV45','nominal_fwhm_mm':6,'static_3d':True,'paired_subject':True,'attenuation_corrected':True,'t1_weighted_mri':True}
    r=send(client,a,b,payload(a,b)|{'mode':'raw','raw_metadata':json.dumps(meta),'clinical':json.dumps(FULL|{'cdr_global':None})},names=['mri.nii','pet.nii'])
    assert r.status_code==422 and 'CDR' in r.json()['detail']
def test_reduced_or_missing_measurements_are_not_scored():
    j=Jobs.__new__(Jobs);j.regional=models()
    assert j.regional_result({'regional_measurements':measured()},FULL)['status']=='completed'
    for bad in [{},{'regional_measurements':measured()|{'segmentation_mode':'fast'}},{'regional_measurements':{'segmentation_mode':'standard','error':'x'}}]:assert j.regional_result(bad,FULL)['status']=='unavailable'
def test_prepared_volumes_keep_the_earlier_model(client):
    a,b=arrays();r=wait(client,send(client,a,b).json()['id'])['result']
    assert r['prediction_source']=='deep_learning' and r['regional_models']['status']=='unavailable' and r['predicted_class']=='CN'
    assert client.get('/api/health',headers=HEADERS).json()['regional_models'] is True
@pytest.mark.parametrize('drop',[[],['education'],['education','apoe4']])
def test_three_class_shares_add_up(drop):
    m=models();r=m.predict(measured(),FULL|{k:None for k in drop});p=r['three_class']['probabilities'];k=r['three_class']['predicted_class'];e=r['explanation']['three_class']
    b=np.array(m.spec['models']['three_cdr']['pipe']['intercept']);i=['CN','MCI','AD'].index(k)
    score=np.log(p[k])-np.mean(np.log(list(p.values())))
    assert e['towards']==k and sum(v['value'] for v in e['totals'])+b[i]-b.mean()==pytest.approx(score,abs=1e-3)
def test_region_map_is_drawn_on_matching_scans(tmp_path):
    import SimpleITK as sitk
    from PIL import Image
    from neuroinsight.regional_map import _ras,render
    labels=np.zeros((40,50,60),np.uint16);labels[5:35,5:45,5:55]=2;labels[15:20,20:25,12:18]=53;labels[15:20,20:25,42:48]=17   # identity direction: x index rises to the person's left
    for name,a in [('m',np.random.default_rng(0).random(labels.shape).astype(np.float32)+1),('l',labels)]:sitk.WriteImage(sitk.GetImageFromArray(a),str(tmp_path/(name+'.nii.gz')))
    a,_=_ras(tmp_path/'l.nii.gz');assert np.argwhere(a==17)[:,0].mean()<np.argwhere(a==53)[:,0].mean()   # left is on the left
    render(tmp_path/'m.nii.gz',tmp_path/'l.nii.gz',models().predict(measured(),FULL)['explanation'],tmp_path)
    for n in ['REGION_MAP_MRI.png','REGION_MAP_PET.png']:assert Image.open(tmp_path/n).size[0]>1000
