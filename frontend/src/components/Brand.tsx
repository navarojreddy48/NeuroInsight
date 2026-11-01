import {BrainCircuit} from 'lucide-react';
import {Link} from 'react-router-dom';
export default function Brand(){return <Link to="/" className="brand" aria-label="NeuroInsight home"><span className="brand-mark"><BrainCircuit size={27} strokeWidth={1.6}/></span><span>NeuroInsight<small>MULTIMODAL RESEARCH</small></span></Link>;}
