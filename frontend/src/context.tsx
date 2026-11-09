import {createContext,useContext,useState} from 'react';
import type {ReactNode} from 'react';
import type {Connection} from './types';

const SESSION_KEY='neuro_tab_session';

function loadSession():Connection|null{
  try{
    if (typeof window === 'undefined') return null;
    const raw = window.sessionStorage.getItem(SESSION_KEY) || window.localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  }catch{
    return null;
  }
}

const Context=createContext<{connection:Connection|null;setConnection:(v:Connection|null)=>void}>({connection:null,setConnection:()=>{}});

export function ServiceProvider({children}:{children:ReactNode}){
  const [connection,setConnectionState]=useState<Connection|null>(loadSession);
  const setConnection=(v:Connection|null)=>{
    setConnectionState(v);
    try{
      if(typeof window !== 'undefined'){
        if(v){
          window.sessionStorage.setItem(SESSION_KEY,JSON.stringify(v));
          window.localStorage.setItem(SESSION_KEY,JSON.stringify(v));
        }else{
          window.sessionStorage.removeItem(SESSION_KEY);
          window.localStorage.removeItem(SESSION_KEY);
        }
      }
    }catch{
      // storage unavailable
    }
  };
  return <Context.Provider value={{connection,setConnection}}>{children}</Context.Provider>;
}

export const useService=()=>useContext(Context);
