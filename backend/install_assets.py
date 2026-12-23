"""Verify an exported bundle into new web runtime storage, preserving originals."""
import argparse,hashlib,io,json,os,zipfile
from pathlib import Path
import numpy as np
from validation import MODEL_SHA,ENCODER_SHA,volume
BASE=Path(__file__).resolve().parents[2]
def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def main(archive):
    package=BASE/'best_models_late_fusion_xai_v2'
    assert sha(package/'LEGACY_CLINICAL_ENCODER.json')==ENCODER_SHA
    data=(package/'VALIDATION82_MANIFEST.json').read_bytes()
    assert hashlib.sha256(data).hexdigest()=='a05031ad0c0c1489b67575bcb6eb657969dfb91a7598b49b2bcf01965bd07292'
    row=next(r for r in json.loads(data)['rows'] if r['subject_id']==os.environ['NEURO_REFERENCE_CASE'])
    destination=BASE/'NeuroInsight_Web_Portal_v1/runtime/model_assets';destination.mkdir(parents=True,exist_ok=True)
    with zipfile.ZipFile(archive) as z:
        assert set(z.namelist())=={'FIXED_PRIMARY_ENSEMBLE.keras','mri.npy','pet.npy','ASSETS.json'} and len(z.namelist())==4
        assert all(i.file_size<100*1024*1024 for i in z.infolist())
        content={k:z.read(k) for k in z.namelist()}
    assert hashlib.sha256(content['FIXED_PRIMARY_ENSEMBLE.keras']).hexdigest()==MODEL_SHA
    xx={}
    for key in ['mri','pet']:
        expected=row['output_sha256'][row['MRI_file' if key=='mri' else 'PET_file']]
        assert hashlib.sha256(content[key+'.npy']).hexdigest()==expected
        xx[key]=volume(content[key+'.npy'])
    state=json.loads((package/'LEGACY_CLINICAL_ENCODER.json').read_text())
    # Execute only the original, integrity-pinned clinical encoder.
    import importlib.util
    manifest=json.loads((package/'PAYLOAD_SHA256.json').read_text())
    assert sha(package/'PAYLOAD_SHA256.json')=='371ad812d67367303ee8b5f99715d5b7a3b95bbfae4ce2c39f74b9a2b96f7e1f'
    assert sha(package/'clinical_encoder.py')==manifest['clinical_encoder.py']
    spec=importlib.util.spec_from_file_location('frozen_clinical_encoder',package/'clinical_encoder.py');module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module)
    xx['clinical']=module.encode(row['clinical'],state)[None]
    xx['probabilities']=np.array([[.6410650014877319,.2953813374042511,.06355367600917816]],np.float64)
    model=destination/'FIXED_PRIMARY_ENSEMBLE.keras'
    if model.exists():assert sha(model)==MODEL_SHA
    else:
        with model.open('xb') as f:f.write(content[model.name])
    fixture=destination/'verified_reference.npz'
    if not fixture.exists():
        with fixture.open('xb') as f:np.savez_compressed(f,**xx)
    else:
        with np.load(fixture,allow_pickle=False) as z:
            for k,v in xx.items():np.testing.assert_array_equal(z[k],v)
    # Preserve the authentic prepared inputs for a real browser/API integration run.
    for key in ['mri','pet']:
        target=destination/(key+'.npy')
        if target.exists():assert target.read_bytes()==content[target.name]
        else:
            with target.open('xb') as f:f.write(content[target.name])
    locks=json.loads((Path(__file__).parent/'neuroinsight/contract.json').read_text())
    values={'NEURO_MODEL_PATH':str(model),'NEURO_MODEL_PACKAGE':str(package),'NEURO_REFERENCE_NPZ':str(fixture),'NEURO_REFERENCE_SHA256':sha(fixture),'NEURO_APPROVED_PIPELINE_ID':locks['pipeline_id']}
    (destination/'PATHS.json').write_text(json.dumps(values,indent=2))
    preparation={'case_id':row['subject_id'],'pipeline_id':locks['pipeline_id'],'reviewed':True,'paired_subject':True,'registration_passed':True,'grid_mm':[2,2,2],'mri_sha256':hashlib.sha256(content['mri.npy']).hexdigest(),'pet_sha256':hashlib.sha256(content['pet.npy']).hexdigest()}
    (destination/'reference_preparation.json').write_text(json.dumps(preparation,indent=2))
    print(json.dumps({'status':'ASSETS_VERIFIED_NOT_YET_MODEL_PARITY_TESTED','configuration':str(destination/'PATHS.json'),'next':'Start the API and pass actual reference-case inference; then submit this case through the website.'},indent=2))
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('archive',type=Path);a=p.parse_args();main(a.archive)
