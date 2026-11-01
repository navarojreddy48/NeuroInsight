import {createContext,useContext,useState} from 'react';
import type {ReactNode} from 'react';
import type {Connection} from './types';
const Context=createContext<{connection:Connection|null;setConnection:(v:Connection|null)=>void}>({connection:null,setConnection:()=>{}});
export function ServiceProvider({children}:{children:ReactNode}){const [connection,setConnection]=useState<Connection|null>(null);return <Context.Provider value={{connection,setConnection}}>{children}</Context.Provider>;}
export const useService=()=>useContext(Context);
