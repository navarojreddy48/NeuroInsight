import asyncio
import hashlib
import hmac
import json
import os
import re
import shutil
import time
import tempfile
import uuid
from contextlib import asynccontextmanager
from pathlib import Path
from fastapi import FastAPI,File,Form,Header,HTTPException,Request,UploadFile,Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, FileResponse, Response
from pydantic import ValidationError
from sqlalchemy.orm import Session
from sqlalchemy import select, func
from .schemas import Clinical,Preparation,RawMetadata,UserRegisterRequest,UserLoginRequest,UserResponse,AuthResponse
from .raw_pipeline import RawPipeline,RawTools
from .regional import RegionalModels,EXPECTED_SHA,REQUIRED
from .explain import ExplainEngine
from .artifacts import Artifacts,ALLOWED
from .settings import Settings
from .database import get_db, check_db_connection, close_db_engine
from .models import ResearchSubject, Job, User
from .auth import LoginGuard, password_problem, registration_allowed, hash_password, verify_password, validate_email, create_session, verify_session, revoke_session
from .store import Store,Conflict,public
from .preprocessing import PreparationEngine,digest
from .jobs import Jobs

# This token was once written into the public website code, so it must never grant access again.
PUBLISHED_TOKEN_SHA256={'fd5b50dcae0d3389c372ea5156d07a7de3493ba64b725be403f0e2d93c45f687'}

# Participants used in the study. Fixed facts, not database counts.
STUDY={
    'development':{'total':541,'training':379,'validation':82,'held_out':80,'cn':177,'mci':176,'ad':188},
    'new_participants':{'with_scans':123,'clinical_only':586},
}

def upright(volume,index,axis):
    """One slice of a ZYX, LPS volume, drawn with origin='lower': top of head or face up, patient's left on the left, face to the right in side view."""
    import numpy as np
    view=np.take(volume,index,axis=axis)[:,::-1]
    return view[::-1] if axis==0 else view

def create_app(settings=None,model_factory=None):
    cfg=settings or Settings.load()
    locks=json.loads((Path(__file__).parent/'contract.json').read_text())
    rawlocks=json.loads((Path(__file__).parent/'raw_contract.json').read_text())
    @asynccontextmanager
    async def lifespan(app):
        cfg.runtime.mkdir(parents=True,exist_ok=True)
        spool=cfg.runtime/'multipart';spool.mkdir(exist_ok=True)
        old_tempdir=tempfile.tempdir;tempfile.tempdir=str(spool)
        os.environ.setdefault('MPLCONFIGDIR',str(cfg.runtime/'matplotlib_cache'))
        uploads=cfg.runtime/'uploads';uploads.mkdir(exist_ok=True)
        uploads.resolve().relative_to(cfg.runtime.resolve())
        db_ready, db_msg = check_db_connection()
        if not db_ready:
            import logging
            logging.getLogger('neuroinsight').warning('PostgreSQL status: %s', db_msg)
        store=Store(getattr(cfg,'database_url',None));store.interrupted();store.expired(cfg.retention_hours)
        # Previous process uploads are never silently resumed under changed runtime state.
        for child in uploads.iterdir():
            if child.is_dir() and re.fullmatch('[a-f0-9]{32}',child.name):
                child.resolve().relative_to(uploads.resolve());shutil.rmtree(child)
        model=None;reason='Model initialization has not passed.'
        try:
            if model_factory:model=await asyncio.to_thread(model_factory)
            else:
                from model_adapter import FrozenModel
                model=await asyncio.to_thread(FrozenModel)
            reason='Frozen model and reference-case checks passed.'
        except Exception:
            reason='Model unavailable. Configure the frozen export, audited runtime and verified reference inputs; no prediction will be fabricated.'
        prep=PreparationEngine(cfg.base,locks)
        tools=RawTools(os.getenv('NEURO_RAW_TOOLS_PROFILE',str(cfg.runtime/'raw_tools.json')))
        prep.raw_pipeline=RawPipeline(cfg.base,rawlocks,tools)
        prep.explainer=ExplainEngine(cfg.base,rawlocks,model)
        try:regional_models=RegionalModels(expected=EXPECTED_SHA)
        except Exception:regional_models=None
        app.state.regional_models=regional_models
        try:
            from .hybrid import HybridNetwork
            hybrid=await asyncio.to_thread(HybridNetwork)
        except Exception:
            import logging
            logging.getLogger('neuroinsight').exception('Hybrid network could not be loaded');hybrid=None
        app.state.hybrid=hybrid
        app.state.raw_tools=tools
        app.state.artifacts=Artifacts(cfg.runtime,cfg.retention_hours);app.state.artifacts.purge(restart=True)
        prep.artifacts=app.state.artifacts
        app.state.store=store;app.state.model=model;app.state.reason=reason
        app.state.jobs=Jobs(store,prep,model,cfg.runtime,regional_models,hybrid)
        app.state.admission=asyncio.Lock()
        yield
        await asyncio.to_thread(app.state.jobs.close);store.close();close_db_engine();tempfile.tempdir=old_tempdir
    app=FastAPI(title='NeuroInsight Research Platform',version='2.0.0',lifespan=lifespan,docs_url=None,redoc_url=None,openapi_url=None)
    app.state.login_guard = LoginGuard()
    def current_ready():return app.state.hybrid is not None and app.state.regional_models is not None
    public_paths = {'/api/auth/login', '/api/auth/register'}
    @app.middleware('http')
    async def guards(request, call_next):
        if request.method != 'OPTIONS' and request.url.path.startswith(('/api', '/v1')):
            if request.url.path not in public_paths:
                supplied = request.headers.get('authorization', '')
                token = ''
                if supplied.startswith('Bearer '):
                    token = supplied[7:].strip()
                elif supplied:
                    token = supplied.strip()

                is_service_token = len(cfg.token) >= 32 and hashlib.sha256(cfg.token.encode()).hexdigest() not in PUBLISHED_TOKEN_SHA256 and hmac.compare_digest(token, cfg.token)

                if is_service_token:
                    request.state.owner = hashlib.sha256(cfg.token.encode()).hexdigest()
                    request.state.user = {
                        'id': 0,
                        'email': 'operator@neuroinsight.local',
                        'full_name': 'Local operator',
                        'role': 'lead_researcher',
                    }
                elif token.startswith('nis_'):
                    from .database import SessionLocal
                    with SessionLocal() as db:
                        user = verify_session(db, token)
                        if not user:
                            return JSONResponse({'detail': 'Invalid or expired session token.'}, 401, headers={'Cache-Control': 'no-store'})
                        request.state.owner = f"user_{user.id}"
                        request.state.user = {
                            'id': user.id,
                            'email': user.email,
                            'full_name': user.full_name,
                            'role': user.role,
                        }
                else:
                    return JSONResponse({'detail': 'Authorized research service token or user session required.'}, 401, headers={'Cache-Control': 'no-store'})

        response = await call_next(request)
        response.headers.update({'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer'})
        return response
    # Outer CORS middleware also covers auth/error responses for approved origins.
    app.add_middleware(CORSMiddleware,allow_origins=cfg.origins,allow_methods=['GET','POST','DELETE'],allow_headers=['Authorization','Content-Type','Idempotency-Key'])
    @app.post('/api/auth/register', response_model=AuthResponse, status_code=201)
    async def auth_register(payload: UserRegisterRequest, request: Request, db: Session = Depends(get_db)):
        if not registration_allowed(request.client.host if request.client else ''):
            raise HTTPException(403, 'New accounts can only be created on the computer running NeuroInsight.')
        email = payload.email.strip().lower()
        if not validate_email(email):
            raise HTTPException(422, 'Invalid email address format.')
        if len(payload.full_name.strip()) < 2:
            raise HTTPException(422, 'Full name must be at least 2 characters.')
        problem = password_problem(payload.password, email, payload.full_name)
        if problem:
            raise HTTPException(422, problem)

        existing = db.execute(select(User).where(User.email == email)).scalar_one_or_none()
        if existing:
            raise HTTPException(409, 'An account with this email address already exists.')

        pwd_hash = hash_password(payload.password)
        new_user = User(
            email=email,
            full_name=payload.full_name.strip(),
            password_hash=pwd_hash,
            role='researcher',
            is_active=True,
        )
        db.add(new_user)
        db.commit()
        db.refresh(new_user)

        session = create_session(db, new_user.id)
        return {
            'token': session.token,
            'user': {
                'id': new_user.id,
                'email': new_user.email,
                'full_name': new_user.full_name,
                'role': new_user.role,
            }
        }

    @app.post('/api/auth/login', response_model=AuthResponse)
    async def auth_login(payload: UserLoginRequest, request: Request, db: Session = Depends(get_db)):
        email = payload.email.strip().lower()
        if not email or not payload.password:
            raise HTTPException(400, 'Email and password are required.')

        host = request.client.host if request.client else ''
        wait = app.state.login_guard.blocked(email, host)
        if wait:
            raise HTTPException(429, f'Too many wrong passwords. Try again in {wait} minutes.')

        user = db.execute(select(User).where(User.email == email)).scalar_one_or_none()
        if not user or not verify_password(payload.password, user.password_hash):
            app.state.login_guard.failed(email, host)
            raise HTTPException(401, 'Invalid email or password.')

        app.state.login_guard.clear(email, host)
        if not user.is_active:
            raise HTTPException(403, 'Account is deactivated. Contact platform administrator.')

        session = create_session(db, user.id)
        return {
            'token': session.token,
            'user': {
                'id': user.id,
                'email': user.email,
                'full_name': user.full_name,
                'role': user.role,
            }
        }

    @app.get('/api/auth/me')
    async def auth_me(request: Request, db: Session = Depends(get_db)):
        user_info = getattr(request.state, 'user', None)
        if user_info:
            return user_info
        raise HTTPException(401, 'Not authenticated.')

    @app.post('/api/auth/logout')
    async def auth_logout(request: Request, db: Session = Depends(get_db)):
        supplied = request.headers.get('authorization', '')
        token = supplied[7:].strip() if supplied.startswith('Bearer ') else supplied.strip()
        if token and token.startswith('nis_'):
            revoke_session(db, token)
        return {'detail': 'Logged out successfully.'}
    @app.get('/api/health')
    @app.get('/v1/health')
    async def health(request:Request):
        db_ready, _ = check_db_connection()
        return {'schema':'neuroinsight.research.v1','ready':current_ready(),'model_sha256':app.state.hybrid.sha if app.state.hybrid else None,'message':'The current models passed their checks.' if current_ready() else 'The prediction models could not be loaded. Restart the analysis service.','pipeline_id':locks['pipeline_id'],'prepared_volume_inference':app.state.model is not None,'raw_scan_preprocessing':app.state.raw_tools.ready(),'raw_static_av45_only':True,'regional_models':app.state.regional_models is not None,'hybrid_network':app.state.hybrid is not None,'reviewed_nifti_tensor_preparation':True,'new_case_explanations':bool(getattr(app.state.model,'eai_capable',False)),'retention_hours':cfg.retention_hours,'database':'postgresql','database_connected':db_ready}
    @app.get('/api/model-info')
    async def info():return locks['model_info']|{'pipeline_id':locks['pipeline_id'],'ready':current_ready(),'retention_hours':cfg.retention_hours}

    @app.get('/api/dataset/overview')
    async def dataset_overview(db:Session=Depends(get_db)):
        statuses=dict(db.execute(select(Job.status,func.count(Job.id)).group_by(Job.status)).all())
        connected,_=check_db_connection()
        return {
            'schema':'neuroinsight.dataset.v2',
            'study':STUDY,
            'stored':{
                'completed':statuses.get('completed',0),
                'running':statuses.get('queued',0)+statuses.get('running',0),
                'not_completed':statuses.get('failed',0)+statuses.get('interrupted',0),
                'case_ids':db.execute(select(func.count(ResearchSubject.case_id))).scalar_one(),
            },
            'database':{'connected':connected},
            'retention_hours':cfg.retention_hours,
        }

    @app.get('/api/dataset/clinical-features')
    async def clinical_features():
        models=app.state.regional_models.spec['models'] if app.state.regional_models else None
        def typical(field,index):
            if not models:return 'A typical training value is used.'
            two=models['cn_ad']['pipe']['median'][36+index];three=models['three_cdr']['pipe']['median'][index]
            return f'A typical training value is used: {two:g}.' if two==three else f'A typical training value is used: {two:g} for CN vs AD and {three:g} for CN vs MCI vs AD.'
        row=lambda name,field,rng,description,required=True,missing='Required':{'name':name,'field':field,'range':rng,'description':description,'required':required,'if_missing':missing}
        return {'features':[
            row('Age','age','18 to 120 years','Age at the scan.'),
            row('Sex','sex','Male or female','As recorded in ADNI.'),
            row('MMSE','mmse','0 to 30','Mini-Mental State Examination. Lower means more impairment.'),
            row('ADAS-Cog','adas_cog13','0 to 85','13-item version. Higher means more impairment.'),
            row('CDR','cdr_global','0, 0.5, 1, 2 or 3','Global Clinical Dementia Rating. Closely tied to the diagnosis.'),
            row('Education','education','0 to 30 years','Years of education.',False,typical('education',2)),
            row('APOE4','apoe4','0, 1 or 2','Number of APOE4 gene copies.',False,typical('apoe4',3)),
        ]}

    @app.get('/api/dataset/summary-export')
    async def dataset_summary_export(db:Session=Depends(get_db)):
        data={'title':'NeuroInsight data summary','created':time.strftime('%Y-%m-%dT%H:%M:%SZ',time.gmtime())}|await dataset_overview(db)
        return JSONResponse(data,headers={'Content-Disposition':'attachment; filename="NeuroInsight_Dataset_Summary.json"'})
    @app.get('/api/predictions')
    async def history(request:Request,db:Session=Depends(get_db)):
        app.state.store.expired(cfg.retention_hours)
        return {'items':[public(r) for r in app.state.store.list(request.state.owner)],'retention_hours':cfg.retention_hours}
    def get_row(jid,request):
        app.state.store.expired(cfg.retention_hours)
        app.state.artifacts.purge()
        if not re.fullmatch('[a-f0-9]{32}',jid):raise HTTPException(404,'Prediction not found.')
        row=app.state.store.get(jid,request.state.owner)
        if row is None:raise HTTPException(404,'Prediction not found.')
        return row
    @app.get('/api/predictions/{jid}/status')
    async def status(jid:str,request:Request,db:Session=Depends(get_db)):return public(get_row(jid,request))
    @app.get('/api/predictions/{jid}')
    async def result(jid:str,request:Request,db:Session=Depends(get_db)):return public(get_row(jid,request),True)
    @app.get('/api/predictions/{jid}/report')
    async def report(jid:str,request:Request):
        row=get_row(jid,request)
        if row['status']!='completed':raise HTTPException(409,'A completed result is not available.')
        return JSONResponse(public(row,True),headers={'Content-Disposition':f'attachment; filename="NeuroInsight_{jid}.json"'})
    @app.get('/api/predictions/{jid}/artifacts')
    async def artifacts(jid:str,request:Request):
        get_row(jid,request)
        try:return {'files':app.state.artifacts.list(jid)}
        except (OSError,ValueError,KeyError):raise HTTPException(409,'Saved artifact integrity check failed.') from None
    @app.get('/api/predictions/{jid}/artifacts/{name}')
    async def artifact(jid:str,name:str,request:Request):
        get_row(jid,request)
        if name not in ALLOWED:raise HTTPException(404,'Artifact not found.')
        try:path=app.state.artifacts.verified(jid,name)
        except (OSError,ValueError,KeyError):raise HTTPException(409,'Artifact unavailable or failed its integrity check.') from None
        return FileResponse(path,filename=name,headers={'Cache-Control':'no-store'})
    @app.get('/api/predictions/{jid}/slice/{modality}')
    async def slice_view(jid: str, modality: str, request: Request, plane: str = 'axial', slice_idx: int | None = None):
        get_row(jid, request)
        modality = modality.lower().strip()
        if modality not in ['mri', 'pet']:
            raise HTTPException(404, 'Invalid modality. Choose mri or pet.')
        filename = f'{modality}.npy'
        folder = app.state.artifacts.folder(jid)
        target = folder / filename
        if not target.is_file():
            raise HTTPException(404, f'{modality.upper()} volume artifact is unavailable for this prediction.')
        try:
            app.state.artifacts.verified(jid, filename)
        except Exception:
            raise HTTPException(409, 'Volume artifact integrity check failed.')
        import numpy as np
        import io
        import matplotlib
        matplotlib.use('Agg')
        import matplotlib.pyplot as plt
        try:
            vol = np.load(target, allow_pickle=False)
            if vol.ndim == 4:
                vol = vol[..., 0]
            if vol.ndim != 3:
                raise ValueError('Volume is not 3D.')
            plane_map = {'axial': 0, 'coronal': 1, 'sagittal': 2}
            axis = plane_map.get(plane.lower().strip(), 0)
            mask_path = folder / 'analysis_mask.npy'
            mask = None
            if mask_path.is_file():
                try:
                    mask = np.load(mask_path, allow_pickle=False).astype(bool)
                except Exception:
                    mask = None
            if slice_idx is None:
                if mask is not None and mask.any():
                    coords = np.argwhere(mask)
                    slice_idx = int(np.median(coords[:, axis]))
                else:
                    slice_idx = vol.shape[axis] // 2
            slice_idx = max(0, min(slice_idx, vol.shape[axis] - 1))
            slice_2d = upright(vol, slice_idx, axis)
            mask_2d = upright(mask, slice_idx, axis) if mask is not None else None
            fig, ax = plt.subplots(figsize=(4.5, 4.5), facecolor='black')
            ax.set_facecolor('black')
            if modality == 'mri':
                valid = slice_2d[mask_2d] if mask_2d is not None and mask_2d.any() else slice_2d
                lo, hi = np.percentile(valid, [1, 99]) if len(valid) > 0 else (float(slice_2d.min()), float(slice_2d.max()))
                if hi <= lo:
                    hi = lo + 1e-5
                norm = np.clip((slice_2d - lo) / (hi - lo), 0, 1)
                if mask_2d is not None:
                    norm = np.where(mask_2d, norm, 0)
                ax.imshow(norm, cmap='gray', origin='lower')
            else:
                valid = slice_2d[mask_2d] if mask_2d is not None and mask_2d.any() else slice_2d
                lo = 0.0
                hi = float(np.percentile(valid[valid > 0], 98)) if (valid > 0).any() else 2.5
                if hi <= lo:
                    hi = 2.5
                norm = np.clip(slice_2d / hi, 0, 1)
                if mask_2d is not None:
                    norm = np.where(mask_2d, norm, 0)
                ax.imshow(norm, cmap='turbo', origin='lower', vmin=0, vmax=1)
            ax.axis('off')
            fig.subplots_adjust(left=0, right=1, bottom=0, top=1)
            buf = io.BytesIO()
            fig.savefig(buf, format='png', facecolor='black', dpi=110, pad_inches=0)
            plt.close(fig)
            buf.seek(0)
            return Response(content=buf.getvalue(), media_type='image/png', headers={'Cache-Control': 'no-store'})
        except Exception as e:
            raise HTTPException(500, f'Failed to render genuine {modality.upper()} slice: {e}')

    @app.get('/api/predictions/{jid}/gradcam/{modality}')
    async def gradcam_view(jid: str, modality: str, request: Request):
        row = get_row(jid, request)
        modality = modality.lower().strip()
        if modality not in ['dual', 'mri', 'pet']:
            raise HTTPException(404, 'Invalid modality. Choose dual, mri, or pet.')
        folder = app.state.artifacts.folder(jid)

        import io
        import numpy as np
        from scipy.ndimage import zoom
        import matplotlib
        matplotlib.use('Agg')
        import matplotlib.pyplot as plt

        pred_class = ((row.get('result') or {}).get('deep_learning') or {}).get('predicted_class') or row.get('predicted_class') or (row.get('result', {}) or {}).get('predicted_class', 'CN')

        # Load mask if present
        mask_path = folder / 'analysis_mask.npy'
        mask = None
        if mask_path.is_file():
            try:
                mask = np.load(mask_path, allow_pickle=False).astype(bool)
            except Exception:
                mask = None

        def load_modality_data(mod: str):
            c_file = f'{mod.upper()}_NATIVE_CAM.npz'
            v_file = f'{mod}.npy'
            t_cam = folder / c_file
            t_vol = folder / v_file
            if not t_cam.is_file() or not t_vol.is_file():
                return None, None
            try:
                app.state.artifacts.verified(jid, c_file)
                app.state.artifacts.verified(jid, v_file)
            except Exception:
                raise HTTPException(409, f'{mod.upper()} Grad-CAM artifact integrity check failed.')

            vol = np.load(t_vol, allow_pickle=False)
            if vol.ndim == 4:
                vol = vol[..., 0]
            cam_data = np.load(t_cam, allow_pickle=False)
            return vol, cam_data

        def process_cam_overlay(vol, cam_data, m_mask, is_mri: bool):
            if m_mask is None or not m_mask.any():
                m_mask = (vol != 0)
                if not m_mask.any():
                    m_mask = np.ones(vol.shape, bool)

            # Window anatomical volume to [0, 1] within mask
            valid_voxels = vol[m_mask]
            lo, hi = np.percentile(valid_voxels, [1, 99]) if len(valid_voxels) > 0 else (0.0, 1.0)
            if hi <= lo:
                hi = lo + 1e-5
            base = np.clip((vol - lo) / (hi - lo), 0, 1)
            base = np.where(m_mask, base, 0.0)

            raw_pos = cam_data.get('positive', None)
            raw_signed = cam_data.get('signed', None)

            if is_mri:
                # MRI: Resample positive CAM and normalize within intracranial mask
                cam_arr = raw_pos if raw_pos is not None else np.maximum(raw_signed, 0)
                zoom_factors = np.array(vol.shape) / np.array(cam_arr.shape)
                cam_up = zoom(cam_arr, zoom_factors, order=1, mode='nearest', grid_mode=True)
                cam_brain = np.where(m_mask, cam_up, 0.0)
                peak = float(cam_brain.max())
                norm_cam = (cam_brain / peak) if peak > 1e-9 else np.zeros_like(cam_brain)
            else:
                # PET: Inspect positive vs signed attribution
                pos_arr = raw_pos if raw_pos is not None else np.maximum(raw_signed, 0)
                zoom_factors = np.array(vol.shape) / np.array(pos_arr.shape)
                pos_up = zoom(pos_arr, zoom_factors, order=1, mode='nearest', grid_mode=True)
                pos_brain = np.where(m_mask, pos_up, 0.0)

                # Check if positive CAM has genuine brain attribution (> 1e-6)
                if float(pos_brain.max()) > 1e-6:
                    norm_cam = pos_brain / float(pos_brain.max())
                elif raw_signed is not None:
                    # When class gradients oppose target class, signed attribution is negative inside brain
                    signed_up = zoom(raw_signed, zoom_factors, order=1, mode='nearest', grid_mode=True)
                    signed_brain = np.where(m_mask, np.abs(signed_up), 0.0)
                    s_peak = float(signed_brain.max())
                    norm_cam = (signed_brain / s_peak) if s_peak > 1e-9 else np.zeros_like(signed_brain)
                else:
                    norm_cam = np.zeros_like(pos_brain)

            return base, norm_cam, m_mask

        planes = ['Axial', 'Coronal', 'Sagittal']

        try:
            if modality in ['mri', 'pet']:
                vol, cam_data = load_modality_data(modality)
                if vol is None:
                    raise HTTPException(404, f'{modality.upper()} Grad-CAM artifact is unavailable for this prediction.')

                base, norm_cam, active_mask = process_cam_overlay(vol, cam_data, mask, is_mri=(modality == 'mri'))
                coords = np.argwhere(active_mask)
                center_slices = [round(float(np.quantile(coords[:, a], 0.5))) for a in range(3)]

                fig, axes = plt.subplots(1, 3, figsize=(11.5, 4.2), facecolor='#06152F')
                for axis in range(3):
                    idx = center_slices[axis]
                    grey = np.take(base, idx, axis).T
                    h = np.take(norm_cam, idx, axis).T
                    rgb = np.repeat(grey[..., None], 3, axis=-1)
                    colors = plt.get_cmap('turbo')(h)[..., :3]
                    alpha = np.where(h > 0.05, 0.18 + 0.47 * (h - 0.05) / 0.95, 0.0)[..., None]
                    blended = np.clip(rgb * (1 - alpha) + colors * alpha, 0, 1)

                    ax = axes[axis]
                    ax.set_facecolor('#06152F')
                    ax.imshow(blended, origin='lower')
                    ax.axis('off')
                    ax.set_title(f'{modality.upper()} · {planes[axis]} (Slice {idx})', color='white', fontsize=11, fontweight='bold', pad=8)

                mod_title = 'T1 Structural MRI' if modality == 'mri' else '18F-AV45 Amyloid PET'
                fig.suptitle(f'{mod_title} · 3D Grad-CAM Attribution Map (Target: {pred_class})', color='#08D9F2', fontsize=12, fontweight='bold', y=0.98)
                fig.tight_layout(rect=(0, 0, 1, 0.92))

                buf = io.BytesIO()
                fig.savefig(buf, format='png', dpi=120, facecolor='#06152F')
                plt.close(fig)
                buf.seek(0)
                return Response(content=buf.getvalue(), media_type='image/png', headers={'Cache-Control': 'no-store'})

            # Modality is 'dual'
            mri_vol, mri_cam = load_modality_data('mri')
            pet_vol, pet_cam = load_modality_data('pet')

            if mri_vol is None or pet_vol is None:
                # Fall back to existing verified MRI_PET_GRADCAM.png if available
                target = folder / 'MRI_PET_GRADCAM.png'
                if target.is_file():
                    try:
                        app.state.artifacts.verified(jid, 'MRI_PET_GRADCAM.png')
                        return FileResponse(target, filename='MRI_PET_GRADCAM.png', headers={'Cache-Control': 'no-store'})
                    except Exception:
                        pass
                raise HTTPException(404, 'Dual Grad-CAM artifact is unavailable for this prediction.')

            mri_base, mri_norm, active_mask = process_cam_overlay(mri_vol, mri_cam, mask, is_mri=True)
            pet_base, pet_norm, _ = process_cam_overlay(pet_vol, pet_cam, active_mask, is_mri=False)

            coords = np.argwhere(active_mask)
            center_slices = [round(float(np.quantile(coords[:, a], 0.5))) for a in range(3)]

            fig, axes = plt.subplots(2, 3, figsize=(11.5, 6.8), facecolor='#06152F')
            for axis in range(3):
                idx = center_slices[axis]
                # Row 0: MRI
                grey_m = np.take(mri_base, idx, axis).T
                h_m = np.take(mri_norm, idx, axis).T
                rgb_m = np.repeat(grey_m[..., None], 3, axis=-1)
                col_m = plt.get_cmap('turbo')(h_m)[..., :3]
                alpha_m = np.where(h_m > 0.05, 0.18 + 0.47 * (h_m - 0.05) / 0.95, 0.0)[..., None]
                blended_m = np.clip(rgb_m * (1 - alpha_m) + col_m * alpha_m, 0, 1)

                ax_m = axes[0, axis]
                ax_m.set_facecolor('#06152F')
                ax_m.imshow(blended_m, origin='lower')
                ax_m.axis('off')
                ax_m.set_title(f'Row 1: MRI (T1) · {planes[axis]} (Slice {idx})', color='white', fontsize=10, fontweight='bold', pad=6)

                # Row 1: PET
                grey_p = np.take(pet_base, idx, axis).T
                h_p = np.take(pet_norm, idx, axis).T
                rgb_p = np.repeat(grey_p[..., None], 3, axis=-1)
                col_p = plt.get_cmap('turbo')(h_p)[..., :3]
                alpha_p = np.where(h_p > 0.05, 0.18 + 0.47 * (h_p - 0.05) / 0.95, 0.0)[..., None]
                blended_p = np.clip(rgb_p * (1 - alpha_p) + col_p * alpha_p, 0, 1)

                ax_p = axes[1, axis]
                ax_p.set_facecolor('#06152F')
                ax_p.imshow(blended_p, origin='lower')
                ax_p.axis('off')
                ax_p.set_title(f'Row 2: PET (18F-AV45) · {planes[axis]} (Slice {idx})', color='white', fontsize=10, fontweight='bold', pad=6)

            fig.suptitle(f'Multimodal 3D Grad-CAM Activation Analysis · Target: {pred_class}', color='#08D9F2', fontsize=12, fontweight='bold', y=0.98)
            fig.tight_layout(rect=(0, 0, 1, 0.94))

            buf = io.BytesIO()
            fig.savefig(buf, format='png', dpi=120, facecolor='#06152F')
            plt.close(fig)
            buf.seek(0)
            img_bytes = buf.getvalue()

            # Cache into folder / 'MRI_PET_GRADCAM.png' and update FINISHED.json if folder is writable
            try:
                cam_png_path = folder / 'MRI_PET_GRADCAM.png'
                cam_png_path.write_bytes(img_bytes)
                app.state.artifacts.finish(jid)
            except Exception:
                pass

            return Response(content=img_bytes, media_type='image/png', headers={'Cache-Control': 'no-store'})
        except HTTPException:
            raise
        except Exception as e:
            raise HTTPException(500, f'Failed to render genuine {modality.upper()} Grad-CAM: {e}')
    @app.get('/api/preparation-template')
    async def template():
        return {'case_id':'RESEARCH-001','pipeline_id':locks['pipeline_id'],'reviewed':True,'paired_subject':True,'registration_passed':True,'grid_mm':[2,2,2],'mri_sha256':'REPLACE_WITH_PREPARED_MRI_SHA256','pet_sha256':'REPLACE_WITH_PREPARED_PET_SHA256'}
    @app.post('/api/predictions',status_code=202)
    async def submit(request:Request,mri:UploadFile=File(...),pet:UploadFile=File(...),case_id:str=Form(...),clinical:str=Form(...),preparation:str=Form(...),mode:str=Form('prepared'),acknowledged:str=Form(...),raw_metadata:str=Form('{}'),explain:bool=Form(False),mask:UploadFile|None=File(None),roi:UploadFile|None=File(None),idempotency_key:str=Header(alias='Idempotency-Key'),db:Session=Depends(get_db)):
        if mode=='raw':
            if app.state.hybrid is None or app.state.regional_models is None:raise HTTPException(503,'The prediction models could not be loaded. Restart the analysis service.')
        elif app.state.model is None:raise HTTPException(503,app.state.reason)
        if mode not in ['prepared','reviewed_nifti','raw']:raise HTTPException(422,'Choose prepared tensors or reviewed NIfTI inputs.')
        if mode=='raw' and not app.state.raw_tools.ready():raise HTTPException(503,'Raw processing requires the configured original SynthStrip / SynthSeg tool environments and model files.')
        if explain and mode!='raw' and not getattr(app.state.model,'eai_capable',False):raise HTTPException(503,'New-case EAI branches have not passed the model startup checks.')
        if not re.fullmatch(r'[A-Za-z0-9_-]{16,100}',idempotency_key):raise HTTPException(422,'A valid idempotency key is required.')
        if len(clinical)>4096 or len(preparation)>65536 or len(raw_metadata)>4096:raise HTTPException(422,'Metadata is too large.')
        try:
            c=Clinical.model_validate_json(clinical).model_dump();q=None;raw=None
            if acknowledged!='true' or not re.fullmatch(r'[A-Za-z0-9_-]{3,40}',case_id):raise ValueError('Authorization / case ID invalid.')
            if mode=='raw':raw=RawMetadata.model_validate_json(raw_metadata)
            else:
                q=Preparation.model_validate_json(preparation)
                if q.case_id!=case_id or q.pipeline_id!=locks['pipeline_id']:raise ValueError('Preparation record mismatch.')
            if mode=='reviewed_nifti' and (mask is None or roi is None):raise ValueError('Reviewed NIfTI preparation requires both a brain mask and cerebellar reference ROI.')
        except (ValueError,ValidationError):raise HTTPException(422,'Invalid clinical fields or preparation record. Use the model schema and matching reviewed case / pipeline ID.') from None
        if mode=='raw' and any(c[k] is None for k in REQUIRED):raise HTTPException(422,'Age, sex, MMSE, ADAS-Cog and CDR are required to analyse scans.')
        staging=cfg.runtime/'uploads'/uuid.uuid4().hex;staging.mkdir()
        try:
            files={'mri':mri,'pet':pet}|({'mask':mask,'roi':roi} if mode=='reviewed_nifti' else {})
            hashes={}
            for key,f in files.items():
                name=(f.filename or '').lower()
                suffix='.npy' if mode=='prepared' else ('.zip' if mode=='raw' and name.endswith('.zip') else ('.nii.gz' if name.endswith('.nii.gz') else '.nii'))
                if not name.endswith(suffix) or (mode=='prepared' and not name.endswith('.npy')):raise ValueError('Use a NIfTI file (.nii or .nii.gz), or one DICOM series in a ZIP file.')
                if mode=='raw' and not name.endswith(('.zip','.nii','.nii.gz')):raise ValueError('Raw uploads must be NIfTI or single-series DICOM ZIP.')
                if mode=='reviewed_nifti' and not name.endswith(('.nii','.nii.gz')):raise ValueError('Only reviewed NIfTI volumes are accepted in this mode.')
                cap=8500000 if mode=='prepared' else 70*1024*1024
                dest=staging/(key+suffix);h=hashlib.sha256();size=0
                with dest.open('xb') as output:
                    while chunk:=await f.read(1024*1024):
                        size+=len(chunk)
                        if size>cap:raise ValueError('A scan is over the 70 MB limit.')
                        h.update(chunk);output.write(chunk)
                if size<128:raise ValueError('A scan file is empty or incomplete.')
                if q is not None and h.hexdigest()!=getattr(q,key+'_sha256',None):raise ValueError('A volume SHA256 does not match the reviewed preparation record.')
                hashes[key]=h.hexdigest()
            # Validate NPY structure before admitting it; expensive NIfTI preparation is a worker stage.
            if mode=='prepared':
                from validation import volume
                for key in ['mri','pet']:await asyncio.to_thread(volume,(staging/(key+'.npy')).read_bytes())
            fingerprint=hashlib.sha256(json.dumps({'case':case_id,'clinical':c,'preparation':q.model_dump() if q else raw.model_dump(),'mode':mode,'hashes':hashes,'explain':explain},sort_keys=True,allow_nan=False).encode()).hexdigest()
            (staging/'metadata.json').write_text(json.dumps({'case_id':case_id,'hashes':hashes,'raw_metadata':raw.model_dump() if raw else None,'explain':explain},allow_nan=False))
            async with app.state.admission:
                row,created=app.state.store.create(request.state.owner,idempotency_key,fingerprint,case_id,cfg.max_jobs)
                if created:
                    target=cfg.runtime/'uploads'/row['id']
                    staging.rename(target)
                    app.state.jobs.enqueue(row['id'],mode,c)
            return public(row)|{'reused':not created}
        except Conflict as e:raise HTTPException(409,str(e)) from None
        except (ValueError,TypeError) as e:raise HTTPException(422,str(e) if mode=='raw' else 'Upload content, size or SHA256 does not match the reviewed preparation record.') from None
        finally:
            if staging.exists():
                staging.resolve().relative_to((cfg.runtime/'uploads').resolve());shutil.rmtree(staging)
            for f in [mri,pet,mask,roi]:
                if f is not None:await f.close()
    # Preserve the previous synchronous API, sharing the new startup-loaded adapter.
    @app.post('/v1/predict')
    async def legacy_predict(request:Request,mri:UploadFile=File(...),pet:UploadFile=File(...),case_id:str=Form(...),clinical:str=Form(...),preparation:str=Form(...),acknowledged:str=Form(...)):
        import app as legacy
        legacy.model=app.state.model
        return await legacy.predict(request,mri,pet,case_id,clinical,preparation,acknowledged)
    @app.get('/api/docs')
    async def docs():
        from fastapi.openapi.docs import get_swagger_ui_html
        return get_swagger_ui_html(openapi_url='/api/openapi.json',title='NeuroInsight API')
    @app.get('/api/openapi.json')
    async def openapi():return app.openapi()
    return BodyLimit(app)

class BodyLimit:
    def __init__(self,app):self.app=app
    def __getattr__(self,name):return getattr(self.app,name)
    async def __call__(self,scope,receive,send):
        if scope['type']!='http':return await self.app(scope,receive,send)
        headers=dict(scope.get('headers',[]));cap=290*1024*1024
        try:oversize=int(headers.get(b'content-length',b'0'))>cap
        except ValueError:oversize=True
        if oversize:return await JSONResponse({'detail':'Upload exceeds the 290 MiB request limit.'},413)(scope,receive,send)
        size=0
        async def limited():
            nonlocal size
            message=await receive();size+=len(message.get('body',b''))
            if size>cap:raise HTTPException(413,'Upload exceeds the request limit.')
            return message
        await self.app(scope,limited,send)
