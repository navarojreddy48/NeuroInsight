import hashlib,io,json,os,unittest
os.environ['NEURO_SERVICE_TOKEN']='x'*48
os.environ['NEURO_ENABLE_PREPARED_INFERENCE']='0'
import numpy as np
from fastapi.testclient import TestClient
import app as api
from validation import clinical_values,volume,check_preparation

def npy(x):
    s=io.BytesIO();np.save(s,x,allow_pickle=False);return s.getvalue()

class ContractTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        x=np.zeros((128,128,128,1),np.float32);x[30:90,30:90,30:90]=1
        cls.a=npy(x);cls.b=npy(x*2)
        cls.c={'age':70,'sex':1,'mmse':28,'adas_cog13':None,'cdr_global':.5,'apoe4':0}
        cls.q={'case_id':'CASE-001','pipeline_id':'reviewed-pipeline-v1','reviewed':True,'paired_subject':True,'registration_passed':True,'grid_mm':[2,2,2], 'mri_sha256':hashlib.sha256(cls.a).hexdigest(),'pet_sha256':hashlib.sha256(cls.b).hexdigest()}

    def test_volume(self):
        self.assertEqual(volume(self.a).shape,(1,128,128,128,1))
        for x in [np.zeros((10,10),np.float32),np.zeros((128,128,128,1),np.float32),np.full((128,128,128,1),np.nan,np.float32)]:
            with self.assertRaises(ValueError):volume(npy(x))
        with self.assertRaises(ValueError):volume(self.a+b'junk')
        malicious=io.BytesIO();np.lib.format.write_array_header_1_0(malicious,{'descr':'<f4','fortran_order':False,'shape':(10**12,)})
        with self.assertRaises(ValueError):volume(malicious.getvalue().ljust(128,b' '))

    def test_clinical_and_pairing(self):
        self.assertEqual(clinical_values(self.c),self.c)
        for key,v in [('mmse',31),('age',float('nan')),('sex',True),('apoe4',3)]:
            with self.assertRaises(ValueError):clinical_values({**self.c,key:v})
        self.assertTrue(check_preparation('CASE-001',self.q,self.a,self.b,'reviewed-pipeline-v1'))
        with self.assertRaises(ValueError):check_preparation('OTHER',self.q,self.a,self.b,'reviewed-pipeline-v1')
        with self.assertRaises(ValueError):check_preparation('CASE-001',self.q,self.b,self.a,'reviewed-pipeline-v1')

    def test_api(self):
        headers={'Authorization':'Bearer '+'x'*48}
        with TestClient(api.application) as client:
            self.assertEqual(client.get('/v1/health').status_code,401)
            self.assertFalse(client.get('/v1/health',headers=headers).json()['ready'])
            files={'mri':('mri.npy',self.a),'pet':('pet.npy',self.b)}
            data={'case_id':'CASE-001','clinical':json.dumps(self.c),'preparation':json.dumps(self.q),'acknowledged':'true'}
            self.assertEqual(client.post('/v1/predict',headers=headers,files=files,data=data).status_code,503)
            class FixtureModel:
                pipeline_id='reviewed-pipeline-v1'
                def predict(self,mri,pet,c):return {'CN':.6,'MCI':.3,'AD':.1}
            api.model=FixtureModel() # Controller contract only, never claim model execution.
            response=client.post('/v1/predict',headers=headers,files=files,data=data)
            self.assertEqual(response.status_code,200,response.text)
            self.assertEqual(response.json()['case_id'],'CASE-001')
            self.assertEqual(response.json()['explanations']['status'],'not_generated')
            self.assertEqual(response.headers['cache-control'],'no-store')
            self.assertEqual(client.post('/v1/predict',headers=headers,files=files,data={**data,'case_id':'OTHER'}).status_code,422)
            self.assertEqual(client.post('/v1/predict',headers={**headers,'Content-Length':'99999999'},content=b'').status_code,413)
            cors=client.options('/v1/predict',headers={'Origin':'http://127.0.0.1:4173','Access-Control-Request-Method':'POST','Access-Control-Request-Headers':'authorization'})
            self.assertEqual(cors.headers.get('access-control-allow-origin'),'http://127.0.0.1:4173')
            self.assertEqual(client.post('/v1/predict',content=b'not multipart').status_code,401)

if __name__=='__main__':unittest.main()
