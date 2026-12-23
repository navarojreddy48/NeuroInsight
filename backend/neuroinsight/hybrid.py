"""The locked hybrid network: 3D scan networks for MRI and PET, joined with region values and clinical data by gated fusion.
Loads fixed weights only; nothing is trained here. Written with TensorFlow operations and NumPy, and checked against the original network."""
import hashlib,itertools,json,math
from pathlib import Path
import numpy as np
from .regional import features

MODEL_FILE=Path(__file__).with_name('hybrid_model.npz')
EXPECTED_SHA='0d3062b33e9251d56b98d30645b9fe7afe186040991c4d21a75b41f1e9312e9d'
GROUPS=[('MRI',0,None),('PET',1,None),('Age, sex and education',2,('age','sex','education')),('APOE4',2,('apoe4',)),('MMSE',2,('mmse',)),('ADAS-Cog',2,('adas_cog13',)),('CDR',2,('cdr_global',))]
CLINICAL=('age','sex','education','apoe4','mmse','adas_cog13','cdr_global')
def _silu(x):return x/(1+np.exp(-np.clip(x,-60,60)))
def _softmax(z):z=z-z.max(-1,keepdims=True);e=np.exp(z);return e/e.sum(-1,keepdims=True)

class HybridNetwork:
    def __init__(self,path=MODEL_FILE,expected=EXPECTED_SHA,scans=True):
        data=Path(path).read_bytes();self.sha=hashlib.sha256(data).hexdigest()
        if expected and self.sha!=expected:raise RuntimeError('Hybrid network file changed.')
        with np.load(path,allow_pickle=False) as z:self.w={k:z[k] for k in z.files}
        self.meta=json.loads(bytes(self.w.pop('meta')));self.crop=tuple(self.meta['crop_zyx']);self.start=[(128-n)//2 for n in self.crop]
        if not scans:return   # fusion and explanations only need NumPy
        import tensorflow as tf
        self.tf=tf
        self.kernels={k:tf.constant(np.transpose(v,(2,3,4,1,0))) for k,v in self.w.items() if k.startswith('scan/') and v.ndim==5}
    # ----- 3D scan networks -----
    def _conv(self,x,key,stride):
        k=self.kernels[key+'.weight'];p=(int(k.shape[0])-1)//2
        return self.tf.nn.conv3d(self.tf.pad(x,[[0,0]]+[[p,p]]*3+[[0,0]]) if p else x,k,[1]+[stride]*3+[1],'VALID')
    def _norm(self,x,key):
        tf=self.tf;s=[int(v) for v in x.shape];g=tf.reshape(x,s[:4]+[8,s[4]//8]);m,v=tf.nn.moments(g,[1,2,3,5],keepdims=True)
        return tf.reshape((g-m)/tf.sqrt(v+1e-5),s)*self.w[key+'.weight']+self.w[key+'.bias']
    def _features(self,x,net):
        tf=self.tf;x=tf.nn.silu(self._norm(self._conv(x,net+'stem.0',2),net+'stem.1'))
        for i in range(3):
            b=f'{net}body.{i}.';y=tf.nn.silu(self._norm(self._conv(x,b+'f.0',2),b+'f.1'));y=self._norm(self._conv(y,b+'f.3',1),b+'f.4')
            x=tf.nn.silu(y+self._norm(self._conv(x,b+'s.0',2),b+'s.1'))
        return x
    def scan(self,modality,volume):
        """Class probabilities from the three networks of one scan type, and their Grad-CAM on the 128-cubed grid."""
        if not np.isfinite(volume).all():raise ValueError('The prepared scan has invalid values.')   # must stop here: later steps read NaN as a missing value
        a=np.asarray(volume,np.float32).reshape(128,128,128)[tuple(slice(s,s+n) for s,n in zip(self.start,self.crop))]
        if modality=='pet':a=np.where(a!=0,(a-1.3)/.4,0).astype(np.float32)
        x=np.stack([a,a[...,::-1]])[...,None];probs=[];maps=[]
        for j in range(self.meta['scan_networks']):
            net=f'scan/{modality}/{j}/';f=self._features(x,net).numpy();logits=f.mean((1,2,3))@self.w[net+'head.weight'].T+self.w[net+'head.bias']
            probs.append(_softmax(logits.mean(0).astype(float)));maps.append((net,f[0]))
        p=np.mean(probs,0);k=int(p.argmax())
        if not np.isfinite(p).all():raise ValueError('A scan network gave an invalid answer.')
        # The last layer averages the features, so the Grad-CAM weights are exactly that layer's weights for the class.
        cam=np.mean([np.maximum(f@self.w[n+'head.weight'][k],0) for n,f in maps],0)
        big=self.tf.image.resize;cam=big(cam[...,None],self.crop[1:]).numpy()[...,0]
        z=cam.shape[0];cam=big(cam.reshape(1,z,-1,1),(self.crop[0],cam.shape[1]*cam.shape[2])).numpy().reshape(self.crop)
        full=np.zeros((128,)*3,np.float32);full[tuple(slice(s,s+n) for s,n in zip(self.start,self.crop))]=cam/max(float(cam.max()),1e-8)
        return p,k,full
    # ----- gated fusion -----
    def _prepare(self,i,x):
        w=lambda k:self.w[f'prep/{i}/{k}'];gone=np.isnan(x);x=np.where(gone,w('median'),x)
        return np.clip((np.concatenate([x,gone[w('missing')].astype(float)])-w('mean'))/w('scale'),-8,8)
    def _block(self,i,regions,age_sex,p):
        w=lambda k:self.w[f'adjust/{i}/{k}'];a=np.where(np.isnan(age_sex),w('age_sex_median'),age_sex)
        z=np.clip((regions-(w('coef')@a+w('intercept')))/w('sd'),-12,12)
        return self._prepare(i,np.concatenate([z,np.log(np.clip(p[1:],1e-6,1)/max(p[0],1e-6))]))
    def fuse(self,blocks):
        """blocks: three arrays (people x values). Returns probabilities and the weight given to MRI, PET and clinical data."""
        P=W=0;n=self.meta['fusion_networks']
        for j in range(n):
            g=lambda k:self.w[f'fusion/{j}/{k}'].astype(float);H=[]
            for i,b in enumerate(blocks):
                h=_silu(b@g(f'enc.e.{i}.0.weight').T+g(f'enc.e.{i}.0.bias'));h=(h-h.mean(1,keepdims=True))/np.sqrt(h.var(1,keepdims=True)+1e-5);H.append(h*g(f'enc.e.{i}.3.weight')+g(f'enc.e.{i}.3.bias'))
            a=_softmax(np.concatenate([h@g(f'gate.{i}.weight').T+g(f'gate.{i}.bias') for i,h in enumerate(H)],1));h=sum(a[:,[i]]*v for i,v in enumerate(H))
            P=P+_softmax(_silu(h@g('head.0.weight').T+g('head.0.bias'))@g('head.3.weight').T+g('head.3.bias'))/n;W=W+a/n
        return P/P.sum(1,keepdims=True),W
    def explain(self,blocks,k):
        """Exact Shapley values of the seven input groups, compared with an average development participant.
        Score: log-probability of the predicted group minus the mean of the three. The values add up to the score difference."""
        miss=[CLINICAL[c] for c in self.w['prep/2/missing']];cols=list(CLINICAL)+miss;n=len(GROUPS);on=np.array(list(itertools.product([0,1],repeat=n)),float)
        masks=[np.ones((len(on),len(b))) for b in blocks]
        for g,(_,i,names) in enumerate(GROUPS):
            pick=slice(None) if names is None else [c for c,v in enumerate(cols) if v in names];masks[i][:,pick]=on[:,[g]]
        q=np.log(np.clip(self.fuse([b*m for b,m in zip(blocks,masks)])[0],1e-12,1));v=q[:,k]-q.mean(1);place=2**np.arange(n)[::-1];out=[]
        for g in range(n):
            without=np.where(on[:,g]==0)[0];size=on[without].sum(1).astype(int);weight=np.array([math.factorial(s)*math.factorial(n-s-1)/math.factorial(n) for s in size])
            out.append(float((weight*(v[without+place[g]]-v[without])).sum()))
        if abs(sum(out)-(v[-1]-v[0]))>1e-6:raise ValueError('Explanation does not add up.')
        return [{'name':g[0],'value':round(s,4)} for g,s in zip(GROUPS,out)]
    def predict(self,mri,pet,measured,clinical):
        """Returns the answer, its explanation and the two Grad-CAM maps. Missing education and APOE4 are handled as in training."""
        c=np.array([np.nan if clinical.get(k) is None else float(clinical[k]) for k in CLINICAL]);r=features(measured['volumes_mm3'],measured['regional_ratio'],self.meta['label_ids'])
        pm,km,cm=self.scan('mri',mri);pp,kp,cp=self.scan('pet',pet);blocks=[self._block(0,r[:18],c[:2],pm),self._block(1,r[18:36],c[:2],pp),self._prepare(2,c)]
        p,w=self.fuse([b[None] for b in blocks]);p,w=p[0],w[0]
        if not np.isfinite(p).all() or abs(p.sum()-1)>1e-6:raise ValueError('Hybrid prediction is invalid.')
        names=self.meta['classes'];k=int(p.argmax());d=lambda v:dict(zip(names,map(float,v)))
        answer={'model':self.meta['name'],'model_sha256':self.sha,'inputs':self.meta['inputs'],'probabilities':d(p),'predicted_class':names[k],'tested_on':self.meta['tested_on'],
                'modality_weights':dict(zip(('MRI','PET','Clinical data'),map(float,w))),'scan_networks':{'mri':{'predicted_class':names[km],'probabilities':d(pm)},'pet':{'predicted_class':names[kp],'probabilities':d(pp)}}}
        return answer,{'towards':names[k],'totals':self.explain(blocks,k)},{'mri':cm,'pet':cp}

def draw_gradcam(mri,pet,maps,path,through_peak=False):
    """Three slices per scan, coloured inside the brain only and scaled to the strongest point inside it.
    Returns the share of each map's total that lay inside the brain, so the page can say how much was left out.
    A map with under 1% inside gets no colour: rescaling it would show almost nothing as strong evidence.
    through_peak: cut the slices through the strongest point instead of the middle of the brain."""
    from scipy.ndimage import binary_fill_holes
    from matplotlib import colormaps
    from matplotlib.backends.backend_agg import FigureCanvasAgg
    from matplotlib.figure import Figure
    fig=Figure(figsize=(9.6,6.9),facecolor='black');FigureCanvasAgg(fig)
    brain=binary_fill_holes(np.asarray(mri).reshape(128,128,128)!=0);inside_share={};box=np.argwhere(brain);lo=np.maximum(box.min(0)-8,0);hi=np.minimum(box.max(0)+9,128);mid=((box.min(0)+box.max(0))/2).astype(int)
    for r,(name,scan) in enumerate((('mri',mri),('pet',pet))):
        whole=maps[name];heat=np.where(brain,whole,0);inside_share[name]=float(heat.sum()/max(float(whole.sum()),1e-8));heat=heat/max(float(heat.max()),1e-8) if inside_share[name]>=.01 else heat*0;at=np.unravel_index(int(heat.argmax()),heat.shape) if through_peak and heat.any() else mid
        a=np.asarray(scan,float).reshape(128,128,128);inside=a[brain];low,high=np.percentile(inside,[1,99]) if name=='mri' else (0,np.percentile(inside,99));grey=np.where(brain,np.clip((a-low)/max(high-low,1e-6),0,1),0)
        for j,(title,axis) in enumerate((('Coronal',1),('Axial',0),('Sagittal',2))):
            cut=[slice(p,q) for p,q in zip(lo,hi)];cut[axis]=at[axis];cut=tuple(cut);h=heat[cut];rgba=colormaps['turbo'](h);rgba[...,3]=np.where(h>.2,.5,0)
            g,o=grey[cut],rgba
            if axis!=2:g,o=g[:,::-1],o[:,::-1]   # the person's left is on the left, as in the regional maps
            ax=fig.add_subplot(2,3,3*r+j+1);ax.imshow(g,cmap='gray',origin='upper' if axis==0 else 'lower',vmin=0,vmax=1);ax.imshow(o,origin='upper' if axis==0 else 'lower');ax.axis('off');ax.set_title(f'{name.upper()} · {title}',color='white',fontsize=11)
            for x,t in ((.03,'L'),(.97,'R')) if axis!=2 else ():ax.text(x,.03,t,transform=ax.transAxes,color='white',fontsize=10,ha='left' if x<.5 else 'right',bbox={'facecolor':'black','edgecolor':'none','pad':1.5})
    fig.subplots_adjust(left=.01,right=.99,bottom=.01,top=.95,wspace=.03,hspace=.1);fig.savefig(path,dpi=120,facecolor='black');return inside_share
