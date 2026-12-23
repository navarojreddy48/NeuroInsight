"""Fresh reference-aware 3D occlusion + exact grouped clinical Shapley for this prediction."""
import importlib.util,json,hashlib
from pathlib import Path
import numpy as np
from .preprocessing import digest

class ExplainEngine:
    def __init__(self,base,locks,model):self.base=Path(base);self.locks=locks;self.model=model
    def module(self,key):
        pin=self.locks['sources'][key];path=self.base/pin['path']
        if digest(path)!=pin['sha256']:raise ValueError('Explanation source changed.')
        spec=importlib.util.spec_from_file_location('web_xai_'+key,path);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m
    def generate(self,mri,pet,mask,clinical,probabilities,target,out,stage):
        out.mkdir(exist_ok=True)
        members=self.model.members()
        xx={'mri':mri,'pet':pet};fused=np.array([probabilities[k] for k in ['CN','MCI','AD']],np.float64)
        weights={'mri':.1,'pet':.2,'clinical':.7}
        encoded=self.model.encode(clinical,self.model.state)[None]
        image_probs={}
        def forward(mod,volume):return self.model.member_probabilities(mod,volume)
        for mod in ['mri','pet']:image_probs[mod]=forward(mod,xx[mod])
        cp=self.model.member_probabilities('clinical',encoded)
        np.testing.assert_allclose(fused,.1*image_probs['mri']+.2*image_probs['pet']+.7*cp,atol=2e-6,rtol=2e-5)
        occlusion=self.module('occlusion');core=self.module('robustness')
        if mask.shape!=(128,128,128) or mask.dtype!=bool or not mask.any():raise ValueError('Exact analysis mask is required for new-case EAI.')
        def write(path,data):
            path=Path(path);tmp=path.with_suffix('.partial');tmp.write_text(json.dumps(data,allow_nan=False));tmp.replace(path)
        patches=core.patch_indices(mask,side=16);maps={};fingerprint={'model':self.model.model_sha,'target':target,'tensor_hashes':{m:hashlib.sha256(x.tobytes()).hexdigest() for m,x in xx.items()},'clinical_encoding_sha256':hashlib.sha256(encoded.tobytes()).hexdigest(),'sources':self.locks['sources']}
        for mod in ['mri','pet']:
            image=xx[mod][0,...,0]
            if np.count_nonzero(image[~mask]):raise ValueError('Image has nonzero values outside its analysis mask.')
            references={'smooth':core.masked_smooth(image,mask,sigma=2.),'zero':np.zeros_like(image)};modmaps={}
            for ref,replacement in references.items():
                stage(f'Generating {mod.upper()} {ref}-reference EAI: {len(patches)} patches')
                records=occlusion.discover(image,replacement,mask,patches,lambda v:forward(mod,v[None,...,None]),image_probs[mod],fused,weights[mod],target,out/(mod+'_'+ref+'_PATCHES.json'),fingerprint,write,lambda msg:stage(mod.upper()+' EAI · '+ref+' · '+msg))
                scores=np.array([r['signed_probability_drop'] for r in records]);modmaps[ref]=occlusion.signed_map(mask.shape,mask,patches,scores)
            np.savez_compressed(out/(mod.upper()+'_EAI_3D.npz'),**modmaps,analysis_mask=mask)
            self.preview(image,modmaps,mask,out/(mod.upper()+'_EAI.png'),mod,target)
            maps[mod]={'method':'Signed single-patch finite occlusion','patch_side_voxels':16,'patch_mm':32,'references':['smooth sigma=2 voxels','zero'],'patch_count':len(patches),'array_order':'ZYX','full_3D_map':mod.upper()+'_EAI_3D.npz','preview':mod.upper()+'_EAI.png','independent_faithfulness_checked':False}
        stage('Generating exact clinical grouped Shapley: 64 coalitions / 32 training backgrounds')
        xai=self.module('clinical_xai');package=Path(self.model.package)
        bg=package/'BACKGROUND32.json';manifest=json.loads((package/'XAI_PAYLOAD_SHA256.json').read_text())
        if digest(package/'XAI_PAYLOAD_SHA256.json')!=self.locks['xai_manifest_sha256'] or digest(bg)!=self.locks['background_sha256']:raise ValueError('Pinned clinical explanation source changed.')
        if digest(bg)!=manifest['BACKGROUND32.json']:raise ValueError('Clinical background changed.')
        background=json.loads(bg.read_text())
        if len(background['subjects'])!=32 or not set(background['subjects'])<=set(self.model.state['fit_subjects']):raise ValueError('Background must use training subjects only.')
        with self.model._inference_lock:
            clinical_result=xai.clinical_shapley(members['clinical'],encoded[0],background['encoded'],xai.groups(self.model.state),target,weights,image_probs)
        if abs(clinical_result['target_ensemble_probability']-fused[target])>2e-5:raise ValueError('Clinical explanation and current prediction disagree.')
        write(out/'CLINICAL_EAI.json',clinical_result)
        import matplotlib.pyplot as plt
        phi=clinical_result['shapley_ensemble_probability_units'];fig,ax=plt.subplots(figsize=(7,4));ax.barh(clinical_result['features'],phi,color=['#a46450' if v<0 else '#277565' for v in phi]);ax.axvline(0,color='gray');ax.set_xlabel('Predicted-class probability units');ax.set_title('Exact clinical grouped Shapley · diagnostic dependence');fig.tight_layout();fig.savefig(out/'CLINICAL_EAI.png',dpi=120);plt.close(fig)
        summary={'status':'generated_for_current_case','target_class_index':target,'model_sha256':self.model.model_sha,'input_tensor_sha256':fingerprint['tensor_hashes'],'imaging':maps,'clinical':clinical_result,'limitations':['Coarse reference-dependent regional response, not additive voxel attribution or clinical validation.','Zero/smooth references may disagree. New-case deletion/insertion controls were not run.','Clinical cognitive assessments have diagnostic dependence.'],'source_sha256':self.locks['sources']}
        summary['clinical_encoding_sha256']=fingerprint['clinical_encoding_sha256']
        summary['artifact_sha256']={p.name:digest(p) for p in out.iterdir() if p.name.endswith(('.npz','.png')) or p.name=='CLINICAL_EAI.json'}
        write(out/'EAI_RESULT.json',summary);return summary
    @staticmethod
    def preview(image,maps,mask,path,mod,target):
        import matplotlib.pyplot as plt
        center=np.rint(np.argwhere(mask).mean(0)).astype(int);limit=max(max(float(abs(v).max()) for v in maps.values()),1e-12)
        fig,axes=plt.subplots(2,3,figsize=(10,7))
        for row,ref in enumerate(['smooth','zero']):
            for axis in range(3):
                axes[row,axis].imshow(np.take(image,center[axis],axis),cmap='gray',origin='lower')
                heat=np.take(maps[ref],center[axis],axis);msk=np.take(mask,center[axis],axis)
                axes[row,axis].imshow(np.ma.masked_where(~msk,heat),origin='lower',cmap='coolwarm',alpha=.55,vmin=-limit,vmax=limit);axes[row,axis].axis('off');axes[row,axis].set_title(ref+' · tensor '+['z','y','x'][axis])
        fig.suptitle(mod.upper()+f' · current predicted class {target}\nThree-plane preview of a full 3D, 32 mm patch-response map');fig.tight_layout();fig.savefig(path,dpi=120);plt.close(fig)

    def previous_gradcam(self,mri,pet,clinical,path):
        """3D Grad-CAM of the previous 3D model, kept for comparison only: it never gives the result of an uploaded scan.
        Only evidence for that model's own answer is drawn, inside the brain."""
        from scipy.ndimage import zoom
        from .hybrid import draw_gradcam
        names=['CN','MCI','AD'];p=self.model.predict(mri,pet,clinical);answer=max(names,key=lambda k:p[k]);members=self.model.members();xai=self.module('clinical_xai');maps={}
        for mod,volume,weight in (('mri',mri,.1),('pet',pet,.2)):
            prefix,tail,_=xai.make_probe(members[mod],mod,volume)
            cam=xai.gradcam(prefix,tail,volume,names.index(answer),weight)['positive'];maps[mod]=np.maximum(zoom(cam,np.array([128]*3)/np.array(cam.shape),order=1,mode='nearest',grid_mode=True),0)
        inside=draw_gradcam(mri[0],pet[0],maps,path,through_peak=True)
        return {'status':'completed','model':'Previous 3D model','model_sha256':self.model.model_sha,'predicted_class':answer,'inside_brain':inside}
    def generate_gradcam(self,mri,pet,clinical,probabilities,target,out,stage,case_id='CASE',mask=None):
        out.mkdir(exist_ok=True)
        members=self.model.members()
        xx={'mri':mri,'pet':pet}
        weights={'mri':.1,'pet':.2,'clinical':.7}
        encoded=self.model.encode(clinical,self.model.state)[None]
        xai=self.module('clinical_xai')
        package=Path(self.model.package)
        vpath=package/'xai_visuals.py'
        vspec=importlib.util.spec_from_file_location('web_xai_visuals',vpath)
        xai_visuals=importlib.util.module_from_spec(vspec)
        vspec.loader.exec_module(xai_visuals)
        cams={}
        for mod in ['mri','pet']:
            stage(f'Computing {mod.upper()} 3D Grad-CAM')
            inp_vol=xx[mod]
            prefix,tail,shape=xai.make_probe(members[mod],mod,inp_vol)
            cams[mod]=xai.gradcam(prefix,tail,inp_vol,target,weights[mod])
            np.savez_compressed(out/f'{mod.upper()}_NATIVE_CAM.npz',signed=cams[mod]['signed'],positive=cams[mod]['positive'],normalized_positive=cams[mod]['normalized_positive'])
        stage('Computing exact clinical grouped Shapley: 64 coalitions / 32 backgrounds')
        bg=package/'BACKGROUND32.json'
        manifest=json.loads((package/'XAI_PAYLOAD_SHA256.json').read_text())
        if digest(package/'XAI_PAYLOAD_SHA256.json')!=self.locks['xai_manifest_sha256'] or digest(bg)!=self.locks['background_sha256']:
            raise ValueError('Pinned clinical explanation source changed.')
        background=json.loads(bg.read_text())
        image_probs={'mri':self.model.member_probabilities('mri',mri),'pet':self.model.member_probabilities('pet',pet)}
        with self.model._inference_lock:
            clinical_result=xai.clinical_shapley(members['clinical'],encoded[0],background['encoded'],xai.groups(self.model.state),target,weights,image_probs)
        (out/'CLINICAL_SHAPLEY.json').write_text(json.dumps(clinical_result,allow_nan=False))
        stage('Rendering 3D Grad-CAM overlays and clinical Shapley chart')
        pred_class=['CN','MCI','AD'][target]
        target_prob=float(probabilities[pred_class])
        if mask is None or not mask.any():
            mask=(mri[0,...,0]!=0)|(pet[0,...,0]!=0)
            if not mask.any():mask=np.ones((128,128,128),bool)
        images={'mri':mri[0,...,0],'pet':pet[0,...,0]}
        quality=xai_visuals.render(images,mask,cams,clinical_result,case_id,'research',pred_class,target_prob,out)
        summary={'status':'generated_for_current_case','method':'3D Grad-CAM + Grouped Clinical Shapley','target_class_index':target,'predicted_class':pred_class,'model_sha256':self.model.model_sha,'image_stats':{m:{k:val for k,val in cams[m].items() if k not in ['signed','positive','normalized_positive']} for m in cams},'display_quality':quality,'clinical':clinical_result,'artifact_sha256':{p.name:digest(p) for p in out.iterdir() if p.name.endswith(('.npz','.png')) or p.name in ['CLINICAL_SHAPLEY.json','GRADCAM_RESULT.json']}}
        (out/'GRADCAM_RESULT.json').write_text(json.dumps(summary,indent=2))
        return summary
