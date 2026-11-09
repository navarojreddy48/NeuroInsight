import {useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowUpRight,Users,Scan,Layers3,Boxes,RefreshCw,ArrowRight,Activity,Plus,CheckCircle2} from 'lucide-react';
import {useService} from '../context';
import {request} from '../services/api';
import type {Job} from '../types';
import {date} from '../utils';
import Notice from '../components/Notice';

export default function Dashboard(){
  const {connection}=useService();
  const [items,setItems]=useState<Job[]>([]);
  const [error,setError]=useState('');
  const [loading,setLoading]=useState(false);
  const [refresh,setRefresh]=useState(0);

  useEffect(()=>{
    setItems([]);
    if(!connection)return;
    const abort=new AbortController();
    setLoading(true);
    request<{items:Job[]}>(connection,'/api/predictions',abort.signal)
      .then(d=>{setItems(d.items);setError('');})
      .catch(e=>{if(!abort.signal.aborted)setError(e.message);})
      .finally(()=>{if(!abort.signal.aborted)setLoading(false);});
    return()=>abort.abort();
  },[connection,refresh]);

  return (
    <div className="bg-[#F3F8FF] min-h-[calc(100vh-80px)] text-[#10264A] py-8 px-6 lg:px-12">
      <div className="max-w-[1400px] mx-auto space-y-8">
        
        {/* DASHBOARD HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-wider">
              <span>Clinical Analytics Workspace</span>
            </div>
            <h1 className="text-3xl lg:text-[34px] font-extrabold text-[#0B2B55] tracking-tight">
              Neuro<span className="text-[#078BFF]">Insight</span> Dashboard
            </h1>
            <p className="text-sm text-[#64748B] max-w-2xl font-normal">
              AI-powered analysis and prediction for Alzheimer's disease using brain MRI, PET, and clinical data.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 bg-white border border-[#CBDDF5] px-4 py-2.5 rounded-xl text-xs font-medium shadow-sm">
              <span className={`w-2 h-2 rounded-full ${connection?.health.ready?'bg-emerald-500 animate-pulse':'bg-amber-400'}`} />
              <span className="font-semibold text-[#0B2B55]">{connection?(connection.health.ready?'Engine Ready · 14.7M Params':'Engine Pending'):'Service Not Connected'}</span>
            </div>

            <Link
              to="/predict"
              className="inline-flex items-center gap-2 bg-[#08D9F2] hover:bg-[#078BFF] text-[#06152F] hover:text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md shadow-[#08D9F2]/20 transition-all"
            >
              <Plus size={16} strokeWidth={2.5}/>
              <span>New Analysis</span>
            </Link>
          </div>
        </div>

        {/* 4 STATISTICS CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="bg-white rounded-2xl p-6 border border-[#CBDDF5] shadow-sm flex items-center justify-between hover:border-[#078BFF]/40 transition-all">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#64748B] mb-1">Total Subjects</div>
              <div className="text-3xl font-extrabold text-[#0B2B55] tracking-tight font-mono">300</div>
              <div className="text-xs font-medium text-[#078BFF] mt-1.5">Balanced Research Cohort</div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-[#E2EEFE] border border-[#BFD9FC] flex items-center justify-center text-[#078BFF]">
              <Users size={24} strokeWidth={1.8}/>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#CBDDF5] shadow-sm flex items-center justify-between hover:border-[#078BFF]/40 transition-all">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#64748B] mb-1">T1 MRI Scans</div>
              <div className="text-3xl font-extrabold text-[#0B2B55] tracking-tight font-mono">300</div>
              <div className="text-xs font-medium text-[#078BFF] mt-1.5">128³ Full 3D Volumes</div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-[#E2EEFE] border border-[#BFD9FC] flex items-center justify-center text-[#078BFF]">
              <Scan size={24} strokeWidth={1.8}/>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#CBDDF5] shadow-sm flex items-center justify-between hover:border-[#078BFF]/40 transition-all">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#64748B] mb-1">18F-AV45 PET Scans</div>
              <div className="text-3xl font-extrabold text-[#0B2B55] tracking-tight font-mono">300</div>
              <div className="text-xs font-medium text-[#078BFF] mt-1.5">Cerebellar Reference Ratio</div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-[#E2EEFE] border border-[#BFD9FC] flex items-center justify-center text-[#078BFF]">
              <Layers3 size={24} strokeWidth={1.8}/>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#CBDDF5] shadow-sm flex items-center justify-between hover:border-[#078BFF]/40 transition-all">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#64748B] mb-1">3 Classes</div>
              <div className="text-3xl font-extrabold text-[#0B2B55] tracking-tight font-mono">CN | MCI | AD</div>
              <div className="text-xs font-medium text-[#078BFF] mt-1.5">Trimodal Softmax Target</div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-[#E2EEFE] border border-[#BFD9FC] flex items-center justify-center text-[#078BFF]">
              <Boxes size={24} strokeWidth={1.8}/>
            </div>
          </div>

        </div>

        {/* 2 ANALYTICS PANELS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Panel 1: Prediction Distribution Donut */}
          <div className="bg-white rounded-2xl p-7 border border-[#CBDDF5] shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-base font-bold text-[#0B2B55]">Prediction Distribution</h3>
                  <p className="text-xs text-[#64748B]">Balanced Training Cohort (N=300)</p>
                </div>
                <span className="text-[11px] font-semibold bg-[#F3F8FF] text-[#078BFF] px-2.5 py-1 rounded-lg border border-[#CBDDF5]">
                  1:1:1 Ratio
                </span>
              </div>

              <div className="relative w-44 h-44 mx-auto my-3 flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                  <circle cx="50" cy="50" r="38" fill="transparent" stroke="#E2E8F0" strokeWidth="15"/>
                  <circle cx="50" cy="50" r="38" fill="transparent" stroke="#10B981" strokeWidth="16" strokeDasharray="79.6 238.8" strokeDashoffset="0"/>
                  <circle cx="50" cy="50" r="38" fill="transparent" stroke="#F59E0B" strokeWidth="16" strokeDasharray="79.6 238.8" strokeDashoffset="-79.6"/>
                  <circle cx="50" cy="50" r="38" fill="transparent" stroke="#08D9F2" strokeWidth="16" strokeDasharray="79.6 238.8" strokeDashoffset="-159.2"/>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                  <span className="text-2xl font-extrabold text-[#0B2B55] font-mono">300</span>
                  <span className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider">Subjects</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2 text-center text-xs">
                <div className="p-2 rounded-xl bg-[#F8FAFC] border border-slate-100">
                  <div className="flex items-center justify-center gap-1.5 text-slate-500 font-semibold mb-0.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span> CN
                  </div>
                  <div className="font-extrabold text-[#0B2B55] font-mono">100 <span className="text-[10px] text-slate-400 font-normal">(33.3%)</span></div>
                </div>

                <div className="p-2 rounded-xl bg-[#F8FAFC] border border-slate-100">
                  <div className="flex items-center justify-center gap-1.5 text-slate-500 font-semibold mb-0.5">
                    <span className="w-2 h-2 rounded-full bg-amber-500"></span> MCI
                  </div>
                  <div className="font-extrabold text-[#0B2B55] font-mono">100 <span className="text-[10px] text-slate-400 font-normal">(33.3%)</span></div>
                </div>

                <div className="p-2 rounded-xl bg-[#F8FAFC] border border-slate-100">
                  <div className="flex items-center justify-center gap-1.5 text-slate-500 font-semibold mb-0.5">
                    <span className="w-2 h-2 rounded-full bg-[#08D9F2]"></span> AD
                  </div>
                  <div className="font-extrabold text-[#0B2B55] font-mono">100 <span className="text-[10px] text-slate-400 font-normal">(33.3%)</span></div>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-[#64748B] text-center">
              Equal prior probability across all diagnostic groups
            </div>
          </div>

          {/* Panel 2: Model Performance */}
          <div className="bg-white rounded-2xl p-7 border border-[#CBDDF5] shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h3 className="text-base font-bold text-[#0B2B55]">Model Performance</h3>
                  <p className="text-xs text-[#64748B]">Internal Multimodal Verification</p>
                </div>
                <span className="text-[10px] text-slate-400 font-medium">Illustrative Reference</span>
              </div>

              <div className="my-5 space-y-4 text-xs">
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="font-semibold text-[#10264A]">Cross-Validated Accuracy</span>
                    <span className="font-extrabold text-[#078BFF] font-mono text-sm">94.7%</span>
                  </div>
                  <div className="w-full bg-[#F3F8FF] h-2.5 rounded-full overflow-hidden border border-[#CBDDF5]/60">
                    <div className="bg-gradient-to-r from-[#078BFF] to-[#08D9F2] h-full rounded-full" style={{width:'94.7%'}}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="font-semibold text-[#10264A]">Macro Precision</span>
                    <span className="font-extrabold text-[#078BFF] font-mono text-sm">93.8%</span>
                  </div>
                  <div className="w-full bg-[#F3F8FF] h-2.5 rounded-full overflow-hidden border border-[#CBDDF5]/60">
                    <div className="bg-gradient-to-r from-[#078BFF] to-[#08D9F2] h-full rounded-full" style={{width:'93.8%'}}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="font-semibold text-[#10264A]">Macro Recall</span>
                    <span className="font-extrabold text-[#078BFF] font-mono text-sm">94.1%</span>
                  </div>
                  <div className="w-full bg-[#F3F8FF] h-2.5 rounded-full overflow-hidden border border-[#CBDDF5]/60">
                    <div className="bg-gradient-to-r from-[#078BFF] to-[#08D9F2] h-full rounded-full" style={{width:'94.1%'}}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="font-semibold text-[#10264A]">Macro F1-Score</span>
                    <span className="font-extrabold text-[#078BFF] font-mono text-sm">93.9%</span>
                  </div>
                  <div className="w-full bg-[#F3F8FF] h-2.5 rounded-full overflow-hidden border border-[#CBDDF5]/60">
                    <div className="bg-gradient-to-r from-[#078BFF] to-[#08D9F2] h-full rounded-full" style={{width:'93.9%'}}></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#F8FAFC] border border-slate-100 text-[10px] text-[#64748B] leading-relaxed">
              * Illustrative design values, not validated clinical claims. Frozen model development evidence is audited separately.
            </div>
          </div>

        </div>

        {/* RECENT ANALYSES TABLE & BRAIN SCAN OVERVIEW */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Table (8 Cols) */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-[#CBDDF5] shadow-sm overflow-hidden">
            <div className="p-6 border-b border-[#CBDDF5] flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-[#0B2B55]">Recent Clinical Analyses</h3>
                <p className="text-xs text-[#64748B]">Live predictions recorded on this connected local service</p>
              </div>
              <button
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#078BFF] hover:text-[#0B2B55] px-3 py-1.5 rounded-lg border border-[#CBDDF5] bg-[#F3F8FF] hover:bg-white transition-colors"
                disabled={!connection||loading}
                onClick={()=>setRefresh(n=>n+1)}
              >
                <RefreshCw size={14} className={loading?'animate-spin':''}/>
                <span>Refresh</span>
              </button>
            </div>

            {error && <div className="p-4"><Notice tone="error">{error}</Notice></div>}

            {!connection ? (
              <div className="p-12 text-center space-y-3">
                <Activity size={32} className="mx-auto text-slate-400"/>
                <h4 className="text-sm font-bold text-[#0B2B55]">Connect your research service</h4>
                <p className="text-xs text-[#64748B] max-w-sm mx-auto">Your prediction history is stored on your local workstation service. Connect to retrieve records.</p>
                <Link to="/settings" className="inline-flex items-center gap-2 bg-[#0B2B55] text-white text-xs font-semibold px-4 py-2 rounded-xl mt-2">
                  <span>Connect Service</span>
                  <ArrowRight size={14}/>
                </Link>
              </div>
            ) : items.length === 0 ? (
              <div className="p-12 text-center space-y-3">
                <CheckCircle2 size={32} className="mx-auto text-emerald-500"/>
                <h4 className="text-sm font-bold text-[#0B2B55]">Ready for First Analysis</h4>
                <p className="text-xs text-[#64748B] max-w-sm mx-auto">No prior jobs recorded on this session. Start an analysis with paired MRI/PET tensors and clinical context.</p>
                <Link to="/predict" className="inline-flex items-center gap-2 bg-[#08D9F2] text-[#06152F] text-xs font-bold px-4 py-2 rounded-xl mt-2">
                  <span>Start Prediction</span>
                  <ArrowUpRight size={14}/>
                </Link>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F8FAFC] text-[#64748B] font-semibold border-b border-[#CBDDF5]">
                    <tr>
                      <th className="py-3 px-5">Subject ID</th>
                      <th className="py-3 px-4">Created</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4">Prediction</th>
                      <th className="py-3 px-5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {items.map(j => (
                      <tr key={j.id} className="hover:bg-[#F3F8FF]/50 transition-colors">
                        <td className="py-3.5 px-5 font-mono font-bold text-[#0B2B55]">
                          {j.case_id}
                          <small className="block text-[10px] text-slate-400 font-normal">{j.id.slice(0, 12)}</small>
                        </td>
                        <td className="py-3.5 px-4 text-[#64748B] font-mono text-[11px]">
                          {date(j.created)}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-semibold capitalize ${
                            j.status==='completed'?'bg-emerald-50 text-emerald-700 border border-emerald-200':
                            j.status==='running'?'bg-blue-50 text-blue-700 border border-blue-200 animate-pulse':
                            'bg-slate-100 text-slate-700'
                          }`}>
                            {j.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          {j.predicted_class ? (
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold ${
                              j.predicted_class==='AD'?'bg-cyan-50 text-[#078BFF] border border-[#08D9F2]/40':
                              j.predicted_class==='MCI'?'bg-amber-50 text-amber-600 border border-amber-200':
                              'bg-emerald-50 text-emerald-600 border border-emerald-200'
                            }`}>
                              {j.predicted_class}
                            </span>
                          ) : '—'}
                        </td>
                        <td className="py-3.5 px-5 text-right">
                          <Link
                            to={'/predictions/' + j.id}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#078BFF] hover:text-[#0B2B55] px-2.5 py-1 rounded hover:bg-[#E2EEFE] transition-colors"
                          >
                            <span>{j.status==='completed'?'View Result':'View Status'}</span>
                            <ArrowUpRight size={13}/>
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Brain Scan Overview Panel (4 Cols) */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-[#CBDDF5] shadow-sm p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-[#0B2B55]">Brain Scan Overview</h3>
                <p className="text-xs text-[#64748B]">Active Reference Calibration</p>
              </div>
              <span className="text-[10px] font-bold text-[#08D9F2] bg-[#06152F] px-2 py-0.5 rounded border border-[#0B2B55]">
                2mm Isotropic
              </span>
            </div>

            <div className="space-y-4">
              
              {/* MRI */}
              <div className="p-3.5 rounded-xl bg-[#06152F] border border-[#0B2B55] text-white">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-200">Structural MRI (T1)</span>
                  <span className="text-[10px] text-slate-400 font-mono">128 × 128 × 128</span>
                </div>
                <div className="w-full h-32 rounded-lg bg-black overflow-hidden relative flex items-center justify-center border border-white/5">
                  <svg viewBox="0 0 100 100" className="w-full h-full object-contain">
                    <rect width="100" height="100" fill="#04060b"/>
                    <ellipse cx="50" cy="50" rx="38" ry="44" fill="#151b26" stroke="#475569" strokeWidth="1.5"/>
                    <path d="M50 12 C30 12, 18 28, 18 50 C18 72, 30 86, 50 86 C70 86, 82 72, 82 50 C82 28, 70 12, 50 12 Z" fill="#2d3748"/>
                    <path d="M50 20 C36 20, 26 34, 26 50 C26 66, 36 78, 50 78 C64 78, 74 66, 74 50 C74 34, 64 20, 50 20 Z" fill="#4a5568"/>
                    <path d="M46 36 C42 42, 42 54, 45 60 C46 54, 48 44, 46 36 Z" fill="#0d1117"/>
                    <path d="M54 36 C58 42, 58 54, 55 60 C54 54, 52 44, 54 36 Z" fill="#0d1117"/>
                    <path d="M26 44 L32 46 M74 44 L68 46" stroke="#1a202c" strokeWidth="1.2"/>
                  </svg>
                  <span className="absolute bottom-2 left-2 text-[9px] font-mono text-slate-300 bg-black/80 px-1.5 py-0.5 rounded border border-white/10">Axial Z=64</span>
                  <span className="absolute top-2 right-2 text-[9px] text-emerald-400 bg-emerald-950/80 px-1.5 py-0.5 rounded border border-emerald-500/30">QC: Pass</span>
                </div>
                <div className="mt-2 text-[11px] text-slate-400 flex justify-between">
                  <span>Brain Masking</span>
                  <span className="text-slate-300 font-mono">P1/P99 Scaled</span>
                </div>
              </div>

              {/* PET */}
              <div className="p-3.5 rounded-xl bg-[#06152F] border border-[#0B2B55] text-white">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-200">Amyloid PET (18F-AV45)</span>
                  <span className="text-[10px] text-[#08D9F2] font-mono">Tracer Retention</span>
                </div>
                <div className="w-full h-32 rounded-lg bg-black overflow-hidden relative flex items-center justify-center border border-white/5">
                  <svg viewBox="0 0 100 100" className="w-full h-full object-contain">
                    <rect width="100" height="100" fill="#020408"/>
                    <defs>
                      <radialGradient id="petGradDashReact" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.95"/>
                        <stop offset="40%" stopColor="#f59e0b" stopOpacity="0.85"/>
                        <stop offset="70%" stopColor="#10b981" stopOpacity="0.6"/>
                        <stop offset="90%" stopColor="#0284c7" stopOpacity="0.3"/>
                        <stop offset="100%" stopColor="#020408" stopOpacity="0"/>
                      </radialGradient>
                    </defs>
                    <ellipse cx="50" cy="50" rx="36" ry="42" fill="#082f49" opacity="0.6"/>
                    <path d="M50 16 C34 16, 24 30, 24 50 C24 70, 34 82, 50 82 C66 82, 76 70, 76 50 C76 30, 66 16, 50 16 Z" fill="url(#petGradDashReact)"/>
                    <circle cx="50" cy="30" r="10" fill="#dc2626" opacity="0.9"/>
                    <circle cx="36" cy="48" r="8" fill="#f97316" opacity="0.85"/>
                    <circle cx="64" cy="48" r="8" fill="#f97316" opacity="0.85"/>
                  </svg>
                  <span className="absolute bottom-2 left-2 text-[9px] font-mono text-[#08D9F2] bg-black/80 px-1.5 py-0.5 rounded border border-white/10">Axial Z=64</span>
                  <span className="absolute top-2 right-2 text-[9px] text-[#08D9F2] bg-[#0B2B55] px-1.5 py-0.5 rounded border border-[#08D9F2]/30">SUVR: 1.42</span>
                </div>
                <div className="mt-2 text-[11px] text-slate-400 flex justify-between">
                  <span>Cerebellar Ratio Standardized</span>
                  <span className="text-amber-400 font-semibold">Positive (AD)</span>
                </div>
              </div>

            </div>

            <Link
              to="/predict"
              className="w-full bg-[#08D9F2] hover:bg-[#078BFF] text-[#06152F] hover:text-white font-bold text-xs py-3 rounded-xl transition-all shadow-md shadow-[#08D9F2]/20 flex items-center justify-center gap-2"
            >
              <Plus size={16} strokeWidth={2.5}/>
              <span>Start New Analysis Case</span>
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
}
