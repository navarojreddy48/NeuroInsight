import numpy as np
import json
import logging
import shutil
import threading
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from validation import MODEL_SHA,output_probabilities

class Jobs:
    def __init__(self,store,preprocessing,model,runtime):
        self.store=store;self.preprocessing=preprocessing;self.model=model;self.runtime=runtime.resolve()
        self.pool=ThreadPoolExecutor(max_workers=1,thread_name_prefix='neuroinsight-inference')
        self.pending=set();self.lock=threading.Lock()
    def enqueue(self,jid,mode,clinical):
        with self.lock:
            if jid in self.pending:return
            self.pending.add(jid)
        self.pool.submit(self.run,jid,mode,clinical)
    def clear(self,folder):
        resolved=folder.resolve();resolved.relative_to(self.runtime/'uploads')
        if resolved.parent!=self.runtime/'uploads':raise RuntimeError('Unexpected cleanup target.')
        if resolved.exists():shutil.rmtree(resolved)
    def run(self,jid,mode,clinical):
        folder=self.runtime/'uploads'/jid
        current_stage='Queued'
        def stage(value):
            nonlocal current_stage
            current_stage=value
            self.store.update(jid,status='running',stage=value)
        try:
            mri,pet,preparation=self.preprocessing.prepare(folder,mode,stage)
            stage('Preparing clinical inputs with the frozen encoder')
            if self.model is None:raise RuntimeError('Inference model is not ready.')
            stage('Running the frozen multimodal model')
            probabilities=self.model.predict(mri,pet,clinical)
            probabilities=output_probabilities(list(probabilities[k] for k in ['CN','MCI','AD']))
            stage('Generating research result')
            record=json.loads((folder/'metadata.json').read_text())
            artifacts=getattr(self.preprocessing,'artifacts',None)
            art=artifacts.folder(jid) if artifacts else None
            if art:
                art.mkdir(exist_ok=True)
                np.save(art/'mri.npy',mri[0],allow_pickle=False);np.save(art/'pet.npy',pet[0],allow_pickle=False)
                for name in ['analysis_mask.npy']:
                    if (folder/name).exists():shutil.copyfile(folder/name,art/name)
                for name in ['registration_QC.png','PREPARATION_QC.png']:
                    hits=list(folder.rglob(name))
                    if hits:shutil.copyfile(hits[0],art/name)
            result={'schema':'neuroinsight.research.v1','case_id':record['case_id'],'request_id':jid,'research_only':True,'model_sha256':MODEL_SHA,'probabilities':probabilities,'predicted_class':max(probabilities,key=probabilities.get),'weights':{'mri':.1,'pet':.2,'clinical':.7},'input_sha256':record['hashes'],'preparation':preparation,'missing_clinical_fields':[k for k,v in clinical.items() if v is None],'explanations':{'status':'not_generated'},'diagnostic_dependence':True,'calibrated_clinical_risk':False}
            if record.get('explain'):
                self.store.update(jid,result=result,stage='Prediction complete; generating 3D Grad-CAM explanations')
                try:
                    if art is None:raise ValueError('Artifact storage is unavailable.')
                    target_idx=['CN','MCI','AD'].index(result['predicted_class'])
                    mask=np.load(folder/'analysis_mask.npy',allow_pickle=False).astype(bool) if (folder/'analysis_mask.npy').exists() else None
                    result['explanations']=self.preprocessing.explainer.generate_gradcam(
                        mri, pet, clinical, probabilities, target_idx, art, stage, record.get('case_id','CASE'), mask=mask
                    )
                except Exception as exc:
                    logging.getLogger('neuroinsight').exception('Grad-CAM generation failed: %s', exc)
                    try:
                        if art and (folder/'analysis_mask.npy').exists():
                            result['explanations']=self.preprocessing.explainer.generate(mri,pet,np.load(folder/'analysis_mask.npy',allow_pickle=False).astype(bool),clinical,probabilities,['CN','MCI','AD'].index(result['predicted_class']),art,stage)
                        else:
                            result['explanations']={'status':'failed','message':f'Prediction succeeded; Grad-CAM generation failed ({exc}).'}
                    except Exception:
                        result['explanations']={'status':'failed','message':'Prediction succeeded; fresh explanations failed.'}
                        if art:
                            for name in ['MRI_EAI.png','PET_EAI.png','CLINICAL_EAI.png','MRI_PET_GRADCAM.png','CLINICAL_SHAPLEY.png']:(art/name).unlink(missing_ok=True)
            if artifacts:artifacts.finish(jid)
            self.clear(folder)
            self.store.update(jid,status='completed',stage='Completed; uploaded volumes cleared',result=result)
        except Exception as exc:
            import traceback
            from .raw_pipeline import RawHold
            message=str(exc) if isinstance(exc,RawHold) else 'Input preparation or inference failed. Ask the operator to check compatibility; no prediction was produced.'
            logging.getLogger('neuroinsight').error('Prediction worker failed for job %s: %s\n%s', jid, exc, traceback.format_exc())
            self.clear(folder)
            self.store.update(jid,status='failed',stage=current_stage+' failed; uploaded volumes cleared',error=message)
        finally:
            self.clear(folder)
            with self.lock:self.pending.discard(jid)
    def close(self):self.pool.shutdown(wait=True,cancel_futures=False)
