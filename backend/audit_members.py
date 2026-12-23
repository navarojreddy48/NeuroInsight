"""Read-only load audit for available frozen members; not a full multimodal test."""
import hashlib,json,os,sys
from pathlib import Path
os.environ['CUDA_VISIBLE_DEVICES']='-1'
os.environ['TF_CPP_MIN_LOG_LEVEL']='2'
os.environ['TF_NUM_INTEROP_THREADS']='2';os.environ['TF_NUM_INTRAOP_THREADS']='2'
import numpy as np,keras,tensorflow as tf
base=Path(__file__).resolve().parents[2];package=base/'best_models_late_fusion_xai_v2'
sys.path.insert(0,str(package))
from clinical_encoder import encode
locks=json.loads((package/'MODEL_LOCKS.json').read_text())
report={'tensorflow':tf.__version__,'keras':keras.__version__,'numpy':np.__version__,'scope':'Available MRI and clinical members only; no test imaging or model training','full_multimodal_inference':False,'members':{}}
for mod,name,expected in [('mri','MRI_CV_SELECTED.keras',locks['mri']['sha256']),('clinical','CLINICAL_LEGACY.keras',locks['clinical']['converted_keras_sha256'])]:
    path=package/name
    assert hashlib.sha256(path.read_bytes()).hexdigest()==expected
    model=keras.models.load_model(path,compile=False,safe_mode=True)
    report['members'][mod]={'loaded':True,'sha256':expected,'parameters':model.count_params(),'input_shape':str(model.input_shape),'output_shape':str(model.output_shape)}
    if mod=='clinical':
        row=next(r for r in json.loads((package/'VALIDATION82_MANIFEST.json').read_text())['rows'] if r['subject_id']==os.environ['NEURO_REFERENCE_CASE'])
        x=encode(row['clinical'],json.loads((package/'LEGACY_CLINICAL_ENCODER.json').read_text()))[None]
        value=model({'clinical':x},training=False)
        if isinstance(value,(tuple,list)):value=value[0]
        ref=json.loads((package/'AUDITED_CPU_MEMBER_VALIDATION_PROBABILITIES.json').read_text());index=ref['subjects'].index(row['subject_id'])
        np.testing.assert_allclose(value.numpy()[0],ref['probabilities']['clinical'][index],atol=2e-6,rtol=2e-5)
        report['members'][mod]['actual_forward_reference_parity']=True
    del model;keras.backend.clear_session()
(Path(__file__).resolve().parents[1]/'MEMBER_LOAD_AUDIT.json').write_text(json.dumps(report,indent=2))
print(json.dumps(report,indent=2))
