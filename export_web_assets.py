"""Run in an already mounted Drive/Colab session. Export existing assets; never train."""
import argparse,hashlib,io,json,os,zipfile
from pathlib import Path
import numpy as np

MODEL_SHA='6dbdfa82eba42eaf097acb4b4fc93228eb25bfb8cf3b8d3955b9b8445d71adfe'
MANIFEST_SHA='a05031ad0c0c1489b67575bcb6eb657969dfb91a7598b49b2bcf01965bd07292'
def sha(p):
    h=hashlib.sha256()
    with Path(p).open('rb') as f:
        for b in iter(lambda:f.read(1048576),b''):h.update(b)
    return h.hexdigest()
def main(base):
    base=Path(base)
    model=base/'best_models_late_fusion_xai_v2/native_verification/FIXED_PRIMARY_ENSEMBLE.keras'
    manifest=base/'best_models_late_fusion_xai_v2/VALIDATION82_MANIFEST.json'
    if not manifest.exists():
        candidates=[base/'NeuroInsight_CombinedModel_XAI_v2_Package.zip',base/'best_models_late_fusion_xai_v2/NeuroInsight_CombinedModel_XAI_v2_Package.zip']
        package=next(p for p in candidates if p.exists())
        assert sha(package)=='301cbd0d5f8d2121eba8b83432e7b573634ff4f47603b2316e1c9642fa94d623'
        with zipfile.ZipFile(package) as z:data=z.read('VALIDATION82_MANIFEST.json')
    else:data=manifest.read_bytes()
    assert hashlib.sha256(data).hexdigest()==MANIFEST_SHA
    assert sha(model)==MODEL_SHA,'Canonical model missing or changed; no replacement is exported.'
    row=next(r for r in json.loads(data)['rows'] if r['subject_id']==os.environ['NEURO_REFERENCE_CASE'] and r['split']=='validation')
    inputs={k:base/row['relative_directory']/row[key] for k,key in [('mri','MRI_file'),('pet','PET_file')]}
    for k,p in inputs.items():
        p.resolve().relative_to(base.resolve());assert sha(p)==row['output_sha256'][p.name]
        x=np.load(p,allow_pickle=False);assert x.shape==(128,128,128,1) and x.dtype==np.float32 and np.isfinite(x).all()
    out=base/'NeuroInsight_Web_ModelAssets.zip'
    if out.exists():raise RuntimeError('Export already exists. Preserve it and verify before replacing.')
    tmp=out.with_suffix('.partial')
    with zipfile.ZipFile(tmp,'w',zipfile.ZIP_DEFLATED) as z:
        z.write(model,'FIXED_PRIMARY_ENSEMBLE.keras')
        for k,p in inputs.items():z.write(p,k+'.npy')
        z.writestr('ASSETS.json',json.dumps({'scope':'Frozen model + one approved validation reference; no test data','model_sha256':MODEL_SHA,'input_sha256':{k:sha(p) for k,p in inputs.items()},'model_executed':False,'training':False},indent=2))
    with zipfile.ZipFile(tmp) as z:assert z.testzip() is None
    tmp.replace(out)
    print(json.dumps({'archive':str(out),'bytes':out.stat().st_size,'sha256':sha(out),'training':False,'model_executed':False},indent=2))
    return out
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--base',default='/content/drive/MyDrive/NeuroInsight New');a=p.parse_args();main(a.base)
