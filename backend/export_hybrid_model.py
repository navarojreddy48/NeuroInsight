"""Turns the locked hybrid network (Colab export) into plain arrays the website can load without PyTorch or pickles.
Run once, outside the website, in an environment with torch and scikit-learn 1.6.1. Nothing is trained or changed.
  python export_hybrid_model.py <unpacked NeuroInsight_Final_Model folder> <FINAL_RESULTS.json> [extra site-packages folder]"""
import hashlib,json,sys
from pathlib import Path
src=Path(sys.argv[1]).resolve();sys.path.insert(0,str(src));sys.path+=sys.argv[3:]
import joblib,numpy as np,torch
KEY='hybrid network, set C, MRI+PET+clinical'
spec=json.loads((src/'SPEC.json').read_text());trained=spec['trained'];sha=lambda p:hashlib.sha256(Path(p).read_bytes()).hexdigest()
for name,want in trained['files'].items():
    if (src/'model'/name).exists() and sha(src/'model'/name)!=want:raise SystemExit(name+' differs from the locked model')
A={}
for m in ('mri','pet'):
    for j in range(3):
        for k,v in torch.load(src/f'model/compact_{m}_{j}.pt',map_location='cpu').items():A[f'scan/{m}/{j}/{k}']=v.numpy().astype(np.float32)
b=joblib.load(src/'model/fusion_C.joblib');assert b['kind']=='gated' and b['clinical_set']=='C'
for i,(q1,q2) in enumerate(b['steps']):
    imp,sc=q2.named_steps['simpleimputer'],q2.named_steps['standardscaler'];assert q2.named_steps['ageadjust'].n==0
    miss=np.asarray(imp.indicator_.features_,int) if imp.indicator_ is not None else np.zeros(0,int)
    for k,v in dict(median=imp.statistics_,missing=miss,mean=sc.mean_,scale=sc.scale_).items():A[f'prep/{i}/{k}']=np.asarray(v)
    if q1 is not None:
        for k,v in dict(age_sex_median=q1.a_.statistics_,region_median=q1.m_,coef=q1.r_.coef_,intercept=q1.r_.intercept_,sd=q1.s_).items():A[f'adjust/{i}/{k}']=np.asarray(v,float)
for j,s in enumerate(b['nets']):
    for k,v in s.items():A[f'fusion/{j}/{k}']=v.numpy().astype(np.float32)
R=json.loads(Path(sys.argv[2]).read_text())['three'][KEY]
meta={'name':'hybrid_network_C','classes':['CN','MCI','AD'],'crop_zyx':spec['crop_zyx'],'label_ids':list(map(int,spec['label_ids'])),'scan_networks':3,'fusion_networks':len(b['nets']),
      'locked_model_sha256':trained['model_sha256'],'inputs':'MRI, PET, age, sex, education, APOE4, MMSE, ADAS-Cog and CDR','tested_on':{k:R[k] for k in ('n','correct','accuracy','accuracy95')}}
A['meta']=np.frombuffer(json.dumps(meta).encode(),np.uint8);out=Path(__file__).parent/'neuroinsight/hybrid_model.npz';np.savez_compressed(out,**A);print(out.stat().st_size/1e6,'MB',sha(out));print(meta)
