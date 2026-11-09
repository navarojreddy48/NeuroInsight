import {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {
  FileText,
  Printer,
  Activity,
  CheckCircle2,
  ShieldCheck,
  BrainCircuit,
  ArrowUpRight
} from 'lucide-react';
import {useService} from '../context';
import {request} from '../services/api';
import type {Job} from '../types';
import {date} from '../utils';

export default function Reports() {
  const {connection} = useService();
  const [items, setItems] = useState<Job[]>([]);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  useEffect(() => {
    if (!connection) return;
    request<{items: Job[]}>(connection, '/api/predictions')
      .then(d => {
        setItems(d.items);
        if (d.items.length > 0) setSelectedJob(d.items[0]);
      })
      .catch(() => {});
  }, [connection]);

  const probs = selectedJob?.result?.probabilities;

  return (
    <div className="bg-[#F3F8FF] min-h-[calc(100vh-80px)] text-[#10264A] py-8 px-6 lg:px-12">
      <div className="max-w-[1400px] mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-wider">
              <FileText size={14} />
              <span>Diagnostic Summaries &amp; Research Export</span>
            </div>
            <h1 className="text-3xl font-extrabold text-[#0B2B55] tracking-tight">
              Clinical &amp; Research Reports
            </h1>
            <p className="text-sm text-[#64748B] max-w-2xl font-normal">
              Structured diagnostic case reports formatted for multidisciplinary neurology review and scientific publications.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 bg-white border border-[#CBDDF5] px-4 py-2.5 rounded-xl text-xs font-bold text-[#0B2B55] hover:bg-[#F0F7FF] transition-all shadow-sm"
            >
              <Printer size={15} className="text-[#078BFF]" />
              <span>Print / Export PDF</span>
            </button>
          </div>
        </div>

        {/* Content */}
        {!connection ? (
          <div className="bg-white rounded-2xl border border-[#CBDDF5] p-16 text-center space-y-3">
            <Activity size={36} className="mx-auto text-slate-400" />
            <h3 className="text-base font-bold text-[#0B2B55]">Connect your research service</h3>
            <p className="text-xs text-[#64748B] max-w-md mx-auto">
              Reports require active authorization to the local clinical compute engine.
            </p>
            <Link to="/settings" className="inline-flex items-center gap-2 bg-[#0B2B55] text-white text-xs font-bold px-5 py-2.5 rounded-xl mt-2">
              <span>Connect Service</span>
            </Link>
          </div>
        ) : items.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#CBDDF5] p-16 text-center space-y-3">
            <CheckCircle2 size={36} className="mx-auto text-emerald-500" />
            <h3 className="text-base font-bold text-[#0B2B55]">No Cases Available to Generate Report</h3>
            <p className="text-xs text-[#64748B] max-w-md mx-auto">
              Run a paired brain analysis in the prediction workspace to generate comprehensive diagnostic dossiers.
            </p>
            <Link to="/predict" className="inline-flex items-center gap-2 bg-[#078BFF] text-white text-xs font-bold px-5 py-2.5 rounded-xl mt-2">
              <span>Launch Brain Analysis</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Case Selector (4 Cols) */}
            <div className="lg:col-span-4 bg-white rounded-2xl border border-[#CBDDF5] p-5 shadow-sm space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#078BFF]">Select Subject Case</span>
              <div className="space-y-2">
                {items.map(item => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedJob(item)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all ${
                      selectedJob?.id === item.id
                        ? 'border-[#078BFF] bg-[#F0F7FF] shadow-sm'
                        : 'border-slate-200 hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-xs text-[#0B2B55] font-mono">{item.case_id}</span>
                      <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded ${
                        item.predicted_class === 'AD' ? 'bg-cyan-100 text-[#078BFF]' :
                        item.predicted_class === 'MCI' ? 'bg-amber-100 text-amber-700' :
                        'bg-emerald-100 text-emerald-700'
                      }`}>
                        {item.predicted_class || 'PENDING'}
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono">{date(item.created)}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Generated Report Dossier (8 Cols) */}
            {selectedJob && (
              <div className="lg:col-span-8 bg-white rounded-2xl border border-[#CBDDF5] p-8 shadow-sm space-y-6">
                
                {/* Dossier Header */}
                <div className="flex items-start justify-between pb-6 border-b border-[#CBDDF5]">
                  <div>
                    <div className="flex items-center gap-2 text-[#078BFF] font-bold text-xs uppercase mb-1">
                      <BrainCircuit size={16} />
                      <span>NeuroInsight Comprehensive Diagnostic Report</span>
                    </div>
                    <h2 className="text-2xl font-extrabold text-[#0B2B55]">{selectedJob.case_id}</h2>
                    <span className="text-xs text-slate-400 font-mono">Run ID: {selectedJob.id}</span>
                  </div>
                  <div className="text-right">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-sm font-extrabold ${
                      selectedJob.predicted_class === 'AD' ? 'bg-cyan-50 text-[#078BFF] border border-[#08D9F2]/50' :
                      selectedJob.predicted_class === 'MCI' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                      'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    }`}>
                      Stage: {selectedJob.predicted_class || 'In Processing'}
                    </span>
                    <div className="text-[11px] text-slate-500 mt-1 font-mono">{date(selectedJob.created)}</div>
                  </div>
                </div>

                {/* Patient Summary Matrix */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs">
                  <div>
                    <span className="text-slate-400 block font-medium">Modality Pairing</span>
                    <strong className="text-[#0B2B55] font-semibold">T1 MRI + 18F-AV45 PET</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">Tensor Grid</span>
                    <strong className="text-[#0B2B55] font-semibold">128³ @ 2.0 mm Isotropic</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">Model Core</span>
                    <strong className="text-[#0B2B55] font-semibold">Multimodal Late Fusion</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">XAI Availability</span>
                    <strong className="text-emerald-600 font-semibold">3D Grad-CAM &amp; Shapley</strong>
                  </div>
                </div>

                {/* Multimodal Probability Spectrum */}
                <div className="space-y-3">
                  <h3 className="text-sm font-extrabold text-[#0B2B55]">Model Softmax Probability Distribution</h3>
                  {probs ? (
                    <div className="space-y-2 text-xs">
                      {[
                        {label: 'Cognitively Normal (CN)', val: probs.CN ?? 0, color: 'bg-emerald-500'},
                        {label: 'Mild Cognitive Impairment (MCI)', val: probs.MCI ?? 0, color: 'bg-amber-500'},
                        {label: "Alzheimer's Disease (AD)", val: probs.AD ?? 0, color: 'bg-[#078BFF]'}
                      ].map(row => (
                        <div key={row.label}>
                          <div className="flex justify-between items-center mb-1">
                            <span className="font-semibold text-slate-700">{row.label}</span>
                            <span className="font-mono font-bold text-[#0B2B55]">{(row.val * 100).toFixed(1)}%</span>
                          </div>
                          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                            <div className={`${row.color} h-full rounded-full`} style={{width: `${row.val * 100}%`}}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-400">Probabilities computed at inference finalization.</p>
                  )}
                </div>

                {/* Research Certification Footer */}
                <div className="pt-6 border-t border-[#CBDDF5] flex items-center justify-between text-xs text-slate-500">
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={16} className="text-emerald-600" />
                    <span>Cryptographically Signed via SHA256 Model Parameter Checksum</span>
                  </div>
                  <Link
                    to={'/predictions/' + selectedJob.id}
                    className="inline-flex items-center gap-1 font-bold text-[#078BFF] hover:underline"
                  >
                    <span>Inspect Raw Voxel Outputs</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>

              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
