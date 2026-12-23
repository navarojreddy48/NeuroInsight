"""Build the startup parity fixture from already prepared, hash-pinned inputs."""
import argparse,hashlib,io,json,os,sys
from pathlib import Path
import numpy as np
from validation import ENCODER_SHA

def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def main():
    p=argparse.ArgumentParser();p.add_argument('--base',type=Path,required=True);p.add_argument('--package',type=Path,required=True);p.add_argument('--out',type=Path,required=True);a=p.parse_args()
    # Runtime outputs must live within the designated project directory.
    a.out.resolve().relative_to(a.base.resolve())
    if a.out.exists():raise SystemExit('Fixture already exists; preserve it and verify its hash.')
    manifest=a.package/'VALIDATION82_MANIFEST.json'
    if sha(manifest)!='a05031ad0c0c1489b67575bcb6eb657969dfb91a7598b49b2bcf01965bd07292':raise SystemExit('Frozen manifest hash mismatch.')
    encoder=a.package/'LEGACY_CLINICAL_ENCODER.json'
    if sha(encoder)!=ENCODER_SHA:raise SystemExit('Clinical encoder hash mismatch.')
    # Avoid executing package code while building the data fixture.
    def number(x):
        try:v=float(x);return v if np.isfinite(v) else np.nan
        except (TypeError,ValueError):return np.nan
    row=next(r for r in json.loads(manifest.read_text())['rows'] if r['subject_id']==os.environ['NEURO_REFERENCE_CASE'])
    state=json.loads(encoder.read_text());c=row['clinical'];v=np.array([number(c[k]) for k in ['age','mmse','adas_cog13','cdr_global']]);missing=~np.isfinite(v);encoded=list((np.where(missing,state['median'],v)-state['mean'])/state['std'])+missing.astype(float).tolist()
    for k in ['sex','apoe4']:
        s=str(number(c[k]));cats=state['categories'][k];encoded += [float(s==x) for x in cats]+[float(s not in cats)]
    xx={'clinical':np.array(encoded,np.float32)[None]}
    for m,key in [('mri','MRI_file'),('pet','PET_file')]:
        filename=row[key];src=(a.base/row['relative_directory']/filename).resolve();src.relative_to(a.base.resolve())
        if sha(src)!=row['output_sha256'][filename]:raise SystemExit('Prepared input hash mismatch: '+m)
        x=np.load(src,allow_pickle=False)
        if x.shape!=(128,128,128,1) or x.dtype!=np.float32 or not np.isfinite(x).all():raise SystemExit('Invalid reference volume.')
        xx[m]=x[None]
    xx['probabilities']=np.array([[.6410650014877319,.2953813374042511,.06355367600917816]],np.float64)
    a.out.parent.mkdir(parents=True,exist_ok=True)
    with a.out.open('xb') as f:np.savez_compressed(f,**xx)
    print(json.dumps({'fixture':str(a.out),'sha256':sha(a.out),'source_case':os.environ['NEURO_REFERENCE_CASE'],'model_executed':False}))
if __name__=='__main__':main()
