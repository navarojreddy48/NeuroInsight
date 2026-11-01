"""Single-worker controlled-research API. Not a public patient clinical service."""
import asyncio
import hmac
import json
import logging
import os
import uuid
from contextlib import asynccontextmanager
from fastapi import FastAPI,File,Form,UploadFile,HTTPException,Request,Depends
from fastapi.middleware.cors import CORSMiddleware
from starlette.responses import JSONResponse
from validation import MODEL_SHA,MAX_FILE,clinical_values,check_preparation,volume

logger=logging.getLogger('neuroinsight')
model=None
gate=asyncio.Lock()

@asynccontextmanager
async def lifespan(app):
    global model
    try:
        from model_adapter import FrozenModel
        model=await asyncio.to_thread(FrozenModel)
    except Exception:
        logger.exception('Inference unavailable: operator must resolve readiness checks.')
        model=None
    yield
    model=None

app=FastAPI(title='NeuroInsight Research API',lifespan=lifespan,docs_url=None,redoc_url=None,openapi_url=None)
origins=[s.strip() for s in os.getenv('NEURO_ALLOWED_ORIGINS','http://127.0.0.1:4173').split(',') if s.strip()]
if '*' in origins:raise RuntimeError('Use explicit allowed origins.')
app.add_middleware(CORSMiddleware,allow_origins=origins,allow_methods=['GET','POST'],allow_headers=['Authorization','Content-Type'])

async def authorized(request:Request):
    expected=os.getenv('NEURO_SERVICE_TOKEN','')
    supplied=request.headers.get('authorization','')
    if len(expected)<32 or not hmac.compare_digest(supplied,'Bearer '+expected):
        raise HTTPException(401,'Authorized research service token required.')

@app.middleware('http')
async def no_cache(request,call_next):
    response=await call_next(request)
    response.headers['Cache-Control']='no-store'
    response.headers['X-Content-Type-Options']='nosniff'
    response.headers['Referrer-Policy']='no-referrer'
    return response

@app.get('/v1/health',dependencies=[Depends(authorized)])
async def health():
    return {'schema':'neuroinsight.research.v1','ready':model is not None,'model_sha256':MODEL_SHA,
            'prepared_volume_inference':model is not None,'pipeline_id':getattr(model,'pipeline_id',None),
            'raw_scan_preprocessing':False,'new_case_explanations':False,
            'message':'Research service ready.' if model else 'Inference is disabled or model/runtime/reference checks have not passed.'}

@app.post('/v1/predict',dependencies=[Depends(authorized)])
async def predict(request:Request,mri:UploadFile=File(...),pet:UploadFile=File(...),case_id:str=Form(...),clinical:str=Form(...),preparation:str=Form(...),acknowledged:str=Form(...)):
    if model is None:raise HTTPException(503,'Inference is not ready. No prediction was produced.')
    if gate.locked():raise HTTPException(409,'A research analysis is already running. Retry after it completes.')
    async with gate:
        try:
            if acknowledged!='true':raise ValueError('Research authorization acknowledgement required.')
            if len(clinical)>4096 or len(preparation)>65536:raise ValueError('Metadata too large.')
            c=clinical_values(json.loads(clinical));record=json.loads(preparation)
            for f in [mri,pet]:
                if not f.filename or not f.filename.lower().endswith('.npy'):raise ValueError('Only approved prepared .npy volumes are accepted.')
                if f.size is not None and f.size>MAX_FILE:raise ValueError('Prepared volume is too large.')
            a=await mri.read(MAX_FILE+1);b=await pet.read(MAX_FILE+1)
            check_preparation(case_id,record,a,b,model.pipeline_id)
            xx=await asyncio.to_thread(lambda:(volume(a),volume(b)))
            task=asyncio.create_task(asyncio.to_thread(model.predict,*xx,c))
            # A disconnected client must not unlock the GPU while its inference thread is active.
            try:probabilities=await asyncio.shield(task)
            except asyncio.CancelledError:
                await task
                raise
            target=max(probabilities,key=probabilities.get)
            return {'schema':'neuroinsight.research.v1','case_id':case_id,'request_id':uuid.uuid4().hex,
                    'research_only':True,'model_sha256':MODEL_SHA,'probabilities':probabilities,
                    'predicted_class':target,'weights':{'mri':.1,'pet':.2,'clinical':.7},
                    'input_sha256':{m:record[m+'_sha256'] for m in ['mri','pet']},'pipeline_id':model.pipeline_id,
                    'missing_clinical_fields':[k for k,v in c.items() if v is None],
                    'explanations':{'status':'not_generated'},'diagnostic_dependence':True,
                    'calibrated_clinical_risk':False}
        except (ValueError,KeyError,TypeError) as e:raise HTTPException(422,str(e)) from None
        except HTTPException:raise
        except Exception:
            logger.exception('Model request failed; no prediction returned.')
            raise HTTPException(500,'Inference failed. Ask the service operator to inspect server logs.') from None
        finally:
            await mri.close();await pet.close()

class RequestGuard:
    """Authenticate before parsing multipart; enforce total streamed bytes, including chunked uploads."""
    def __init__(self,app):self.app=app
    async def __call__(self,scope,receive,send):
        if scope['type']!='http':return await self.app(scope,receive,send)
        headers=dict(scope.get('headers',[]));path=scope.get('path','')
        if scope['method']!='OPTIONS' and path.startswith('/v1/'):
            expected=os.getenv('NEURO_SERVICE_TOKEN','').encode()
            if len(expected)<32 or not hmac.compare_digest(headers.get(b'authorization',b''),b'Bearer '+expected):
                return await JSONResponse({'detail':'Authorized research service token required.'},401)(scope,receive,send)
        cap=18000000;size=0
        try:
            if int(headers.get(b'content-length',b'0'))>cap:
                return await JSONResponse({'detail':'Request exceeds 18 MB.'},413)(scope,receive,send)
        except ValueError:return await JSONResponse({'detail':'Invalid content length.'},400)(scope,receive,send)
        async def limited():
            nonlocal size
            message=await receive();size+=len(message.get('body',b''))
            if size>cap:raise HTTPException(413,'Request exceeds 18 MB.')
            return message
        await self.app(scope,limited,send)

application=RequestGuard(app)
