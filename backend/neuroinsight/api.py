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
from fastapi.responses import JSONResponse
from pydantic import ValidationError
from sqlalchemy.orm import Session
from validation import MODEL_SHA
from .schemas import Clinical,Preparation,RawMetadata
from .raw_pipeline import RawPipeline,RawTools
from .explain import ExplainEngine
from .artifacts import Artifacts,ALLOWED
from fastapi.responses import FileResponse
from .settings import Settings
from .database import get_db, check_db_connection, close_db_engine
from .store import Store,Conflict,public
from .preprocessing import PreparationEngine,digest
from .jobs import Jobs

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
        app.state.raw_tools=tools
        app.state.artifacts=Artifacts(cfg.runtime);app.state.artifacts.purge(restart=True)
        prep.artifacts=app.state.artifacts
        app.state.store=store;app.state.model=model;app.state.reason=reason
        app.state.jobs=Jobs(store,prep,model,cfg.runtime)
        app.state.admission=asyncio.Lock()
        yield
        await asyncio.to_thread(app.state.jobs.close);store.close();close_db_engine();tempfile.tempdir=old_tempdir
    app=FastAPI(title='NeuroInsight Research Platform',version='2.0.0',lifespan=lifespan,docs_url=None,redoc_url=None,openapi_url=None)
    @app.middleware('http')
    async def guards(request,call_next):
        if request.method!='OPTIONS' and request.url.path.startswith(('/api','/v1')):
            supplied=request.headers.get('authorization','')
            if len(cfg.token)<32 or not hmac.compare_digest(supplied,'Bearer '+cfg.token):
                return JSONResponse({'detail':'Authorized research service token required.'},401,headers={'Cache-Control':'no-store'})
            request.state.owner=hashlib.sha256(cfg.token.encode()).hexdigest()
        response=await call_next(request)
        response.headers.update({'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'})
        return response
    # Outer CORS middleware also covers auth/error responses for approved origins.
    app.add_middleware(CORSMiddleware,allow_origins=cfg.origins,allow_methods=['GET','POST','DELETE'],allow_headers=['Authorization','Content-Type','Idempotency-Key'])
    @app.get('/api/health')
    @app.get('/v1/health')
    async def health(request:Request):
        db_ready, _ = check_db_connection()
        return {'schema':'neuroinsight.research.v1','ready':app.state.model is not None,'model_sha256':MODEL_SHA,'message':app.state.reason,'pipeline_id':locks['pipeline_id'],'prepared_volume_inference':app.state.model is not None,'raw_scan_preprocessing':app.state.raw_tools.ready(),'raw_static_av45_only':True,'reviewed_nifti_tensor_preparation':True,'new_case_explanations':bool(getattr(app.state.model,'eai_capable',False)),'retention_hours':cfg.retention_hours,'database':'postgresql','database_connected':db_ready}
    @app.get('/api/model-info')
    async def info():return locks['model_info']|{'pipeline_id':locks['pipeline_id'],'ready':app.state.model is not None,'retention_hours':cfg.retention_hours}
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
    @app.get('/api/preparation-template')
    async def template():
        return {'case_id':'RESEARCH-001','pipeline_id':locks['pipeline_id'],'reviewed':True,'paired_subject':True,'registration_passed':True,'grid_mm':[2,2,2],'mri_sha256':'REPLACE_WITH_PREPARED_MRI_SHA256','pet_sha256':'REPLACE_WITH_PREPARED_PET_SHA256'}
    @app.post('/api/predictions',status_code=202)
    async def submit(request:Request,mri:UploadFile=File(...),pet:UploadFile=File(...),case_id:str=Form(...),clinical:str=Form(...),preparation:str=Form(...),mode:str=Form('prepared'),acknowledged:str=Form(...),raw_metadata:str=Form('{}'),explain:bool=Form(False),mask:UploadFile|None=File(None),roi:UploadFile|None=File(None),idempotency_key:str=Header(alias='Idempotency-Key'),db:Session=Depends(get_db)):
        if app.state.model is None:raise HTTPException(503,app.state.reason)
        if mode not in ['prepared','reviewed_nifti','raw']:raise HTTPException(422,'Choose prepared tensors or reviewed NIfTI inputs.')
        if mode=='raw' and not app.state.raw_tools.ready():raise HTTPException(503,'Raw processing requires the configured original SynthStrip / SynthSeg tool environments and model files.')
        if explain and not getattr(app.state.model,'eai_capable',False):raise HTTPException(503,'New-case EAI branches have not passed the model startup checks.')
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
        staging=cfg.runtime/'uploads'/uuid.uuid4().hex;staging.mkdir()
        try:
            files={'mri':mri,'pet':pet}|({'mask':mask,'roi':roi} if mode=='reviewed_nifti' else {})
            hashes={}
            for key,f in files.items():
                name=(f.filename or '').lower()
                suffix='.npy' if mode=='prepared' else ('.zip' if mode=='raw' and name.endswith('.zip') else ('.nii.gz' if name.endswith('.nii.gz') else '.nii'))
                if not name.endswith(suffix) or (mode=='prepared' and not name.endswith('.npy')):raise ValueError('Unsupported file extension.')
                if mode=='raw' and not name.endswith(('.zip','.nii','.nii.gz')):raise ValueError('Raw uploads must be NIfTI or single-series DICOM ZIP.')
                if mode=='reviewed_nifti' and not name.endswith(('.nii','.nii.gz')):raise ValueError('Only reviewed NIfTI volumes are accepted in this mode.')
                cap=8500000 if mode=='prepared' else 70*1024*1024
                dest=staging/(key+suffix);h=hashlib.sha256();size=0
                with dest.open('xb') as output:
                    while chunk:=await f.read(1024*1024):
                        size+=len(chunk)
                        if size>cap:raise ValueError('A volume exceeds the documented upload limit.')
                        h.update(chunk);output.write(chunk)
                if size<128:raise ValueError('Volume is empty or incomplete.')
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
        except (ValueError,TypeError):raise HTTPException(422,'Upload content, size or SHA256 does not match the reviewed preparation record.') from None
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
