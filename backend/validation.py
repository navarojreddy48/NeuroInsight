"""Strict prepared-volume contract. This does not perform raw-scan preprocessing."""
import hashlib
import io
import re
import numpy as np

MODEL_SHA='6dbdfa82eba42eaf097acb4b4fc93228eb25bfb8cf3b8d3955b9b8445d71adfe'
ENCODER_SHA='a3e064938b8a6a99fa23c5e334a6f5692ad1fa33260f4895e58f69703cf14fef'
MAX_FILE=8500000
FIELDS={'age','sex','mmse','adas_cog13','cdr_global','apoe4'}

def clinical_values(value):
    if not isinstance(value,dict) or set(value)!=FIELDS:
        raise ValueError('Clinical data must contain the six approved fields.')
    for key,lo,hi in [('age',18,120),('mmse',0,30),('adas_cog13',0,85)]:
        x=value[key]
        if x is not None and (isinstance(x,bool) or not isinstance(x,(int,float)) or not np.isfinite(x) or not lo<=x<=hi):
            raise ValueError('Invalid clinical range: '+key)
    for key,allowed in [('sex',[1,2]),('apoe4',[0,1,2]),('cdr_global',[0,.5,1,2,3])]:
        x=value[key]
        if x is not None and (isinstance(x,bool) or x not in allowed):
            raise ValueError('Invalid clinical category: '+key)
    return value

def volume(data):
    if not 128<=len(data)<=MAX_FILE:
        raise ValueError('Unexpected prepared-volume file size.')
    stream=io.BytesIO(data)
    version=np.lib.format.read_magic(stream)
    if version==(1,0):shape,fortran,dtype=np.lib.format.read_array_header_1_0(stream,max_header_size=4096)
    elif version==(2,0):shape,fortran,dtype=np.lib.format.read_array_header_2_0(stream,max_header_size=4096)
    else:raise ValueError('Use NumPy volume format v1 or v2.')
    if shape!=(128,128,128,1) or fortran or dtype!=np.dtype('<f4'):
        raise ValueError('Expected C-order float32 (128,128,128,1), without resizing.')
    if stream.tell()+128**3*4!=len(data):raise ValueError('Prepared array size does not match its header.')
    stream.seek(0)
    x=np.load(stream,allow_pickle=False,max_header_size=4096)
    if not isinstance(x,np.ndarray) or x.shape!=(128,128,128,1) or x.dtype!=np.dtype('<f4') or not x.flags.c_contiguous:
        raise ValueError('Expected C-order float32 (128,128,128,1), without resizing.')
    if stream.tell()!=len(data) or not np.isfinite(x).all() or float(np.std(x,dtype=np.float64))<1e-8:
        raise ValueError('Volume is empty, constant, nonfinite or has trailing bytes.')
    return x[None]

def check_preparation(case_id,record,mri,pet,pipeline_id):
    if not re.fullmatch(r'[A-Za-z0-9_-]{3,40}',case_id):
        raise ValueError('Use a de-identified study code, 3 to 40 characters.')
    if not isinstance(record,dict) or record.get('case_id')!=case_id or not pipeline_id or record.get('pipeline_id')!=pipeline_id:
        raise ValueError('Preparation record does not match the case / approved pipeline.')
    if any(record.get(k) is not True for k in ['reviewed','paired_subject','registration_passed']) or record.get('grid_mm')!=[2,2,2]:
        raise ValueError('Passed pairing, registration and 2 mm grid review are required.')
    for key,data in [('mri_sha256',mri),('pet_sha256',pet)]:
        if record.get(key)!=hashlib.sha256(data).hexdigest():
            raise ValueError('Prepared tensor SHA256 does not match: '+key)
    if record['mri_sha256']==record['pet_sha256']:
        raise ValueError('MRI and PET files are identical; review the pairing.')
    return True

def output_probabilities(value):
    p=np.asarray(value,dtype=np.float64).reshape(-1)
    if p.shape!=(3,) or not np.isfinite(p).all() or np.any(p<0) or np.any(p>1) or abs(float(p.sum())-1)>1e-4:
        raise ValueError('Model returned invalid three-class probabilities.')
    return dict(zip(['CN','MCI','AD'],map(float,p)))
