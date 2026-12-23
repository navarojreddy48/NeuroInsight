"""Raw static AV45 workflow, using the project's original registration/preparation functions."""
import hashlib,importlib.util,json,os,re,subprocess,zipfile
from pathlib import Path
import numpy as np
from .preprocessing import digest

class RawHold(ValueError):pass

class RawTools:
    def __init__(self,path):
        self.path=Path(path)
    def profile(self):
        p=json.loads(self.path.read_text())
        for name in ['synthstrip','synthseg']:
            entry=p[name]
            if not isinstance(entry['argv'],list) or not entry['argv'] or not entry['files_sha256']:raise ValueError('Incomplete raw tool profile.')
            for filename,sha in entry['files_sha256'].items():
                if digest(Path(filename))!=sha:raise ValueError('Raw tool integrity mismatch.')
            # Every referenced script/model must be explicitly pinned; commands are operator config only.
            for token in entry['argv']:
                if token.endswith(('.py','.pt','.h5')) and token not in entry['files_sha256']:raise ValueError('Unpinned raw tool script/model.')
        converter=p['dcm2niix']
        if digest(converter['executable'])!=converter['sha256']:raise ValueError('DICOM converter is missing or changed.')
        return p
    def ready(self):
        try:self.profile();return True
        except (OSError,ValueError,KeyError,TypeError):return False
    def run(self,name,values):
        import logging
        entry=self.profile()[name]
        args=[v.format(**{k:str(x) for k,x in values.items()}) for v in entry['argv']]
        # Never pass user commands or shell syntax to a shell. Do not save tool stdout containing PHI.
        child_env = os.environ.copy()
        if name == 'synthseg' and os.name == 'nt':
            # Keep the legacy CPU tool's efficient kernels separate from model parity settings.
            child_env['TF_ENABLE_ONEDNN_OPTS'] = '1'
            child_env['TF_NUM_INTRAOP_THREADS'] = '1'
            child_env['TF_NUM_INTEROP_THREADS'] = '1'
            child_env['OMP_NUM_THREADS'] = '1'
            child_env['PYTHONUNBUFFERED'] = '1'
        try:
            proc = subprocess.run(args, capture_output=True, text=True, timeout=3600, shell=False, env=child_env)
            if proc.returncode != 0:
                if name == 'synthseg' and '--fast' not in args:
                    logging.getLogger('neuroinsight').warning(
                        'Tool %s standard run exited %s. Retrying with --fast single-pass mode for constrained host memory...',
                        name, proc.returncode
                    )
                    fast_args = list(args) + ['--fast']
                    proc_fast = subprocess.run(fast_args, capture_output=True, text=True, timeout=3600, shell=False, env=child_env)
                    if proc_fast.returncode == 0:
                        logging.getLogger('neuroinsight').info('SynthSeg fallback (--fast) completed successfully.')
                        return 'fast'
                    logging.getLogger('neuroinsight').error(
                        'Tool %s fallback failed (exit %s):\nSTDOUT: %s\nSTDERR: %s',
                        name, proc_fast.returncode, (proc_fast.stdout or '')[-3000:], (proc_fast.stderr or '')[-3000:]
                    )
                else:
                    logging.getLogger('neuroinsight').error(
                        'Tool %s failed (exit %s):\nSTDOUT: %s\nSTDERR: %s',
                        name, proc.returncode, (proc.stdout or '')[-3000:], (proc.stderr or '')[-3000:]
                    )
                raise RawHold(name+' failed or timed out; no prediction was produced.')
        except (subprocess.SubprocessError,OSError) as err:
            if isinstance(err, RawHold):
                raise
            logging.getLogger('neuroinsight').error('Tool %s subprocess exception: %s', name, err)
            raise RawHold(name+' failed or timed out; no prediction was produced.') from None

class RawPipeline:
    def __init__(self,base,locks,tools):self.base=Path(base);self.locks=locks;self.tools=tools
    def module(self,key):
        pin=self.locks['sources'][key];path=self.base/pin['path']
        if digest(path)!=pin['sha256']:raise RawHold('An original processing source changed; review the deployment.')
        spec=importlib.util.spec_from_file_location('neuroinsight_raw_'+key,path);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m
    @staticmethod
    def image(path):
        import SimpleITK as sitk
        if str(path).endswith('.gz'):
            # The image reader fills a cut-off file with zeros, so check the whole file first.
            import gzip,zlib
            try:
                with gzip.open(path,'rb') as f:
                    while f.read(1<<20):pass
            except (OSError,EOFError,zlib.error):raise RawHold('The MRI or PET file is incomplete or damaged. Export or download it again and retry.') from None
        reader=sitk.ImageFileReader();reader.SetFileName(str(path))
        try:reader.ReadImageInformation()
        except RuntimeError:raise RawHold('The MRI or PET file could not be read. It may be damaged or not a real NIfTI file.') from None
        if reader.GetDimension()!=3:raise RawHold('Only 3D static/averaged volumes are supported. Dynamic PET is not silently averaged.')
        if np.prod(reader.GetSize())>256**3:raise RawHold('The MRI or PET image is larger than this tool accepts.')
        try:image=reader.Execute()
        except RuntimeError:raise RawHold('The MRI or PET file is incomplete or damaged. Export it again and retry.') from None
        a=sitk.GetArrayViewFromImage(image)
        if not np.isfinite(a).all() or np.std(a,dtype=np.float64)<1e-8:raise RawHold('The MRI or PET file has no usable image in it.')
        return image
    def dicom(self,archive,destination,kind):
        import pydicom
        destination.mkdir();seen=set();identity=set();total=0;count=0
        with zipfile.ZipFile(archive) as z:
            if len(z.infolist())>5000:raise RawHold('DICOM archive has too many entries.')
            for info in z.infolist():
                if info.is_dir():continue
                if info.flag_bits&1 or (info.external_attr>>16)&0o170000==0o120000:raise RawHold('Encrypted or linked ZIP entries are not accepted.')
                total+=info.file_size
                if total>200*1024**2 or info.file_size>70*1024**2:raise RawHold('Expanded DICOM archive exceeds the limit.')
                if info.filename.lower().endswith(('.json','.txt','.csv','.xml')):continue
                # Generated filenames: original archive paths never become filesystem paths.
                data=z.read(info);target=destination/f'{count:05d}.dcm';target.write_bytes(data)
                try:ds=pydicom.dcmread(target,stop_before_pixels=True,force=False)
                except Exception:raise RawHold('ZIP must contain one DICOM image series, not arbitrary files.') from None
                if str(getattr(ds,'Modality',''))!=('MR' if kind=='mri' else 'PT'):raise RawHold('DICOM modality does not match the upload slot.')
                seen.add(str(getattr(ds,'SeriesInstanceUID','')))
                patient=str(getattr(ds,'PatientID',''))
                if patient:identity.add(hashlib.sha256(patient.encode()).hexdigest())
                if kind=='pet':
                    seq=getattr(ds,'RadiopharmaceuticalInformationSequence',[])
                    tracer=' '.join(str(getattr(item,'Radiopharmaceutical','')) for item in seq).upper()
                    if tracer and not any(t in tracer for t in ['AV45','AV-45','FLORBETAPIR']):raise RawHold('PET radiopharmaceutical is not the supported AV45 tracer.')
                    corrected=' '.join(str(v) for v in getattr(ds,'CorrectedImage',[])).upper()
                    method=str(getattr(ds,'AttenuationCorrectionMethod','')).strip().upper()
                    if 'ATTN' not in corrected and method in ['', 'NONE', 'NO']:raise RawHold('Attenuation-corrected PET metadata is required.')
                count+=1
        if len(seen)!=1 or '' in seen or count==0 or len(identity)>1:raise RawHold('Upload exactly one complete DICOM series per modality.')
        profile=self.tools.profile();exe=Path(profile['dcm2niix']['executable'])
        if digest(exe)!=profile['dcm2niix']['sha256']:raise RawHold('DICOM converter is missing or changed.')
        out=destination.parent/(kind+'_converted');out.mkdir()
        try:subprocess.run([str(exe),'-b','n','-z','y','-f','volume','-o',str(out),str(destination)],check=True,timeout=600,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
        except (OSError,subprocess.SubprocessError):raise RawHold('DICOM conversion failed.') from None
        volumes=list(out.glob('*.nii*'))
        if len(volumes)!=1:raise RawHold('DICOM conversion did not yield one unambiguous volume.')
        return volumes[0],next(iter(identity),None)
    def prepare(self,folder,stage):
        import SimpleITK as sitk
        sitk.ProcessObject.SetGlobalDefaultNumberOfThreads(2)
        record=json.loads((folder/'metadata.json').read_text());meta=record['raw_metadata'];case=record['case_id']
        if meta['tracer']!='AV45' or meta['nominal_fwhm_mm'] not in [6,8]:raise RawHold('Verified AV45 tracer and effective 6/8 mm source resolution are required.')
        stage('Loading raw MRI / PET and checking volume metadata')
        paths={};identities={}
        for key in ['mri','pet']:
            source=next(folder.glob(key+'.*'))
            if source.suffix=='.zip':paths[key],identities[key]=self.dicom(source,folder/(key+'_dicom'),key)
            else:paths[key]=source;identities[key]=None
        if all(identities.values()) and identities['mri']!=identities['pet']:raise RawHold('MRI and PET DICOM subject identifiers do not match.')
        mri,pet=[self.image(paths[k]) for k in ['mri','pet']]
        native=folder/'native';native.mkdir();mri_path=native/'mri.nii.gz';pet_path=native/'pet.nii.gz'
        sitk.WriteImage(mri,str(mri_path));sitk.WriteImage(pet,str(pet_path))
        stage('Skull stripping MRI with the configured original SynthStrip tool')
        maskpath=native/'mask.nii.gz';brain=native/'brain.nii.gz'
        self.tools.run('synthstrip',{'input':mri_path,'brain':brain,'mask':maskpath})
        mask=sitk.ReadImage(str(maskpath),sitk.sitkUInt8)
        reg=self.module('registration')
        if not reg.geometry_equal(mri,mask):raise RawHold('Brain mask and MRI geometry do not match.')
        bm=sitk.GetArrayFromImage(mask)>0
        if bm.sum()<1000:raise RawHold('No brain was found on the MRI. Check that it is a T1-weighted head scan.')
        stage('Generating cerebellar segmentation / reference ROI')
        crop_path = native / 'segmentation_crop.nii.gz'
        crop = self.module('crop').prepare_crop(mri_path, maskpath, crop_path, native / 'segmentation_crop.json')
        segpath = native / 'segmentation.nii.gz'
        segmentation_mode=self.tools.run('synthseg', {'input': crop_path, 'segmentation': segpath}) or 'standard'
        seg=sitk.ReadImage(str(segpath),sitk.sitkUInt16)
        seg=sitk.Resample(seg,mri,sitk.Transform(3,sitk.sitkIdentity),sitk.sitkNearestNeighbor,0,sitk.sitkUInt16)
        sitk.WriteImage(seg,str(native/'labels_in_MRI.nii.gz'))
        labels=sitk.GetArrayFromImage(seg);roi_array=self.module('roi').make_roi(labels)
        if min((labels==8).sum(),(labels==47).sum())<500 or float(bm[roi_array].mean())<.99:raise RawHold('The cerebellum could not be marked reliably on this MRI.')
        roi=sitk.GetImageFromArray(roi_array.astype(np.uint8));roi.CopyInformation(mri);roipath=native/'roi.nii.gz';sitk.WriteImage(roi,str(roipath))
        stage('Registering PET to MRI using the original two-start rigid method')
        # Invoke the original controlled registration engine with a generated one-case layout.
        masks=folder/'masks'/case;masks.mkdir(parents=True);import shutil
        shutil.copyfile(maskpath,masks/'MRI_brain_mask.nii.gz');regout=folder/'registration';regout.mkdir()
        row={'subject_id':case,'mri_image_id':'MRI','pet_image_id':'PET','mri_relative_path':str(mri_path.relative_to(folder)),'pet_relative_path':str(pet_path.relative_to(folder)),'pet_sha256':digest(pet_path),'mri_sha256':digest(mri_path),'orientation_status':'NIFTI_PHYSICAL_GEOMETRY_PRESENT','recovery_provenance':'Uploaded static 3D source; no inferred frame averaging'}
        summary=reg.process_subject(row,folder,folder/'masks',regout,lambda _:None)
        if summary['review_flags']:raise RawHold('The PET could not be lined up with the MRI reliably, so nothing was predicted. Check that both scans are from the same person.')
        support=sitk.GetImageFromArray(np.ones(sitk.GetArrayViewFromImage(pet).shape,np.uint8));support.CopyInformation(pet)
        transform=regout/case/'selected_fixed_to_PET.tfm';tx=sitk.ReadTransform(str(transform))
        covered=sitk.Resample(support,mri,tx,sitk.sitkNearestNeighbor,0,sitk.sitkUInt8)
        if not (sitk.GetArrayFromImage(covered)[roi_array]>0).all():raise RawHold('The PET does not cover the whole lower part of the brain (cerebellum), which is needed as the reference. This scan cannot be used.')
        stage('Applying original nominal 8 mm smoothing and reference normalization')
        archive=native/'mri.zip'
        with zipfile.ZipFile(archive,'w') as z:z.write(mri_path,'MRI.nii.gz')
        local_paths={'PET':str(regout/case/'PET_in_MRI.nii.gz'),'source':str(pet_path),'mask':str(maskpath),'ROI':str(roipath),'transform':str(transform),'MRI_archive':str(archive)}
        prep_row={'subject_id':case,'class':'unknown','split':'new_inference','local_paths':local_paths,'input_sha256':{k:digest(v) for k,v in local_paths.items()},'MRI_sha256':digest(mri_path),'MRI_archive_member':'MRI.nii.gz','nominal_input_fwhm_mm':meta['nominal_fwhm_mm']}
        out=folder/'prepared';out.mkdir();self.module('preparation').run(prep_row,None,out,self.module('render').render)
        prepared=out/case
        images=[sitk.ReadImage(str(prepared/n)) for n in ['MRI_original.nii.gz','PET_nominal8mm_reference_ratio.nii.gz','MRI_brain_mask.nii.gz','cerebellar_gray_ROI.nii.gz']]
        stage('Measuring brain regions for the regional models')
        regional={'segmentation_mode':segmentation_mode}
        try:
            from . import regional as rg
            ids=json.loads(rg.MODEL_FILE.read_text())['label_ids'];ratio=sitk.GetArrayFromImage(images[1])
            volumes,ratios=rg.measure(labels,ratio,float(np.prod(mri.GetSpacing())),ids)
            regional|={'label_ids':ids,'volumes_mm3':volumes,'regional_ratio':ratios}
        except (ValueError,OSError,KeyError) as err:regional['error']=str(err) if isinstance(err,ValueError) else 'Regional measurement failed.'
        stage('Generating MRI / PET .npy with the original 128³ tensor policy')
        m,p,derived,metrics=self.module('tensor').make_tensors(*images,self.locks['policy'])
        analysis=sitk.GetArrayFromImage(derived['analysis_mask_grid2mm.nii.gz'])>0
        for name,array in [('mri.npy',m),('pet.npy',p),('analysis_mask.npy',analysis.astype(np.uint8))]:np.save(folder/name,array,allow_pickle=False)
        return m[None],p[None],{'mode':'raw','regional_measurements':regional,'automatic_checks_passed':True,'actual_visual_review_completed':False,'registration':{k:summary[k] for k in ['brain_inside_PET_FOV_fraction','independent_start_max_difference_mm','review_flags']},'metrics':metrics,'segmentation_crop':{k:crop[k] for k in ['margin_mm','original_size','crop_index','crop_size','mask_voxels_retained','mask_voxels_discarded']},'input_metadata':meta,'source_pins':self.locks['sources']}
