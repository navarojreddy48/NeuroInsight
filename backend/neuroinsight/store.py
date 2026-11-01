"""Local, token-scoped research records. No clinical values or imaging in SQLite."""
import json
import sqlite3
import threading
import time
import uuid
from pathlib import Path

class Conflict(Exception):pass

class Store:
    def __init__(self,path:Path):
        path.parent.mkdir(parents=True,exist_ok=True)
        self.db=sqlite3.connect(path,check_same_thread=False)
        self.db.row_factory=sqlite3.Row
        self.lock=threading.RLock()
        with self.db:
            self.db.execute('CREATE TABLE IF NOT EXISTS jobs (id TEXT PRIMARY KEY, owner TEXT, idem TEXT, fingerprint TEXT, case_id TEXT, status TEXT, stage TEXT, created REAL, updated REAL, result TEXT, error TEXT, UNIQUE(owner,idem))')
    def create(self,owner,idem,fingerprint,case_id,max_pending=3):
        with self.lock,self.db:
            old=self.db.execute('SELECT * FROM jobs WHERE owner=? AND idem=?',(owner,idem)).fetchone()
            if old:
                if old['fingerprint']!=fingerprint:raise Conflict('Idempotency key was already used for different inputs.')
                return dict(old),False
            if self.db.execute("SELECT count(*) FROM jobs WHERE status IN ('queued','running')").fetchone()[0]>=max_pending:raise Conflict('Research queue is full. Try again after a running analysis completes.')
            now=time.time();jid=uuid.uuid4().hex
            self.db.execute('INSERT INTO jobs VALUES(?,?,?,?,?,?,?,?,?,?,?)',(jid,owner,idem,fingerprint,case_id,'queued','Queued for the local inference worker',now,now,None,None))
            return self.get(jid,owner),True
    def get(self,jid,owner):
        with self.lock:
            row=self.db.execute('SELECT * FROM jobs WHERE id=? AND owner=?',(jid,owner)).fetchone()
            return dict(row) if row else None
    def list(self,owner):
        with self.lock:return [dict(r) for r in self.db.execute('SELECT * FROM jobs WHERE owner=? ORDER BY created DESC LIMIT 100',(owner,))]
    def update(self,jid,**fields):
        allowed={'status','stage','result','error'}
        if set(fields)-allowed:raise ValueError('Unsupported job field.')
        if 'result' in fields:fields['result']=json.dumps(fields['result'],allow_nan=False)
        fields['updated']=time.time()
        with self.lock,self.db:self.db.execute('UPDATE jobs SET '+','.join(f'{k}=?' for k in fields)+' WHERE id=?',(*fields.values(),jid))
    def interrupted(self):
        with self.lock,self.db:
            self.db.execute("UPDATE jobs SET status='interrupted', stage='Service restarted; inputs were cleared', error='The previous process stopped before completion. Review and resubmit with a new request key.', updated=? WHERE status IN ('queued','running')",(time.time(),))
    def expired(self,hours):
        with self.lock,self.db:self.db.execute("DELETE FROM jobs WHERE updated<? AND status NOT IN ('queued','running')",(time.time()-hours*3600,))
    def close(self):self.db.close()

def public(row,include_result=False):
    answer={k:row[k] for k in ['id','case_id','status','stage','created','updated','error']}
    if row['result']:answer['predicted_class']=json.loads(row['result'])['predicted_class']
    if include_result and row['result']:answer['result']=json.loads(row['result'])
    return answer
