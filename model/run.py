"""Run GPU smoke test, then a separate resumable training run. Never evaluates test."""
import argparse,copy,json,math,os,random,time
from pathlib import Path
import numpy as np
import torch
from torch.utils.data import DataLoader
from model import NeuroInsight
from data import ClinicalEncoder,Pairs,load_package,sha

def save_json(p,v):
    p=Path(p);tmp=p.with_suffix('.tmp');tmp.write_text(json.dumps(v,indent=2));tmp.replace(p)

def save_torch(p,v):
    p=Path(p);tmp=p.with_suffix('.tmp');torch.save(v,tmp);tmp.replace(p)

def metrics(labels,preds):
    cm=np.zeros((3,3),dtype=int)
    for y,p in zip(labels,preds):cm[y,p]+=1
    tp=np.diag(cm);rec=tp/np.maximum(cm.sum(1),1);prec=tp/np.maximum(cm.sum(0),1)
    f1=2*prec*rec/np.maximum(prec+rec,1e-12)
    return {'accuracy':float(tp.sum()/max(cm.sum(),1)),'macro_f1':float(f1.mean()),
        'balanced_accuracy':float(rec.mean()),'per_class_recall':rec.tolist(),'confusion_matrix':cm.tolist()}

def main():
    ap=argparse.ArgumentParser();ap.add_argument('--base',required=True);ap.add_argument('--mode',choices=['smoke','train'],default='smoke')
    ap.add_argument('--imaging-only',action='store_true');ap.add_argument('--epochs',type=int,default=50)
    args=ap.parse_args();assert args.epochs>0
    base=Path(args.base);package=Path(__file__).parent;rows,hashes=load_package(package)
    assert torch.cuda.is_available(),'Choose a GPU runtime; no training performed'
    torch.manual_seed(42);np.random.seed(42);random.seed(42);torch.cuda.manual_seed_all(42)
    torch.backends.cudnn.benchmark=False
    train=[r for r in rows if r['split']=='train'];val=[r for r in rows if r['split']=='validation']
    # Test rows are never passed to a dataset or opened here.
    encoder=ClinicalEncoder().fit(train)
    out=base/'training541_proposed_model_v1'/('imaging_only' if args.imaging_only else 'multimodal')
    out.mkdir(parents=True,exist_ok=True)
    fingerprint={'payload_hashes':hashes,'imaging_only':args.imaging_only,'seed':42,
        'optimizer':'AdamW','learning_rate':1e-4,'weight_decay':1e-4,'batch_size':1,'accumulation':4,
        'max_epochs':args.epochs,'patience':10,'selection':'validation macro_f1',
        'clinical_encoder':encoder.state,'augmentation':None,'pretrained_weights':None}
    config_file=out/'CONFIG.json'
    if config_file.exists():assert json.loads(config_file.read_text())==fingerprint,'Existing run config differs; use a new versioned output folder'
    else:save_json(config_file,fingerprint)
    model=NeuroInsight(len(encoder.transform(train[0])),args.imaging_only).cuda()
    counts=np.bincount([r['label_index'] for r in train],minlength=3)
    loss_fn=torch.nn.CrossEntropyLoss(reduction='sum',weight=torch.tensor(len(train)/(3*counts),dtype=torch.float32,device='cuda'))
    optimizer=torch.optim.AdamW(model.parameters(),lr=1e-4,weight_decay=1e-4)
    scaler=torch.amp.GradScaler('cuda')
    ds=Pairs(base,train,encoder)
    if args.mode=='smoke':
        for key in ('MRI_file','PET_file'):
            r=train[0];assert sha(base/r['relative_directory']/r[key])==r['output_sha256'][r[key]]
        t=time.time();model.train();batch=[v.cuda() for v in ds[0]]
        with torch.autocast('cuda',dtype=torch.float16):
            logits=model(*(v.unsqueeze(0) for v in batch[:3]));loss=loss_fn(logits,batch[3].view(1))
        assert logits.shape==(1,3) and torch.isfinite(loss)
        scaler.scale(loss).backward();scaler.unscale_(optimizer)
        assert all(p.grad is None or torch.isfinite(p.grad).all() for p in model.parameters()),'Nonfinite gradient'
        torch.nn.utils.clip_grad_norm_(model.parameters(),1.0);scaler.step(optimizer);scaler.update()
        model.eval()
        with torch.no_grad():
            with torch.autocast('cuda',dtype=torch.float16):p=model(*(v.unsqueeze(0) for v in batch[:3])).softmax(-1)
        assert torch.isfinite(p).all() and torch.allclose(p.sum(-1).float(),torch.ones(1,device='cuda'),atol=.002)
        report={'status':'PASS','subject':train[0]['subject_id'],'split':'train','loss':float(loss.detach()),
            'parameters':sum(p.numel() for p in model.parameters()),'GPU':torch.cuda.get_device_name(),
            'peak_GPU_GiB':torch.cuda.max_memory_allocated()/1024**3,'seconds':time.time()-t,
            'test_accessed':False,'clinical_encoder_fit_on':'train379','config_sha256':sha(config_file)}
        save_json(out/'SMOKE_RESULT.json',report);print(json.dumps(report,indent=2),flush=True);return
    smoke=out/'SMOKE_RESULT.json'
    assert smoke.exists() and json.loads(smoke.read_text())['status']=='PASS','Run smoke notebook first'
    assert json.loads(smoke.read_text())['config_sha256']==sha(config_file)
    # Independently check all used imaging hashes once per training launch.
    for n,r in enumerate(train+val,1):
        for key in ('MRI_file','PET_file'):
            p=base/r['relative_directory']/r[key]
            assert sha(p)==r['output_sha256'][r[key]],f'Changed tensor: {r["subject_id"]}'
        if n%20==0 or n==len(train+val):print(f'{n}/461 train/validation pairs verified',flush=True)
    loader=DataLoader(ds,batch_size=1,shuffle=True,num_workers=0)
    validation=DataLoader(Pairs(base,val,encoder),batch_size=1,shuffle=False,num_workers=0)
    history=[];start=0;best=-1.;bad=0;last=out/'LAST.pt'
    if last.exists():
        state=torch.load(last,map_location='cpu',weights_only=False)
        assert state['fingerprint']==fingerprint
        model.load_state_dict(state['model']);optimizer.load_state_dict(state['optimizer']);scaler.load_state_dict(state['scaler'])
        for item in optimizer.state.values():
            for k,v in item.items():
                if isinstance(v,torch.Tensor):item[k]=v.cuda()
        start=state['epoch']+1;best=state['best'];bad=state['bad'];history=state['history']
        torch.set_rng_state(state['torch_rng']);torch.cuda.set_rng_state_all(state['cuda_rng'])
        np.random.set_state(state['numpy_rng']);random.setstate(state['python_rng'])
        print(f'Resuming at epoch {start+1}',flush=True)
    for epoch in range(start,args.epochs):
        if bad>=10:break
        model.train();optimizer.zero_grad(set_to_none=True);total=0.;t=time.time()
        for j,batch in enumerate(loader):
            m,p,c,y=[v.cuda() for v in batch]
            group=min(4,len(loader)-(j//4)*4)
            with torch.autocast('cuda',dtype=torch.float16):loss=loss_fn(model(m,p,c),y)
            assert torch.isfinite(loss),'Nonfinite training loss'
            scaler.scale(loss/group).backward();total+=float(loss.detach())
            if (j+1)%4==0 or j+1==len(loader):
                scaler.unscale_(optimizer);torch.nn.utils.clip_grad_norm_(model.parameters(),1.0)
                scaler.step(optimizer);scaler.update();optimizer.zero_grad(set_to_none=True)
            if (j+1)%20==0 or j+1==len(loader):print(f'Epoch {epoch+1}/{args.epochs} | {j+1}/379 training subjects completed',flush=True)
        model.eval();ys=[];ps=[];vloss=0.
        with torch.no_grad():
            for batch in validation:
                m,p,c,y=[v.cuda() for v in batch]
                with torch.autocast('cuda',dtype=torch.float16):z=model(m,p,c);v=loss_fn(z,y)
                assert torch.isfinite(z).all() and torch.isfinite(v)
                vloss+=float(v);ys+=y.cpu().tolist();ps+=z.argmax(-1).cpu().tolist()
        result={'epoch':epoch+1,'train_loss':total/len(loader),'validation_loss':vloss/len(validation),
                **metrics(ys,ps),'seconds':time.time()-t}
        history.append(result);improved=result['macro_f1']>best+1e-8
        if improved:best=result['macro_f1'];bad=0
        else:bad+=1
        # Store CPU weights so loading a checkpoint does not transiently duplicate GPU weights.
        weights={k:v.detach().cpu() for k,v in model.state_dict().items()}
        if improved:save_torch(out/'BEST.pt',{'model':weights,'fingerprint':fingerprint,'epoch':epoch+1,'metrics':result})
        save_torch(last,{'model':weights,'optimizer':optimizer.state_dict(),'scaler':scaler.state_dict(),
            'epoch':epoch,'best':best,'bad':bad,'history':history,'fingerprint':fingerprint,
            'torch_rng':torch.get_rng_state(),'cuda_rng':torch.cuda.get_rng_state_all(),
            'numpy_rng':np.random.get_state(),'python_rng':random.getstate()})
        save_json(out/'HISTORY.json',history);print(json.dumps(result),flush=True)
    save_json(out/'TRAINING_RESULT.json',{'completed_epochs':len(history),'best_validation_macro_f1':best,
        'test_evaluated':False,'early_stopped':bad>=10,'checkpoint':str(out/'BEST.pt')})
    print('Training stage complete. Test set remains unopened. Return TRAINING_RESULT.json and HISTORY.json.',flush=True)

if __name__=='__main__':
    guard=argparse.ArgumentParser(add_help=False);guard.add_argument('--base',required=True);guard.add_argument('--imaging-only',action='store_true')
    known,_=guard.parse_known_args()
    folder=Path(known.base)/'training541_proposed_model_v1'/('imaging_only' if known.imaging_only else 'multimodal')
    folder.mkdir(parents=True,exist_ok=True);lock=folder/'ACTIVE_RUN.lock'
    # Preserve stale locks for explicit review instead of risking two writers.
    with lock.open('x') as f:f.write(json.dumps({'pid':os.getpid(),'started':time.time()}))
    try:main()
    finally:lock.unlink(missing_ok=True)
