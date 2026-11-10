"""Synthetic contract/algorithm tests. Never claim raw patient or full-model validation."""
import io,json,hashlib,sys,threading,zipfile
from pathlib import Path
import numpy as np
import pytest
import SimpleITK as sitk
from pydantic import ValidationError
from neuroinsight.raw_pipeline import RawPipeline,RawTools,RawHold
from neuroinsight.schemas import RawMetadata
from neuroinsight.explain import ExplainEngine
from neuroinsight.artifacts import Artifacts
from test_platform import ROOT,config,client,arrays,payload,send,wait,HEADERS

LOCKS=json.loads((ROOT/'backend/neuroinsight/raw_contract.json').read_text())
def test_raw_schema_does_not_infer_resolution_or_average_frames():
    assert RawMetadata.model_validate({'tracer':'AV45','nominal_fwhm_mm':6,'static_3d':True,'paired_subject':True,'attenuation_corrected':True,'t1_weighted_mri':True})
    for change in [{'nominal_fwhm_mm':4},{'tracer':'FDG'},{'static_3d':False},{'paired_subject':False}]:
        with pytest.raises(ValidationError):RawMetadata.model_validate({'tracer':'AV45','nominal_fwhm_mm':6,'static_3d':True,'paired_subject':True,'attenuation_corrected':True,'t1_weighted_mri':True}|change)
def test_raw_preflight_rejects_missing_or_tampered_tools(config):
    tools=RawTools(config.runtime/'raw_tools.json');assert not tools.ready()
    tools.path.write_text(json.dumps({'synthstrip':{'argv':[sys.executable],'files_sha256':{sys.executable:'0'*64}}}))
    assert not tools.ready()
def test_raw_loader_rejects_4d_and_nonfinite_images(config):
    for name,array in [('dynamic',np.ones((2,20,20,20),np.float32)),('invalid',np.full((20,20,20),np.nan,np.float32))]:
        p=config.runtime/(name+'.nii.gz');sitk.WriteImage(sitk.GetImageFromArray(array,isVector=False),str(p))
        with pytest.raises(RawHold):RawPipeline.image(p)
def test_dicom_multi_series_is_rejected_before_conversion(config):
    import pydicom
    from pydicom.dataset import FileDataset,FileMetaDataset
    from pydicom.uid import ExplicitVRLittleEndian,generate_uid
    archive=config.runtime/'multi.zip'
    with zipfile.ZipFile(archive,'w') as z:
        for j in range(2):
            meta=FileMetaDataset();meta.TransferSyntaxUID=ExplicitVRLittleEndian;meta.MediaStorageSOPClassUID=generate_uid();meta.MediaStorageSOPInstanceUID=generate_uid()
            ds=FileDataset(None,{},file_meta=meta,preamble=b'\0'*128);ds.Modality='MR';ds.SeriesInstanceUID=generate_uid();ds.PatientID='SYNTHETIC';stream=io.BytesIO();pydicom.dcmwrite(stream,ds,enforce_file_format=True);z.writestr('../unsafe/'+str(j)+'.dcm',stream.getvalue())
    pipeline=RawPipeline(config.base,LOCKS,RawTools(config.runtime/'absent.json'))
    with pytest.raises(RawHold,match='one complete DICOM series'):pipeline.dicom(archive,config.runtime/'dicom','mri')
    assert not (config.runtime.parent/'unsafe').exists()
def test_raw_api_reports_unconfigured_tools(client):
    a,b=arrays();d=payload(a,b)|{'mode':'raw','raw_metadata':json.dumps({'tracer':'AV45','nominal_fwhm_mm':6,'static_3d':True,'paired_subject':True,'attenuation_corrected':True,'t1_weighted_mri':True}),'explain':'true'}
    assert send(client,a,b,d).status_code==503
    assert client.get('/api/health',headers=HEADERS).json()['raw_scan_preprocessing'] is False
def test_derived_artifacts_are_authenticated_and_bounded(client,config):
    a,b=arrays();jid=send(client,a,b).json()['id'];assert wait(client,jid)['status']=='completed'
    url='/api/predictions/'+jid+'/artifacts'
    assert client.get(url).status_code==401
    assert {v['name'] for v in client.get(url,headers=HEADERS).json()['files']}=={'mri.npy','pet.npy'}
    assert client.get(url+'/mri.npy',headers=HEADERS).content==a
    assert client.get(url+'/metadata.json',headers=HEADERS).status_code==404
    # Genuine slice endpoint verification
    assert client.get(f'/api/predictions/{jid}/slice/mri').status_code==401
    res_mri = client.get(f'/api/predictions/{jid}/slice/mri', headers=HEADERS)
    assert res_mri.status_code==200 and res_mri.headers['content-type']=='image/png' and len(res_mri.content) > 100
    res_pet = client.get(f'/api/predictions/{jid}/slice/pet?plane=coronal', headers=HEADERS)
    assert res_pet.status_code==200 and res_pet.headers['content-type']=='image/png' and len(res_pet.content) > 100
    assert client.get(f'/api/predictions/{jid}/slice/invalid', headers=HEADERS).status_code==404
    # Grad-CAM endpoint verification
    assert client.get(f'/api/predictions/{jid}/gradcam/dual').status_code==401
    assert client.get(f'/api/predictions/{jid}/gradcam/invalid', headers=HEADERS).status_code==404
    assert client.get(f'/api/predictions/{jid}/gradcam/dual', headers=HEADERS).status_code==404
def test_fresh_eai_binds_target_and_produces_full_3d_arrays(config,monkeypatch):
    package=config.base/'best_models_late_fusion_xai_v2';monkeypatch.syspath_prepend(str(package))
    class Output:
        def __init__(self,value):self.value=value
        def numpy(self):return self.value
    class ClinicalFixture:
        def __call__(self,x,training=False):return Output(np.tile(np.array([.6,.3,.1],np.float32),(len(x),1)))
    class ModelFixture:
        model_sha='6dbdfa82eba42eaf097acb4b4fc93228eb25bfb8cf3b8d3955b9b8445d71adfe'
        _inference_lock=threading.RLock()
        def members(self):return {'clinical':ClinicalFixture()}
        def encode(self,c,state):return np.zeros(15,np.float32)
        def member_probabilities(self,mod,x):return np.array([.6,.3,.1],np.float64)
    m=ModelFixture();m.package=package;m.state=json.loads((package/'LEGACY_CLINICAL_ENCODER.json').read_text())
    mask=np.zeros((128,128,128),bool);mask[40:44,40:44,40:44]=True
    x=mask.astype(np.float32)[None,...,None];out=config.runtime/'synthetic_eai';stages=[]
    value=ExplainEngine(config.base,LOCKS,m).generate(x,x*2,mask,{},dict(CN=.6,MCI=.3,AD=.1),0,out,stages.append)
    assert value['status']=='generated_for_current_case' and value['target_class_index']==0
    assert value['clinical']['completeness_residual']==pytest.approx(0,abs=1e-10)
    for mod in ['MRI','PET']:
        with np.load(out/(mod+'_EAI_3D.npz'),allow_pickle=False) as maps:
            assert maps['smooth'].shape==(128,128,128) and np.isfinite(maps['smooth']).all()
            assert np.count_nonzero(maps['smooth'][~mask])==0
    assert any('patch 1/1' in stage for stage in stages)

def test_raw_orchestration_reuses_original_smoothing_and_tensor_math(config):
    """Aligned synthetic images; fake segmentation/identity-registration adapters, no model claims."""
    folder=config.runtime/'raw_case';folder.mkdir()
    z,y,x=np.mgrid[:96,:96,:96];brain=(x-48)**2+(y-48)**2+(z-48)**2<32**2
    labels=np.zeros(brain.shape,np.uint16)
    labels[(x-34)**2+(y-48)**2+(z-30)**2<6**2]=8
    labels[(x-62)**2+(y-48)**2+(z-30)**2<6**2]=47
    def image(a):
        im=sitk.GetImageFromArray(a);im.SetSpacing((2,2,2));im.SetOrigin((-96,-96,-96));return im
    sitk.WriteImage(image((x+2*y+3*z+np.sin(x)).astype(np.float32)),str(folder/'mri.nii.gz'))
    sitk.WriteImage(image((1+x/100+z/300).astype(np.float32)),str(folder/'pet.nii.gz'))
    (folder/'metadata.json').write_text(json.dumps({'case_id':'SYNTHETIC','raw_metadata':{'tracer':'AV45','nominal_fwhm_mm':6,'static_3d':True,'paired_subject':True,'attenuation_corrected':True,'t1_weighted_mri':True}}))
    class ToolsFixture:
        def run(self,name,values):
            if name=='synthstrip':
                sitk.WriteImage(image(brain.astype(np.uint8)),str(values['mask']));sitk.WriteImage(image(brain.astype(np.float32)),str(values['brain']))
            else:sitk.WriteImage(image(labels),str(values['segmentation']))
    pipeline=RawPipeline(config.base,LOCKS,ToolsFixture());original=pipeline.module;reg=original('registration')
    class IdentityFixture:
        geometry_equal=staticmethod(reg.geometry_equal)
        @staticmethod
        def process_subject(row,local,maskroot,output,emit):
            import shutil
            dest=output/row['subject_id'];dest.mkdir();sitk.WriteTransform(sitk.Transform(3,sitk.sitkIdentity),str(dest/'selected_fixed_to_PET.tfm'))
            shutil.copyfile(local/row['pet_relative_path'],dest/'PET_in_MRI.nii.gz')
            return {'review_flags':[],'brain_inside_PET_FOV_fraction':1.,'independent_start_max_difference_mm':0.}
    pipeline.module=lambda key:IdentityFixture if key=='registration' else original(key)
    stages=[];m,p,metrics=pipeline.prepare(folder,stages.append)
    assert m.shape==p.shape==(1,128,128,128,1) and np.isfinite(m).all() and np.isfinite(p).all()
    assert (folder/'mri.npy').is_file() and (folder/'pet.npy').is_file() and (folder/'analysis_mask.npy').is_file()
    upstream=json.loads((folder/'prepared/SYNTHETIC/PREPARATION_RESULT.json').read_text())
    assert upstream['additional_gaussian_fwhm_mm']==pytest.approx(np.sqrt(28))
    assert upstream['reference_ratio_mean_check']==pytest.approx(1.,abs=1e-6)
    assert metrics['actual_visual_review_completed'] is False

def test_gradcam_overlay_rendering_and_alignment(client, config):
    from PIL import Image
    a, b = arrays()
    jid = send(client, a, b).json()['id']
    assert wait(client, jid)['status'] == 'completed'
    folder = config.runtime / 'artifacts' / jid
    folder.mkdir(parents=True, exist_ok=True)

    # Create mask with brain sphere
    z, y, x = np.mgrid[:128, :128, :128]
    mask = ((x - 64)**2 + (y - 64)**2 + (z - 64)**2 < 30**2).astype(np.uint8)
    np.save(folder / 'analysis_mask.npy', mask)

    # Save MRI CAM with positive peak inside mask
    mri_cam = np.zeros((16, 16, 16), np.float32)
    mri_cam[7:9, 7:9, 7:9] = 0.05
    np.savez_compressed(folder / 'MRI_NATIVE_CAM.npz', signed=mri_cam, positive=mri_cam, normalized_positive=mri_cam / 0.05)

    # Save PET CAM with signed attribution inside mask
    pet_cam = np.zeros((8, 8, 8), np.float32)
    pet_cam[3:5, 3:5, 3:5] = -0.01
    np.savez_compressed(folder / 'PET_NATIVE_CAM.npz', signed=pet_cam, positive=np.zeros_like(pet_cam), normalized_positive=np.zeros_like(pet_cam))

    # Update FINISHED.json so verified() succeeds
    client.app.state.artifacts.finish(jid)

    # Test MRI Grad-CAM endpoint
    res_mri = client.get(f'/api/predictions/{jid}/gradcam/mri', headers=HEADERS)
    assert res_mri.status_code == 200
    assert res_mri.headers['content-type'] == 'image/png'
    img_mri = Image.open(io.BytesIO(res_mri.content))
    arr_mri = np.array(img_mri)
    diff_mri = np.abs(arr_mri[:,:,0].astype(int) - arr_mri[:,:,1].astype(int)) + np.abs(arr_mri[:,:,1].astype(int) - arr_mri[:,:,2].astype(int))
    assert np.count_nonzero(diff_mri > 20) > 1000

    # Test PET Grad-CAM endpoint
    res_pet = client.get(f'/api/predictions/{jid}/gradcam/pet', headers=HEADERS)
    assert res_pet.status_code == 200
    assert res_pet.headers['content-type'] == 'image/png'
    img_pet = Image.open(io.BytesIO(res_pet.content))
    arr_pet = np.array(img_pet)
    diff_pet = np.abs(arr_pet[:,:,0].astype(int) - arr_pet[:,:,1].astype(int)) + np.abs(arr_pet[:,:,1].astype(int) - arr_pet[:,:,2].astype(int))
    assert np.count_nonzero(diff_pet > 20) > 1000

    # Test Dual Grad-CAM endpoint
    res_dual = client.get(f'/api/predictions/{jid}/gradcam/dual', headers=HEADERS)
    assert res_dual.status_code == 200
    assert res_dual.headers['content-type'] == 'image/png'
    img_dual = Image.open(io.BytesIO(res_dual.content))
    assert img_dual.size[0] > 1000 and img_dual.size[1] > 600
    arr_dual = np.array(img_dual)
    h_mid = arr_dual.shape[0] // 2
    row1 = arr_dual[:h_mid, :]
    row2 = arr_dual[h_mid:, :]
    diff_r1 = np.abs(row1[:,:,0].astype(int) - row1[:,:,1].astype(int)) + np.abs(row1[:,:,1].astype(int) - row1[:,:,2].astype(int))
    diff_r2 = np.abs(row2[:,:,0].astype(int) - row2[:,:,1].astype(int)) + np.abs(row2[:,:,1].astype(int) - row2[:,:,2].astype(int))
    assert np.count_nonzero(diff_r1 > 20) > 1000  # MRI Grad-CAM on Row 1
    assert np.count_nonzero(diff_r2 > 20) > 1000  # PET Grad-CAM on Row 2

    # Verify cached MRI_PET_GRADCAM.png artifact
    target = client.app.state.artifacts.verified(jid, 'MRI_PET_GRADCAM.png')
    assert target.is_file()

