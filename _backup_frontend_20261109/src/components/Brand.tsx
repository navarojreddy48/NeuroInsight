import {BrainCircuit} from 'lucide-react';
import {Link} from 'react-router-dom';

export default function Brand(){
  return (
    <Link to="/" className="brand" aria-label="NeuroInsight home">
      <span className="brand-mark" style={{background: '#0B2B55', border: '1px solid rgba(8,217,242,0.4)', color: '#08D9F2'}}>
        <BrainCircuit size={26} strokeWidth={1.8} />
      </span>
      <span style={{letterSpacing: '-0.5px'}}>
        Neuro<span style={{color: '#08D9F2'}}>Insight</span>
        <small style={{color: '#64748B', letterSpacing: '1px', textTransform: 'uppercase', fontSize: '10px'}}>
          AI for Brain Health
        </small>
      </span>
    </Link>
  );
}
