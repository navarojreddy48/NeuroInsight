import numpy as np
import json
import logging
import shutil
import threading
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from validation import MODEL_SHA,output_probabilities

# Plain reasons by stage. Internal error details go only to the log.
STAGE_HELP={
    'loading raw':'The scans could not be opened. Use a 3D NIfTI file or a ZIP with one complete DICOM series for each scan.',
    'skull stripping':'The brain could not be separated from the rest of the MRI. Check that it is a T1-weighted head scan.',
    'segmentation':'The brain regions could not be marked on this MRI. Image quality may be too low, or the computer may be short of memory.',
    'registering':'The PET could not be lined up with the MRI. Check that both scans are from the same person.',
    'smoothing':'The PET does not cover the whole reference region, or its values are not usable.',
}

class Jobs:
    def __init__(self,store,preprocessing,model,runtime,regional=None,hybrid=None):
        self.hybrid=hybrid;self.regional=regional;self.store=store;self.preprocessing=preprocessing;self.model=model;self.runtime=runtime.resolve()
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
    def regional_result(self,preparation,clinical):
        """Regional models need region measurements, which only the raw scan workflow produces."""
        hold=lambda why:{'status':'unavailable','reason':why}
        measured=preparation.get('regional_measurements')
        if self.regional is None:return hold('The regional models could not be loaded.')
        if not measured:return hold('The regional models need original MRI and PET scans, not prepared volumes.')
        if measured.get('segmentation_mode')!='standard':return hold('The computer ran out of memory while marking the brain regions. Close other programs and try again.')
        if 'error' in measured:return hold(measured['error'])
        try:return self.regional.predict(measured,clinical)
        except Exception:
            logging.getLogger('neuroinsight').exception('Regional prediction failed');return hold('The regional prediction failed its checks.')
    def current_result(self,mri,pet,preparation,clinical,art,stage):
        """Uploaded scans use the current models only: the hybrid network for CN/MCI/AD and the regional model for CN vs AD.
        If either cannot run, nothing is predicted. The regional model's own three-class answer is stored as the baseline."""
        from .raw_pipeline import RawHold
        log=logging.getLogger('neuroinsight')
        stage('Running the regional models');regional=self.regional_result(preparation,clinical)
        if regional['status']!='completed':raise RawHold(regional['reason']+' Nothing was predicted.')
        stage('Running the hybrid deep-learning network')
        if self.hybrid is None:raise RawHold('The deep-learning network could not be loaded. Restart the analysis service. Nothing was predicted.')
        try:answer,why,maps=self.hybrid.predict(mri[0],pet[0],preparation['regional_measurements'],clinical)
        except Exception:
            log.exception('Hybrid prediction failed');raise RawHold('The deep-learning network failed its checks. Nothing was predicted.') from None
        regional|={'main_model':'hybrid_network','baseline_three_class':regional['three_class'],'three_class':answer,'gradcam_status':'failed'};regional['explanation']=regional['explanation']|{'three_class':why}
        if art is not None:
            try:
                from .hybrid import draw_gradcam
                regional|={'gradcam_inside_brain':draw_gradcam(mri[0],pet[0],maps,art/'HYBRID_GRADCAM.png'),'gradcam_status':'completed'}
            except Exception:
                log.exception('Hybrid Grad-CAM failed');(art/'HYBRID_GRADCAM.png').unlink(missing_ok=True)
        return regional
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
            current='regional_measurements' in preparation   # original scans; prepared volumes (API only) still use the earlier network
            if not current and self.model is None:raise RuntimeError('Inference model is not ready.')
            artifacts=getattr(self.preprocessing,'artifacts',None)
            art=artifacts.folder(jid) if artifacts else None
            if art:art.mkdir(exist_ok=True)
            regional=self.current_result(mri,pet,preparation,clinical,art,stage) if current else self.regional_result(preparation,clinical)
            full_clinical=clinical;clinical={k:v for k,v in clinical.items() if k!='education'}
            if current:probabilities=regional['three_class']['probabilities']
            else:
                stage('Running the earlier deep-learning model')
                probabilities=self.model.predict(mri,pet,clinical)
                probabilities=output_probabilities(list(probabilities[k] for k in ['CN','MCI','AD']))
            stage('Generating research result')
            record=json.loads((folder/'metadata.json').read_text())
            if art:
                np.save(art/'mri.npy',mri[0],allow_pickle=False);np.save(art/'pet.npy',pet[0],allow_pickle=False)
                for name in ['analysis_mask.npy']:
                    if (folder/name).exists():shutil.copyfile(folder/name,art/name)
                for name in ['registration_QC.png','PREPARATION_QC.png']:
                    hits=list(folder.rglob(name))
                    if hits:shutil.copyfile(hits[0],art/name)
            if art and regional['status']=='completed':
                stage('Drawing the regional brain map')
                try:
                    from .regional_map import render
                    render(folder/'native/mri.nii.gz',folder/'native/labels_in_MRI.nii.gz',regional['explanation'],art);regional['map_status']='completed'
                except Exception:
                    logging.getLogger('neuroinsight').exception('Regional map failed');regional['map_status']='failed'
                    for name in ['REGION_MAP_MRI.png','REGION_MAP_PET.png']:(art/name).unlink(missing_ok=True)
            result={'schema':'neuroinsight.research.v1','case_id':record['case_id'],'request_id':jid,'research_only':True,'model_sha256':MODEL_SHA,'probabilities':probabilities,'predicted_class':max(probabilities,key=probabilities.get),'weights':{'mri':.1,'pet':.2,'clinical':.7},'input_sha256':record['hashes'],'preparation':preparation,'missing_clinical_fields':[k for k,v in full_clinical.items() if v is None],'explanations':{'status':'not_generated'},'diagnostic_dependence':True,'calibrated_clinical_risk':False}
            if current and art and getattr(self.model,'eai_capable',False):
                stage('Drawing the previous Grad-CAM for comparison')
                try:regional['previous_gradcam']=self.preprocessing.explainer.previous_gradcam(mri,pet,clinical,art/'PREVIOUS_GRADCAM.png')
                except Exception:
                    logging.getLogger('neuroinsight').exception('Previous Grad-CAM failed');regional['previous_gradcam']={'status':'failed'};(art/'PREVIOUS_GRADCAM.png').unlink(missing_ok=True)
            result['regional_models']=regional
            if current:
                main=regional['three_class'];result|={'prediction_source':'regional_models','model_sha256':main['model_sha256'],'weights':{}}
            else:
                result['prediction_source']='deep_learning';result['deep_learning']={k:result[k] for k in ['model_sha256','probabilities','predicted_class','weights']}
            if record.get('explain') and not current:
                self.store.update(jid,result=result,stage='Prediction complete; generating 3D Grad-CAM explanations')
                try:
                    if art is None:raise ValueError('Artifact storage is unavailable.')
                    target_idx=['CN','MCI','AD'].index(result['deep_learning']['predicted_class'])
                    mask=np.load(folder/'analysis_mask.npy',allow_pickle=False).astype(bool) if (folder/'analysis_mask.npy').exists() else None
                    result['explanations']=self.preprocessing.explainer.generate_gradcam(
                        mri, pet, clinical, probabilities, target_idx, art, stage, record.get('case_id','CASE'), mask=mask
                    )
                except Exception as exc:
                    logging.getLogger('neuroinsight').exception('Grad-CAM generation failed: %s', exc)
                    try:
                        if art and (folder/'analysis_mask.npy').exists():
                            result['explanations']=self.preprocessing.explainer.generate(mri,pet,np.load(folder/'analysis_mask.npy',allow_pickle=False).astype(bool),clinical,probabilities,['CN','MCI','AD'].index(result['deep_learning']['predicted_class']),art,stage)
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
            message=str(exc) if isinstance(exc,RawHold) else next((text for key,text in STAGE_HELP.items() if key in current_stage.lower()),'The analysis stopped unexpectedly. Try once more. If it happens again, restart the service.')+' Nothing was predicted.'
            logging.getLogger('neuroinsight').error('Prediction worker failed for job %s: %s\n%s', jid, exc, traceback.format_exc())
            self.clear(folder)
            self.store.update(jid,status='failed',stage=current_stage+' failed; uploaded volumes cleared',error=message)
        finally:
            self.clear(folder)
            with self.lock:self.pending.discard(jid)
    def close(self):self.pool.shutdown(wait=True,cancel_futures=False)
