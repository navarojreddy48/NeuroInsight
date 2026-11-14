"""3D ResNet-50 -> CBAM -> regular/shifted window attention, two branches."""
import itertools
import torch
from torch import nn
from torch.utils.checkpoint import checkpoint

def norm(c):
    return nn.GroupNorm(min(32, c), c)

class Bottleneck(nn.Module):
    def __init__(self, cin, width, stride=1):
        super().__init__()
        cout=4*width
        self.body=nn.Sequential(nn.Conv3d(cin,width,1,bias=False),norm(width),nn.ReLU(),
            nn.Conv3d(width,width,3,stride,padding=1,bias=False),norm(width),nn.ReLU(),
            nn.Conv3d(width,cout,1,bias=False),norm(cout))
        self.skip=nn.Identity() if cin==cout and stride==1 else nn.Sequential(nn.Conv3d(cin,cout,1,stride,bias=False),norm(cout))
    def forward(self,x):
        return torch.relu(self.body(x)+self.skip(x))

class ResNet50(nn.Module):
    def __init__(self, activation_checkpointing=True):
        super().__init__()
        self.activation_checkpointing=activation_checkpointing
        self.stem=nn.Sequential(nn.Conv3d(1,64,7,2,3,bias=False),norm(64),nn.ReLU(),nn.MaxPool3d(3,2,1))
        stages=[];cin=64
        for stage,(width,count) in enumerate(zip([64,128,256,512],[3,4,6,3])):
            blocks=[]
            for j in range(count):
                blocks.append(Bottleneck(cin,width,2 if stage>0 and j==0 else 1));cin=4*width
            stages.append(nn.Sequential(*blocks))
        self.stages=nn.ModuleList(stages)
    def forward(self,x):
        x=self.stem(x)
        for stage in self.stages:
            x=checkpoint(stage,x,use_reentrant=False) if self.training and self.activation_checkpointing else stage(x)
        return x

class CBAM(nn.Module):
    def __init__(self,c):
        super().__init__()
        self.mlp=nn.Sequential(nn.Conv3d(c,max(c//16,1),1,bias=False),nn.ReLU(),nn.Conv3d(max(c//16,1),c,1,bias=False))
        self.spatial=nn.Conv3d(2,1,7,padding=3,bias=False)
    def forward(self,x):
        x=x*torch.sigmoid(self.mlp(x.mean((2,3,4),keepdim=True))+self.mlp(x.amax((2,3,4),keepdim=True)))
        return x*torch.sigmoid(self.spatial(torch.cat([x.mean(1,keepdim=True),x.amax(1,keepdim=True)],1)))

def partition(x,w):
    b,d,h,k,c=x.shape
    return x.view(b,d//w,w,h//w,w,k//w,w,c).permute(0,1,3,5,2,4,6,7).reshape(-1,w**3,c)

def reverse(windows,w,b,d,h,k):
    return windows.view(b,d//w,h//w,k//w,w,w,w,-1).permute(0,1,4,2,5,3,6,7).reshape(b,d,h,k,-1)

class WindowAttention3D(nn.Module):
    def __init__(self,dim=192,heads=6,window=2,shift=0):
        super().__init__()
        assert dim%heads==0 and 0<=shift<window
        self.dim,self.heads,self.window,self.shift=dim,heads,window,shift
        self.qkv=nn.Linear(dim,3*dim);self.proj=nn.Linear(dim,dim)
        self.relative_bias=nn.Parameter(torch.zeros((2*window-1)**3,heads))
        coords=torch.stack(torch.meshgrid(*[torch.arange(window)]*3,indexing='ij')).flatten(1)
        rel=(coords[:,:,None]-coords[:,None,:]).permute(1,2,0)+window-1
        ri=rel[:,:,0]*(2*window-1)**2+rel[:,:,1]*(2*window-1)+rel[:,:,2]
        self.register_buffer('relative_index',ri.long(),persistent=False)
        nn.init.trunc_normal_(self.relative_bias,std=.02)
    def attention_mask(self,d,h,k,device):
        w,s=self.window,self.shift
        if not s:return None
        labels=torch.zeros((1,d,h,k,1),device=device)
        regions=(slice(0,-w),slice(-w,-s),slice(-s,None))
        for i,(a,b,c) in enumerate(itertools.product(regions,repeat=3)):
            labels[:,a,b,c,:]=i
        v=partition(labels,w).squeeze(-1)
        return (v[:,None,:]!=v[:,:,None]).float()*-100.0
    def forward(self,x):
        b,d,h,k,c=x.shape;w=self.window;s=self.shift
        assert min(d,h,k)>=w and d%w==h%w==k%w==0
        z=torch.roll(x,(-s,-s,-s),(1,2,3)) if s else x
        z=partition(z.contiguous(),w);nw,n,_=z.shape
        q,k1,v=self.qkv(z).reshape(nw,n,3,self.heads,c//self.heads).permute(2,0,3,1,4).unbind(0)
        a=(q*(c//self.heads)**-.5)@k1.transpose(-1,-2)
        bias=self.relative_bias[self.relative_index.flatten()].view(n,n,self.heads).permute(2,0,1)
        a=a+bias[None]
        mask=self.attention_mask(d,h,k,x.device)
        if mask is not None:
            count=mask.shape[0];a=(a.view(b,count,self.heads,n,n)+mask[None,:,None]).view(nw,self.heads,n,n)
        z=self.proj((a.softmax(-1)@v).transpose(1,2).reshape(nw,n,c))
        z=reverse(z,w,b,d,h,k)
        return torch.roll(z,(s,s,s),(1,2,3)) if s else z

class SwinBlock3D(nn.Module):
    def __init__(self,dim=192,shift=0):
        super().__init__()
        self.n1=nn.LayerNorm(dim);self.attn=WindowAttention3D(dim,6,2,shift)
        self.n2=nn.LayerNorm(dim);self.mlp=nn.Sequential(nn.Linear(dim,dim*4),nn.GELU(),nn.Linear(dim*4,dim))
    def forward(self,x):
        x=x+self.attn(self.n1(x))
        return x+self.mlp(self.n2(x))

class ImagingBranch(nn.Module):
    def __init__(self):
        super().__init__()
        self.resnet=ResNet50();self.cbam=CBAM(2048);self.project=nn.Conv3d(2048,192,1)
        self.swin=nn.Sequential(SwinBlock3D(192,0),SwinBlock3D(192,1))
        self.out_norm=nn.LayerNorm(192)
    def forward(self,x):
        x=self.project(self.cbam(self.resnet(x))).permute(0,2,3,4,1).contiguous()
        return self.out_norm(self.swin(x)).mean((1,2,3))

class NeuroInsight(nn.Module):
    def __init__(self,clinical_dim,imaging_only=False):
        super().__init__()
        self.imaging_only=imaging_only
        self.mri=ImagingBranch();self.pet=ImagingBranch()
        self.clinical=None if imaging_only else nn.Sequential(nn.Linear(clinical_dim,64),nn.LayerNorm(64),nn.ReLU(),nn.Dropout(.2),nn.Linear(64,64),nn.ReLU())
        self.fusion=nn.Sequential(nn.Linear(384 if imaging_only else 448,256),nn.LayerNorm(256),nn.ReLU(),nn.Dropout(.3),nn.Linear(256,128),nn.ReLU(),nn.Dropout(.2),nn.Linear(128,3))
    def forward(self,mri,pet,clinical):
        features=[self.mri(mri),self.pet(pet)]
        if self.clinical is not None:features.append(self.clinical(clinical))
        return self.fusion(torch.cat(features,1))
