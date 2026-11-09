"""Frozen model adapter. No training, resizing, ad-hoc normalization or cached XAI."""
import os
os.environ.setdefault('TF_ENABLE_ONEDNN_OPTS', '0')
import hashlib
import json
import sys
import threading
from pathlib import Path
from validation import MODEL_SHA,ENCODER_SHA,output_probabilities

def sha(path):
    h=hashlib.sha256()
    with Path(path).open('rb') as f:
        for b in iter(lambda:f.read(1048576),b''):h.update(b)
    return h.hexdigest()

class FrozenModel:
    def __init__(self):
        if os.getenv('NEURO_ENABLE_PREPARED_INFERENCE')!='1':
            raise RuntimeError('New-case inference is disabled pending operator validation.')
        self.pipeline_id=os.environ['NEURO_APPROVED_PIPELINE_ID']
        required=json.loads((Path(__file__).parent/'neuroinsight/contract.json').read_text())['pipeline_id']
        if self.pipeline_id!=required:raise RuntimeError('Use the pinned original tensor preparation contract.')
        if len(self.pipeline_id)<8 or 'REPLACE' in self.pipeline_id:
            raise RuntimeError('Configure the reviewed preprocessing pipeline ID.')
        path=Path(os.environ['NEURO_MODEL_PATH'])
        package=Path(os.environ['NEURO_MODEL_PACKAGE'])
        self.package=package;self.model_sha=MODEL_SHA
        if sha(path)!=MODEL_SHA or sha(package/'LEGACY_CLINICAL_ENCODER.json')!=ENCODER_SHA:
            raise RuntimeError('Frozen model or clinical encoder hash mismatch.')
        # Pin the importable original model package before executing its encoder.
        manifest=package/'PAYLOAD_SHA256.json'
        if sha(manifest)!='371ad812d67367303ee8b5f99715d5b7a3b95bbfae4ce2c39f74b9a2b96f7e1f':
            raise RuntimeError('Original model software manifest mismatch.')
        for name,digest in json.loads(manifest.read_text()).items():
            source=(package/name).resolve();source.relative_to(package.resolve())
            if sha(source)!=digest:raise RuntimeError('Model package integrity failure.')
        import numpy as np
        import tensorflow as tf
        import keras
        if (tf.__version__,keras.__version__,np.__version__)!=('2.21.0','3.13.2','2.1.3'):
            raise RuntimeError('Use the audited TensorFlow/Keras/NumPy runtime.')
        tf.config.experimental.enable_tensor_float_32_execution(False)
        gpus=tf.config.list_physical_devices('GPU')
        for gpu in gpus:tf.config.experimental.set_memory_growth(gpu,True)
        keras.mixed_precision.set_global_policy('float32')
        sys.path.insert(0,str(package))
        from clinical_encoder import encode
        self.encode=encode
        self.state=json.loads((package/'LEGACY_CLINICAL_ENCODER.json').read_text())
        self.model=keras.models.load_model(path,compile=False,safe_mode=True)
        self.model.trainable=False
        self._inference_lock=threading.Lock()
        if self.model.count_params()!=14787489:raise RuntimeError('Unexpected model parameter count.')
        inputs={v.name.split(':')[0]:tuple(v.shape) for v in self.model.inputs}
        expected={'mri':(None,128,128,128,1),'pet':(None,128,128,128,1),'clinical':(None,15)}
        if inputs!=expected or tuple(self.model.output_shape)!=(None,3):raise RuntimeError('Frozen model input/output signature mismatch.')
        self.np=np
        # Readiness requires actual frozen-case parity on this runtime, not merely a successful load.
        fixture=Path(os.environ['NEURO_REFERENCE_NPZ'])
        if sha(fixture)!=os.environ['NEURO_REFERENCE_SHA256']:
            raise RuntimeError('Reference fixture hash mismatch.')
        with np.load(fixture,allow_pickle=False) as z:
            xx={m:z[m] for m in ['mri','pet','clinical']}
            if any(xx[m].shape!=(1,128,128,128,1) for m in ['mri','pet']) or xx['clinical'].shape!=(1,15):
                raise RuntimeError('Reference fixture shape mismatch.')
            ref=z['probabilities']
            if not np.allclose(ref,[[.6410650014877319,.2953813374042511,.06355367600917816]],atol=1e-9,rtol=1e-8):
                raise RuntimeError('Reference outputs do not match the verified frozen case.')
            current=self.model(xx,training=False).numpy()
            output_probabilities(current)
            if not np.allclose(current,ref,atol=2.5e-5,rtol=2e-5):
                raise RuntimeError('Frozen reference-case inference parity failed.')
        try:self.members();self.eai_capable=True
        except RuntimeError:self.eai_capable=False

    def predict(self,mri,pet,clinical):
        encoded=self.encode(clinical,self.state)[None]
        if encoded.shape!=(1,15) or not self.np.isfinite(encoded).all():
            raise ValueError('Frozen clinical encoding failed.')
        with self._inference_lock:
            return output_probabilities(self.model({'mri':mri,'pet':pet,'clinical':encoded},training=False).numpy())

    def members(self):
        if hasattr(self,'_members'):return self._members
        result={}
        for layer in self.model.layers:
            inputs=getattr(layer,'inputs',[])
            if len(inputs)==1:
                name=inputs[0].name.split(':')[0]
                if name in ['mri','pet','clinical'] and hasattr(layer,'layers'):
                    if name in result:raise RuntimeError('Ambiguous explanation branch.')
                    result[name]=layer
        if set(result)!={'mri','pet','clinical'}:raise RuntimeError('Canonical modality branches are unavailable for EAI.')
        self._members=result;return result

    def member_probabilities(self,mod,volume):
        with self._inference_lock:
            value=self.members()[mod]({mod:volume},training=False)
            if isinstance(value,(list,tuple)):value=value[0]
            p=output_probabilities(value.numpy())
        return self.np.array([p[k] for k in ['CN','MCI','AD']],self.np.float64)
