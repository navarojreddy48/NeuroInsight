"""Call the original training tensor function, preserving its geometry and intensity rules."""
import hashlib
import importlib.util
import json
from pathlib import Path
import numpy as np
from validation import volume

def digest(path):
    h=hashlib.sha256()
    with Path(path).open('rb') as f:
        for b in iter(lambda:f.read(1048576),b''):h.update(b)
    return h.hexdigest()

class PreparationEngine:
    def __init__(self,base:Path,locks:dict):
        self.base=base;self.locks=locks;self.original=None
        self.pipeline_id=locks['pipeline_id']
    def original_function(self):
        if self.original:return self.original
        source=self.base/self.locks['tensor_source_relative']
        if digest(source)!=self.locks['tensor_source_sha256']:raise ValueError('Original tensor-preparation software changed; review before proceeding.')
        spec=importlib.util.spec_from_file_location('neuroinsight_frozen_tensor_source',source)
        module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module)
        self.original=module.make_tensors
        return self.original
    def prepare(self,folder:Path,mode:str,stage):
        if mode=='raw':return self.raw_pipeline.prepare(folder,stage)
        if mode=='prepared':
            stage('Validating full 3D tensors')
            return volume((folder/'mri.npy').read_bytes()),volume((folder/'pet.npy').read_bytes()),{'mode':'prepared','spatial_review':'Reviewer attestation; NumPy files do not contain affine metadata.'}
        stage('Checking NIfTI geometry and preparation assets')
        import SimpleITK as sitk
        sitk.ProcessObject.SetGlobalDefaultNumberOfThreads(2)
        images=[]
        for key in ['mri','pet','mask','roi']:
            path=next(p for p in folder.glob(key+'.nii*') if p.is_file())
            reader=sitk.ImageFileReader();reader.SetFileName(str(path));reader.ReadImageInformation()
            if reader.GetDimension()!=3 or np.prod(reader.GetSize())>256**3:raise ValueError('Reviewed NIfTI must be 3D with at most 256³ voxels.')
            images.append(reader.Execute())
        stage('Running original MRI / PET tensor preparation')
        mri,pet,derived,metrics=self.original_function()(*images,self.locks['policy'])
        np.save(folder/'analysis_mask.npy',(sitk.GetArrayFromImage(derived['analysis_mask_grid2mm.nii.gz'])>0).astype(np.uint8),allow_pickle=False)
        return mri[None],pet[None],{'mode':'reviewed_nifti','metrics':metrics,'original_function_sha256':self.locks['tensor_source_sha256']}
