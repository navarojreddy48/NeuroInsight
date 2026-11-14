import torch
from model import WindowAttention3D,SwinBlock3D,ResNet50,partition,reverse,NeuroInsight
from data import ClinicalEncoder

torch.set_num_threads(2)
torch.manual_seed(42)
x=torch.randn(2,4,4,4,12)
assert torch.equal(reverse(partition(x,2),2,2,4,4,4),x)
attention=WindowAttention3D(12,6,2,1)
mask=attention.attention_mask(4,4,4,'cpu')
assert mask.shape==(8,8,8) and (mask==-100).any() and (mask==0).any()
assert torch.equal(mask,mask.transpose(-1,-2)) and (mask.diagonal(dim1=-2,dim2=-1)==0).all()
z=x.clone().requires_grad_();y=attention(z);assert y.shape==x.shape
y.square().mean().backward();assert torch.isfinite(z.grad).all()
assert attention.relative_bias.grad.abs().sum()>0
# No cyclic wrap communication in the shifted attention pass: opposite corners
# must not directly influence each other despite the roll operation.
a=torch.zeros(1,4,4,4,12);b=a.clone();b[:,3,3,3]=100
with torch.no_grad():
    ya=attention(a);yb=attention(b)
assert torch.allclose(ya[:,0,0,0],yb[:,0,0,0],atol=1e-6)
r=ResNet50(False)
assert [len(s) for s in r.stages]==[3,4,6,3]
del r
train=[{'subject_id':'train1','split':'train','clinical':{'age':'60','mmse':'25','adas_cog13':'10','cdr_global':'.5','sex':'1','apoe4':'0'}},
 {'subject_id':'train2','split':'train','clinical':{'age':'80','mmse':'27','adas_cog13':'20','cdr_global':'1','sex':'2','apoe4':'1'}}]
enc=ClinicalEncoder().fit(train);before=str(enc.state)
v={'clinical':{'age':None,'mmse':'1000','adas_cog13':None,'cdr_global':None,'sex':'unknown','apoe4':'2'}}
assert enc.transform(v).shape==(14,) and str(enc.state)==before
try:ClinicalEncoder().fit([dict(train[0],split='validation')]);raise AssertionError('Leakage guard failed')
except AssertionError as e:assert str(e)=='Fit on training only'
# Actual two-branch ResNet50+CBAM+shifted-window+clinical forward at reduced
# 64-cubed size. Production 128-cubed forward/backward is the Colab GPU smoke.
model=NeuroInsight(14).eval()
with torch.no_grad():
    out=model(torch.randn(1,1,64,64,64),torch.randn(1,1,64,64,64),torch.zeros(1,14))
assert out.shape==(1,3) and torch.isfinite(out).all()
print('PASS: partition inversion, shifted mask, no cyclic wrap, relative bias gradient, ResNet depths, train-only clinical fit, actual two-branch CPU forward.')
