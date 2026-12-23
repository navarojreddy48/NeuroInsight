import json,re,shutil,time
from .preprocessing import digest
from pathlib import Path

ALLOWED={'mri.npy','pet.npy','analysis_mask.npy','MRI_EAI_3D.npz','PET_EAI_3D.npz','MRI_EAI.png','PET_EAI.png','CLINICAL_EAI.json','CLINICAL_EAI.png','EAI_RESULT.json','registration_QC.png','PREPARATION_QC.png','MRI_PET_GRADCAM.png','CLINICAL_SHAPLEY.png','MRI_NATIVE_CAM.npz','PET_NATIVE_CAM.npz','CLINICAL_SHAPLEY.json','GRADCAM_RESULT.json','REGION_MAP_MRI.png','REGION_MAP_PET.png','HYBRID_GRADCAM.png','PREVIOUS_GRADCAM.png'}
class Artifacts:
    def __init__(self,runtime,retention_hours=24):self.keep=retention_hours*3600;self.root=Path(runtime).resolve()/'artifacts';self.root.mkdir(exist_ok=True);self.root.resolve().relative_to(Path(runtime).resolve())
    def folder(self,jid):
        if not re.fullmatch('[a-f0-9]{32}',jid):raise ValueError('Invalid job ID.')
        p=self.root/jid;p.resolve().relative_to(self.root);return p
    def finish(self,jid):
        p=self.folder(jid)
        if p.exists():(p/'FINISHED.json').write_text(json.dumps({'finished':time.time(),'sha256':{f.name:digest(f) for f in p.iterdir() if f.is_file() and f.name in ALLOWED}}))
    def purge(self,restart=False):
        for p in self.root.iterdir():
            if not p.is_dir() or not re.fullmatch('[a-f0-9]{32}',p.name):continue
            p.resolve().relative_to(self.root);marker=p/'FINISHED.json'
            if restart and not marker.exists():self.finish(p.name)
            if marker.exists() and time.time()-marker.stat().st_mtime>self.keep:shutil.rmtree(p)
    def list(self,jid):
        p=self.folder(jid)
        if not (p/'FINISHED.json').exists():return []
        manifest=json.loads((p/'FINISHED.json').read_text())['sha256']
        return [{'name':name,'bytes':self.verified(jid,name).stat().st_size,'sha256':sha} for name,sha in manifest.items() if name in ALLOWED]
    def verified(self,jid,name):
        p=self.folder(jid);manifest=json.loads((p/'FINISHED.json').read_text())['sha256'];target=p/name
        if name not in ALLOWED or name not in manifest or not target.is_file() or digest(target)!=manifest[name]:raise ValueError('Saved artifact integrity check failed.')
        return target
