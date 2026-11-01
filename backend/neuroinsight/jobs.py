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
            record=json.loads((folder/'metadata.json').read_text())
            result={'schema':'neuroinsight.research.v1','case_id':record['case_id'],'request_id':jid,'research_only':True,'model_sha256':MODEL_SHA,'probabilities':probabilities,'predicted_class':max(probabilities,key=probabilities.get),'weights':{'mri':.1,'pet':.2,'clinical':.7},'input_sha256':record['hashes'],'preparation':preparation,'missing_clinical_fields':[k for k,v in clinical.items() if v is None],'explanations':{'status':'not_generated'},'diagnostic_dependence':True,'calibrated_clinical_risk':False}
            if record.get('explain'):
                self.store.update(jid,result=result,stage='Prediction complete; generating new-case EAI')
                try:
                    if art is None or not (folder/'analysis_mask.npy').exists():raise ValueError('Exact analysis mask unavailable.')
                    result['explanations']=self.preprocessing.explainer.generate(mri,pet,np.load(folder/'analysis_mask.npy',allow_pickle=False).astype(bool),clinical,probabilities,['CN','MCI','AD'].index(result['predicted_class']),art,stage)
                except Exception:
                    result['explanations']={'status':'failed','message':'Prediction succeeded; fresh EAI failed or was incomplete. No cached maps were substituted.'}
                    if art:
                        for name in ['MRI_EAI.png','PET_EAI.png','CLINICAL_EAI.png','MRI_EAI_3D.npz','PET_EAI_3D.npz','CLINICAL_EAI.json','EAI_RESULT.json']:(art/name).unlink(missing_ok=True)
            if artifacts:artifacts.finish(jid)
            self.clear(folder)
            self.store.update(jid,status='completed',stage='Completed; uploaded volumes cleared',result=result)
        except Exception as exc:
            from .raw_pipeline import RawHold
            message=str(exc) if isinstance(exc,RawHold) else 'Input preparation or inference failed. Ask the operator to check compatibility; no prediction was produced.'
            logging.getLogger('neuroinsight').error('Prediction worker failed for job %s; no result returned.',jid)
            self.clear(folder)
            self.store.update(jid,status='failed',stage=current_stage+' failed; uploaded volumes cleared',error=message)
        finally:
            self.clear(folder)
            with self.lock:self.pending.discard(jid)
    def close(self):self.pool.shutdown(wait=True,cancel_futures=False)
