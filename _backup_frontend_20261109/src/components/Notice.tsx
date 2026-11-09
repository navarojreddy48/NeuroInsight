import {Info,AlertCircle} from 'lucide-react';
import type {ReactNode} from 'react';
export default function Notice({children,tone='info'}:{children:ReactNode;tone?:'info'|'warning'|'error'}){return <div className={'notice '+tone} role={tone==='error'?'alert':undefined}>{tone==='info'?<Info size={20}/>:<AlertCircle size={20}/>}<div>{children}</div></div>;}
