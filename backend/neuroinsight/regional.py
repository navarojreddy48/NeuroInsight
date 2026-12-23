"""Frozen regional-measurement models (SynthSeg volumes + florbetapir uptake ratios). NumPy only; nothing is fitted here.
regional_models.json is produced, and checked against the original scikit-learn models, by export_regional_models.py."""
import hashlib,json
from pathlib import Path
import numpy as np

MODEL_FILE=Path(__file__).parent/'regional_models.json'
EXPECTED_SHA='bb3f3d42565a7de2407c963ebe15d95c9cb8b5a0432e4de09bb2307d0808b300'
PAIRS=[(2,41),(3,42),(4,43),(5,44),(7,46),(8,47),(10,49),(11,50),(12,51),(13,52),(17,53),(18,54),(26,58),(28,60)]
MIDLINE=[14,15,16]
NAMES=['White matter','Cortex','Lateral ventricles','Temporal horns','Cerebellar white matter','Cerebellar cortex','Thalamus','Caudate','Putamen','Pallidum','Hippocampus','Amygdala','Accumbens','Ventral diencephalon','Third ventricle','Fourth ventricle','Brainstem']
REGION_LABELS=dict(zip(NAMES,PAIRS+[(k,) for k in MIDLINE]))
REQUIRED=('age','sex','mmse','adas_cog13','cdr_global')
MRI_LIMIT,PET_LIMIT=1.,4. # fixed colour scales, so different people can be compared

def measure(labels,ratio,voxel_mm3,ids):
    """Region volumes (mm3) and mean PET ratios, on the MRI grid."""
    flat=np.asarray(labels).astype(np.int64).ravel();size=max(int(flat.max()),max(ids))+1
    n=np.bincount(flat,minlength=size);total=np.bincount(flat,weights=np.asarray(ratio,np.float64).ravel(),minlength=size)
    missing=[k for k in ids if n[k]==0]
    if missing:raise ValueError('Segmentation is missing required brain regions.')
    return [float(n[k]*voxel_mm3) for k in ids],[float(total[k]/n[k]) for k in ids]

def features(volumes,ratios,ids):
    """18 MRI + 18 PET features, in training order."""
    v=dict(zip(ids,map(float,volumes)));p=dict(zip(ids,map(float,ratios)));total=sum(v.values())
    if min(v.values())<=0 or not all(np.isfinite(list(v.values())+list(p.values()))):raise ValueError('Regional measurements are invalid.')
    mri=[np.log(x/total) for x in [v[a]+v[b] for a,b in PAIRS]+[v[k] for k in MIDLINE]]+[np.log(total)]
    pet=[(p[a]+p[b])/2 for a,b in PAIRS]+[p[k] for k in MIDLINE]
    return np.array(mri+pet+[pet[1]/pet[0]])

def _softmax(z):z=z-z.max();e=np.exp(z);return e/e.sum()
def _parts(m,x):
    """Each input's exact share of the score, per model output: coefficient x standardised value. Missing flags join their input."""
    n=len(x);missing=np.isnan(x);z=np.concatenate([np.where(missing,m['median'],x),missing[m['missing_columns']].astype(float)])
    c=np.array(m['coef'])*(z-np.array(m['mean']))/np.array(m['scale']);out=c[:,:n].copy()
    for j,k in enumerate(m['missing_columns']):out[:,k]+=c[:,n+j]
    return out
def _adjusted(m,x):
    """Image features as distance from healthy people of the same age and sex, plus demographics."""
    age_sex=np.where(np.isnan(x[36:38]),m['age_sex_median'],x[36:38])
    return np.concatenate([(x[:36]-(np.array(m['norm_coef'])@age_sex+np.array(m['norm_intercept'])))/np.array(m['norm_sd']),x[36:40]])
def _pipe(m,x):
    missing=np.isnan(x);x=np.where(missing,m['median'],x)
    x=np.concatenate([x,missing[m['missing_columns']].astype(float)]) if m['missing_columns'] else x
    z=np.array(m['coef'])@((x-np.array(m['mean']))/np.array(m['scale']))+np.array(m['intercept'])
    if len(z)==1:
        p=1/(1+np.exp(-z[0]));return np.array([1-p,p])
    return _softmax(z)
def _image(m,x):
    return _pipe(m['pipe'],_adjusted(m,x))

class RegionalModels:
    def __init__(self,path=MODEL_FILE,expected=None):
        data=Path(path).read_bytes()
        if expected and hashlib.sha256(data).hexdigest()!=expected:raise RuntimeError('Regional model file changed.')
        self.spec=json.loads(data);self.ids=self.spec['label_ids'];self.sha=hashlib.sha256(data).hexdigest()
    def raw(self,key,x):
        m=self.spec['models'][key];x=np.asarray(x,float)
        if m['kind']=='image':return _image(m,x)
        p=np.clip(_image(m['image'],x[:40]),1e-4,1)
        return _pipe(m['pipe'],np.concatenate([x[36:],np.log(p[1:]/p[0])]))
    def answer(self,key,x):
        m=self.spec['models'][key];p=self.raw(key,x)
        if not np.isfinite(p).all() or abs(p.sum()-1)>1e-6:raise ValueError('Regional prediction is invalid.')
        p=dict(zip(m['classes'],map(float,p)))
        return {'model':m['name'],'model_sha256':m['source_sha256'],'inputs':m['inputs'],'probabilities':p,'predicted_class':max(p,key=p.get),'tested_on':m['tested_on']}
    def explain_two(self,x):
        """Plus moves the CN vs AD score towards AD. Shares and intercept add up to the score (log-odds of AD)."""
        m=self.spec['models']['cn_ad'];a=_adjusted(m,x);c=_parts(m['pipe'],a)[0];p=self.raw('cn_ad',x)[1]
        if abs(1/(1+np.exp(-(c.sum()+m['pipe']['intercept'][0])))-p)>1e-9:raise ValueError('Explanation does not add up.')
        rows=lambda v:[{'region':n,'value':round(float(k),4)} for n,k in zip(NAMES,v)]
        return {'mri':rows(c[:17]),'pet':rows(a[18:35]),'totals':[{'name':n,'value':round(float(v),4)} for n,v in (('Brain size (MRI)',c[:18].sum()),('Amyloid uptake (PET)',c[18:36].sum()),('Age, sex and education',c[36:39].sum()),('APOE4',c[39]))]}
    def explain_three(self,key,x,chosen):
        """Plus moves the score towards the predicted group, compared with the average of the three groups."""
        m=self.spec['models'][key];p=np.clip(_image(m['image'],x[:40]),1e-4,1);v=np.concatenate([x[36:],np.log(p[1:]/p[0])])
        c=_parts(m['pipe'],v);s=c[m['classes'].index(chosen)]-c.mean(0)
        groups=[('MRI and PET together',s[-2:].sum()),('Age, sex and education',s[:3].sum()),('APOE4',s[3]),('MMSE',s[4]),('ADAS-Cog',s[5]),('CDR',s[6])]
        return {'towards':chosen,'totals':[{'name':n,'value':round(float(g),4)} for n,g in groups]}
    def predict(self,measured,clinical):
        if any(clinical.get(k) is None for k in REQUIRED):return {'status':'unavailable','reason':'Age, sex, MMSE, ADAS-Cog and CDR are all needed.'}
        c=lambda k:np.nan if clinical.get(k) is None else float(clinical[k])
        x=np.concatenate([features(measured['volumes_mm3'],measured['regional_ratio'],self.ids),[c('age'),c('sex'),c('education'),c('apoe4')]])
        v=np.concatenate([x,[c('mmse'),c('adas_cog13'),c('cdr_global')]]);three=self.answer('three_cdr',v)
        return {'status':'completed','three_class':three,'cn_vs_ad':self.answer('cn_ad',x),'explanation':{'cn_vs_ad':self.explain_two(x),'three_class':self.explain_three('three_cdr',v,three['predicted_class'])},'estimated_fields':[k for k in ['education','apoe4'] if clinical.get(k) is None],'model_file_sha256':self.sha}
