"""Operator-only creation of a hash-pinned tool profile; never exposed as an API."""
import argparse,hashlib,json
from pathlib import Path
def sha(path):
    h=hashlib.sha256()
    with Path(path).open('rb') as f:
        for b in iter(lambda:f.read(1048576),b''):h.update(b)
    return h.hexdigest()
def main():
    p=argparse.ArgumentParser()
    for name in ['synthstrip-python','synthstrip-script','synthstrip-model','synthseg-python','synthseg-script','synthseg-model','dcm2niix']:p.add_argument('--'+name,type=Path,required=True)
    p.add_argument('--out',type=Path,default=Path(__file__).resolve().parents[1]/'runtime/platform/raw_tools.json')
    a=p.parse_args()
    for name,path in vars(a).items():
        if name!='out' and not path.is_file():raise SystemExit('Missing configured tool / model: '+name)
    source=a.synthseg_script.resolve().parents[2]
    if a.synthseg_model.resolve()!=source/'models/synthseg_1.0.h5':raise SystemExit('SynthSeg v1 model must be in its original source-tree models directory.')
    files={str(f.resolve()):sha(f) for f in source.rglob('*') if f.is_file() and f.suffix in ['.py','.npy']}
    files[str(a.synthseg_model.resolve())]=sha(a.synthseg_model)
    for python in [a.synthstrip_python,a.synthseg_python]:
        if python.stat().st_size==0:raise SystemExit('Empty interpreter.')
    profile={'synthstrip':{'argv':[str(a.synthstrip_python.resolve()),str(a.synthstrip_script.resolve()),'-i','{input}','-o','{brain}','-m','{mask}','--model',str(a.synthstrip_model.resolve()),'--fill','0'],'files_sha256':{str(f.resolve()):sha(f) for f in [a.synthstrip_script,a.synthstrip_model]}},'synthseg':{'argv':[str(a.synthseg_python.resolve()),str(a.synthseg_script.resolve()),'--i','{input}','--o','{segmentation}','--v1','--cpu','--threads','2'],'files_sha256':files},'dcm2niix':{'executable':str(a.dcm2niix.resolve()),'sha256':sha(a.dcm2niix)}}
    allowed=Path(__file__).resolve().parents[2];a.out.resolve().relative_to(allowed)
    a.out.parent.mkdir(parents=True,exist_ok=True)
    if a.out.exists():raise SystemExit('Profile already exists; preserve and review it before changing deployment tools.')
    a.out.write_text(json.dumps(profile,indent=2));print('Wrote operator tool profile; actual raw-case smoke test still required.')
if __name__=='__main__':main()
