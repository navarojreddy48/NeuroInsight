import hashlib,json
from pathlib import Path
import numpy as np
import torch
from torch.utils.data import Dataset

CONTINUOUS=['age','mmse','adas_cog13','cdr_global']
CATEGORICAL=['sex','apoe4']

def number(v):
    try:
        x=float(v)
        return x if np.isfinite(x) else np.nan
    except (ValueError,TypeError):return np.nan

def sha(path):
    h=hashlib.sha256()
    with Path(path).open('rb') as f:
        for b in iter(lambda:f.read(4*1024*1024),b''):h.update(b)
    return h.hexdigest()

class ClinicalEncoder:
    def fit(self,rows):
        assert rows and all(r['split']=='train' for r in rows),'Fit on training only'
        x=np.array([[number(r['clinical'][k]) for k in CONTINUOUS] for r in rows])
        assert np.all(np.isfinite(x).any(0)),'All-missing clinical predictor'
        median=np.nanmedian(x,0);filled=np.where(np.isfinite(x),x,median)
        self.state={'continuous':CONTINUOUS,'categorical':CATEGORICAL,
            'median':median.tolist(),'mean':filled.mean(0).tolist(),'std':np.maximum(filled.std(0),1e-6).tolist(),
            'categories':{k:sorted({str(number(r['clinical'][k])) for r in rows if np.isfinite(number(r['clinical'][k]))}) for k in CATEGORICAL},
            'fit_subjects':[r['subject_id'] for r in rows],'CDR_field':'cdr_global'}
        self.names=CONTINUOUS+[k+'_missing' for k in CONTINUOUS]
        for k in CATEGORICAL:self.names += [k+'='+v for v in self.state['categories'][k]]+[k+'=missing_or_unknown']
        self.state['encoded_feature_names']=self.names
        return self
    def transform(self,row):
        x=np.array([number(row['clinical'][k]) for k in CONTINUOUS]);missing=~np.isfinite(x)
        filled=np.where(missing,self.state['median'],x)
        values=list((filled-self.state['mean'])/self.state['std'])+missing.astype(float).tolist()
        for k in CATEGORICAL:
            v=str(number(row['clinical'][k]));cats=self.state['categories'][k]
            values += [float(v==c) for c in cats]+[float(v not in cats)]
        return np.asarray(values,dtype=np.float32)

class Pairs(Dataset):
    def __init__(self,base,rows,encoder):self.base=Path(base);self.rows=rows;self.encoder=encoder
    def __len__(self):return len(self.rows)
    def __getitem__(self,i):
        r=self.rows[i];directory=(self.base/r['relative_directory']).resolve()
        directory.relative_to(self.base.resolve())
        arrays=[]
        for key in ('MRI_file','PET_file'):
            a=np.load(directory/r[key],allow_pickle=False)
            assert a.shape==(128,128,128,1) and a.dtype==np.float32 and np.isfinite(a).all(),r['subject_id']
            arrays.append(torch.from_numpy(np.ascontiguousarray(a.transpose(3,0,1,2))))
        return (*arrays,torch.from_numpy(self.encoder.transform(r)),torch.tensor(r['label_index'],dtype=torch.long))

def load_package(package):
    p=Path(package)
    integrity=json.loads((p/'PAYLOAD_SHA256.json').read_text())
    for name,value in integrity.items():assert sha(p/name)==value,name
    rows=json.loads((p/'COHORT541.json').read_text())['rows']
    assert len(rows)==541 and len({r['subject_id'] for r in rows})==541
    assert {s:sum(r['split']==s for r in rows) for s in ('train','validation','test')}=={'train':379,'validation':82,'test':80}
    return rows,integrity
