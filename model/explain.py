"""Validation-only Grad-CAM and conditional clinical SHAP after training."""
import argparse,json
from pathlib import Path
import numpy as np
import torch
from torch.nn import functional as F
from data import ClinicalEncoder,Pairs,load_package
from model import NeuroInsight

def main():
    a=argparse.ArgumentParser();a.add_argument('--base',required=True);a.add_argument('--subject');args=a.parse_args()
    base=Path(args.base);rows,_=load_package(Path(__file__).parent)
    train=[r for r in rows if r['split']=='train'];val=[r for r in rows if r['split']=='validation']
    row=next((r for r in val if r['subject_id']==args.subject),None) if args.subject else val[0]
    assert row is not None,'Explain only a validation subject with this utility'
    encoder=ClinicalEncoder().fit(train);out=base/'training541_proposed_model_v1/multimodal'
    saved=torch.load(out/'BEST.pt',map_location='cpu',weights_only=False)
    assert saved['fingerprint']['clinical_encoder']==encoder.state
    device='cuda' if torch.cuda.is_available() else 'cpu'
    model=NeuroInsight(len(encoder.transform(row))).to(device);model.load_state_dict(saved['model']);model.eval()
    sample=Pairs(base,[row],encoder)[0];m,p,c=[t[None].to(device) for t in sample[:3]]
    # Disable checkpointing during explanation to retain genuine target-layer activations.
    activations={};handles=[]
    def capture(name):
        def hook(module,inputs,output):activations[name]=output;output.retain_grad()
        return hook
    for name,branch in [('MRI',model.mri),('PET',model.pet)]:handles.append(branch.cbam.register_forward_hook(capture(name)))
    scores=model(m,p,c);target=int(scores.argmax(-1));scores[0,target].backward()
    dest=out/'explanations'/row['subject_id'];dest.mkdir(parents=True,exist_ok=True)
    for name,x in activations.items():
        weights=x.grad.mean((2,3,4),keepdim=True)
        cam=(weights*x).sum(1,keepdim=True).relu()
        cam=F.interpolate(cam,size=(128,128,128),mode='trilinear',align_corners=False)
        cam=cam/(cam.amax()+1e-12);np.save(dest/(name+'_GradCAM_ZYX.npy'),cam[0,0].detach().cpu().numpy())
    for h in handles:h.remove()
    with torch.no_grad():mf=model.mri(m);pf=model.pet(p)
    background=np.stack([encoder.transform(r) for r in train[:32]])
    def predict_clinical(x):
        with torch.no_grad():
            x=torch.as_tensor(x,dtype=torch.float32,device=device);n=len(x)
            return model.fusion(torch.cat([mf.expand(n,-1),pf.expand(n,-1),model.clinical(x)],1)).softmax(-1).cpu().numpy()
    import shap
    explainer=shap.KernelExplainer(predict_clinical,background)
    values=np.asarray(explainer.shap_values(encoder.transform(row)[None],nsamples=256))
    np.save(dest/'clinical_SHAP_encoded.npy',values)
    (dest/'EXPLANATION.json').write_text(json.dumps({'subject_id':row['subject_id'],'split':'validation',
        'predicted_class_index':target,'class_mapping':{'CN':0,'MCI':1,'AD':2},'feature_names':encoder.state['encoded_feature_names'],
        'background_subjects':[r['subject_id'] for r in train[:32]],'SHAP_scope':'Clinical feature attribution conditional on this subject imaging; background is training-only',
        'GradCAM_scope':'Positive class-score Grad-CAM at final CBAM feature grid, upsampled to prepared ZYX tensor; coarse model attribution, not tissue segmentation or causal explanation',
        'test_accessed':False},indent=2))
    print(dest)

if __name__=='__main__':main()
