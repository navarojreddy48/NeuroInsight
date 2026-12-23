"""Draws the regional explanation on the person's own MRI. Region colours only; nothing here affects a prediction."""
from pathlib import Path
import numpy as np
from .regional import MRI_LIMIT,PET_LIMIT,REGION_LABELS

FLUID_AND_REFERENCE=(4,43,5,44,14,15,8,47)
def _ras(path):
    """Array with x to the right, y to the front, z up, and its voxel sizes."""
    import SimpleITK as sitk
    image=sitk.DICOMOrient(sitk.ReadImage(str(path)),'LPS')
    return np.transpose(sitk.GetArrayFromImage(image),(2,1,0))[::-1,::-1],image.GetSpacing()
def planes(labels):
    """Slices through the hippocampus; sagittal through the left one."""
    both=np.argwhere(np.isin(labels,(17,53)));left=np.argwhere(labels==17)
    if not len(both) or not len(left):raise ValueError('Hippocampus is missing from the segmentation.')
    c=both.mean(0).astype(int);return [('Coronal',1,c[1]),('Axial',2,c[2]),('Sagittal',0,int(left[:,0].mean()))]
def render(mri_path,labels_path,explanation,out):
    from matplotlib import colormaps
    from matplotlib.backends.backend_agg import FigureCanvasAgg
    from matplotlib.figure import Figure
    volume,spacing=_ras(mri_path);labels,_=_ras(labels_path);labels=labels.astype(int)
    if volume.shape!=labels.shape:raise ValueError('MRI and segmentation do not match.')
    brain=np.argwhere(labels>0);low=np.maximum(brain.min(0)-6,0);high=brain.max(0)+7;top=np.percentile(volume[labels>0],99.7)
    for name,key,cmap,limit in [('REGION_MAP_MRI.png','mri','RdBu_r',MRI_LIMIT),('REGION_MAP_PET.png','pet','PuOr_r',PET_LIMIT)]:
        values=np.zeros(labels.shape,np.float32)
        for row in explanation['cn_vs_ad'][key]:values[np.isin(labels,REGION_LABELS[row['region']])]=row['value']
        if key=='pet':values[np.isin(labels,FLUID_AND_REFERENCE)]=0
        fig=Figure(figsize=(11,3.9),facecolor='black');FigureCanvasAgg(fig)
        for j,(title,axis,i) in enumerate(planes(labels)):
            cut=[slice(a,b) for a,b in zip(low,high)];cut[axis]=i;cut=tuple(cut);d=[k for k in range(3) if k!=axis];aspect=spacing[d[1]]/spacing[d[0]]
            share=np.clip(values[cut].T/limit,-1,1);rgba=colormaps[cmap]((share+1)/2);rgba[...,3]=np.where(np.abs(share)>.08,.35+.4*np.abs(share),0)
            ax=fig.add_subplot(1,3,j+1);ax.imshow(volume[cut].T,cmap='gray',origin='lower',aspect=aspect,vmax=top);ax.imshow(rgba,origin='lower',aspect=aspect,interpolation='nearest');ax.axis('off');ax.set_title(title,color='white',fontsize=12)
            for x,s in ((.03,'L'),(.97,'R')) if axis!=0 else ():ax.text(x,.04,s,transform=ax.transAxes,color='white',fontsize=10,ha='left' if x<.5 else 'right',bbox={'facecolor':'black','edgecolor':'none','pad':1.5})
        fig.subplots_adjust(left=.01,right=.99,bottom=.02,top=.9,wspace=.04);fig.savefig(Path(out)/name,dpi=130,facecolor='black')
