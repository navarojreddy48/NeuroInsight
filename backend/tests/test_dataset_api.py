"""Data page: real counts and study facts. Needs the PostgreSQL test database."""
from test_platform import HEADERS,arrays,client,config,send,wait

def get(client,path):return client.get('/api/dataset/'+path,headers=HEADERS)
def test_overview_counts_only_finished_analyses(client):
    d=get(client,'overview').json()
    assert d['study']['development']['total']==541 and sum(d['study']['development'][k] for k in ['training','validation','held_out'])==541
    assert sum(d['study']['development'][k] for k in ['cn','mci','ad'])==541
    assert d['stored']=={'completed':0,'running':0,'not_completed':0,'case_ids':0} and d['database']['connected']
    a,b=arrays();wait(client,send(client,a,b).json()['id'])
    assert get(client,'overview').json()['stored']=={'completed':1,'running':0,'not_completed':0,'case_ids':1}
def test_clinical_values_match_the_models(client):
    f={x['field']:x for x in get(client,'clinical-features').json()['features']}
    assert {k for k,v in f.items() if v['required']}=={'age','sex','mmse','adas_cog13','cdr_global'}
    assert f['education']['if_missing'].endswith('16.') and '1 for CN vs AD and 0' in f['apoe4']['if_missing']
def test_export_and_sign_in(client):
    r=get(client,'summary-export');assert 'attachment' in r.headers['content-disposition'] and r.json()['study']['development']['total']==541
    for p in ['overview','clinical-features','summary-export']:assert client.get('/api/dataset/'+p).status_code==401
