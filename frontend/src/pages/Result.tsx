import {useEffect, useState} from 'react';
import {Link, useParams} from 'react-router-dom';
import {Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis} from 'recharts';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  FileSearch,
  LoaderCircle,
  RefreshCw,
  ScanLine,
  BrainCircuit,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import {useService} from '../context';
import {download, request, validateResult} from '../services/api';
import type {Job} from '../types';
import {classNames, date} from '../utils';
import Notice from '../components/Notice';
import Artifacts from '../components/Artifacts';

export default function Result() {
  const {id} = useParams();
  const {connection} = useService();
  const [job, setJob] = useState<Job | null>(null);
  const [error, setError] = useState('');
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    setJob(null);
    if (!connection || !id) return;
    let active = true;
    let timer: ReturnType<typeof setTimeout>;
    const abort = new AbortController();

    async function poll() {
      try {
        const d = await request<Job>(connection!, '/api/predictions/' + id, abort.signal);
        validateResult(d);
        if (!active) return;
        setJob(d);
        setError('');
        if (['queued', 'running'].includes(d.status)) {
          timer = setTimeout(() => void poll(), 2000);
        }
      } catch (e) {
        if (active) setError((e as Error).message);
      }
    }

    void poll();
    return () => {
      active = false;
      abort.abort();
      clearTimeout(timer);
    };
  }, [connection, id, refresh]);

  if (!connection) {
    return (
      <div className="p-8 lg:p-12 max-w-[1200px] mx-auto space-y-6">
        <Notice>
          <Link to="/settings" className="font-bold underline text-[#078BFF]">
            Connect the research service
          </Link>{' '}
          to retrieve this job. No patient records are cached in this web session.
        </Notice>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 lg:p-12 max-w-[1200px] mx-auto space-y-6">
        <Notice tone="error">{error}</Notice>
        <div className="flex items-center gap-4">
          <button
            className="inline-flex items-center gap-2 bg-white border border-[#CBDDF5] px-4 py-2.5 rounded-xl text-xs font-bold text-[#0B2B55] hover:bg-slate-50 shadow-sm"
            onClick={() => setRefresh(n => n + 1)}
          >
            <RefreshCw size={15} />
            <span>Retry Status Check</span>
          </button>
          <Link to="/dashboard" className="text-xs font-bold text-[#078BFF] hover:underline">
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="p-16 text-center space-y-4">
        <LoaderCircle size={36} className="animate-spin text-[#078BFF] mx-auto" />
        <h3 className="text-sm font-bold text-[#0B2B55]">Retrieving Research Job…</h3>
        <p className="text-xs text-[#64748B]">Verifying cryptographic hashes and loading multimodal model artifacts.</p>
      </div>
    );
  }

  const r = job.result;

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1400px] mx-auto text-[#10264A]">
      {/* Navigation Breadcrumb */}
      <div className="flex items-center justify-between">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#64748B] hover:text-[#078BFF] transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Back to Dashboard</span>
        </Link>

        <span
          className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider ${
            job.status === 'completed'
              ? 'bg-emerald-100 text-emerald-700 border border-emerald-300'
              : job.status === 'running'
              ? 'bg-blue-100 text-[#078BFF] border border-blue-300 animate-pulse'
              : 'bg-rose-100 text-rose-700 border border-rose-300'
          }`}
        >
          {job.status}
        </span>
      </div>

      {/* HEADER BANNER */}
      <div className="bg-gradient-to-r from-[#06152F] via-[#0B2B55] to-[#06152F] rounded-2xl p-7 text-white shadow-md relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5 relative z-10">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#08D9F2] uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-[#08D9F2] animate-pulse"></span>
            <span>{job.status === 'completed' ? 'Research Result Verified' : 'Inference Worker Active'}</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-white">
            {job.status === 'completed'
              ? 'Multimodal Classification & Explainability'
              : ['queued', 'running'].includes(job.status)
              ? 'Inference Job in Progress…'
              : 'Analysis Process Interrupted'}
          </h1>
          <p className="text-xs text-slate-300">
            Case Reference <span className="font-mono text-white font-bold">{job.case_id}</span> · Job ID{' '}
            <span className="font-mono text-slate-300">{job.id}</span> · Completed {date(job.updated)}
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-3">
          {job.status === 'completed' && r && (
            <button
              onClick={() => download(job, `NeuroInsight_${job.id}.json`)}
              className="inline-flex items-center gap-2 bg-[#08D9F2] hover:bg-[#078BFF] text-[#06152F] hover:text-white font-extrabold text-xs px-5 py-2.5 rounded-xl shadow-md transition-all"
            >
              <Download size={15} />
              <span>Export Report (.json)</span>
            </button>
          )}
        </div>
      </div>

      {/* PROCESSING STATE */}
      {['queued', 'running'].includes(job.status) ? (
        <div className="bg-white rounded-2xl p-12 border border-[#CBDDF5] text-center space-y-4 shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-[#E2EEFE] text-[#078BFF] flex items-center justify-center mx-auto shadow-md">
            <ScanLine size={32} className="animate-pulse" />
          </div>
          <h2 className="text-lg font-extrabold text-[#0B2B55]">{job.stage}</h2>
          <p className="text-xs text-[#64748B] max-w-md mx-auto leading-relaxed">
            Local 3D CNN inference worker is processing volumetric tensors. You may leave this tab open; results will update automatically.
          </p>
        </div>
      ) : job.status !== 'completed' || !r ? (
        <div className="bg-white rounded-2xl p-10 border border-rose-200 text-center space-y-4 shadow-sm">
          <Notice tone="error">{job.error ?? 'No completed prediction is available.'}</Notice>
          <Link
            to="/predict"
            className="inline-flex items-center gap-2 bg-[#078BFF] text-white text-xs font-bold px-6 py-3 rounded-xl shadow-md"
          >
            <span>Review Inputs and Start Again</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      ) : (
        <>
          {/* RESULTS 2-COLUMN GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Panel 1: Probability Scores (7 cols) */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-7 border border-[#CBDDF5] shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="text-[11px] font-bold text-[#078BFF] uppercase tracking-wider block">
                    Highest Model Probability
                  </span>
                  <div className="flex items-baseline gap-3 mt-1">
                    <span className="text-3xl font-extrabold text-[#0B2B55]">
                      {classNames[r.predicted_class]}
                    </span>
                    <span className="text-lg font-bold font-mono text-[#078BFF] bg-[#F3F8FF] px-3 py-0.5 rounded-lg border border-[#CBDDF5]">
                      {r.predicted_class}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-bold text-[#64748B] uppercase block">Model Confidence</span>
                  <span className="text-2xl font-extrabold font-mono text-[#0B2B55]">
                    {(r.probabilities[r.predicted_class] * 100).toFixed(1)}%
                  </span>
                </div>
              </div>

              {/* Horizontal Bar Chart */}
              <div className="space-y-1">
                <div className="text-xs font-bold text-[#10264A] uppercase tracking-wider mb-2">
                  Trimodal Softmax Probability Distribution
                </div>
                <div className="h-44 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={([ 'CN', 'MCI', 'AD' ] as const).map(k => ({
                        name: k,
                        label: classNames[k],
                        score: Number((100 * r.probabilities[k]).toFixed(2))
                      }))}
                      layout="vertical"
                      margin={{top: 5, right: 30, bottom: 5, left: 10}}
                    >
                      <CartesianGrid strokeDasharray="3 4" horizontal={false} stroke="#CBDDF5" />
                      <XAxis
                        type="number"
                        domain={[0, 100]}
                        tickFormatter={n => n + '%'}
                        tick={{fontSize: 11, fill: '#64748B'}}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        type="category"
                        dataKey="name"
                        axisLine={false}
                        tickLine={false}
                        width={40}
                        tick={{fontSize: 12, fontWeight: 700, fill: '#0B2B55'}}
                      />
                      <Tooltip
                        formatter={v => [Number(v).toFixed(2) + '%', 'Probability']}
                        contentStyle={{
                          backgroundColor: '#06152F',
                          borderColor: '#08D9F2',
                          borderRadius: '12px',
                          color: '#fff',
                          fontSize: '12px'
                        }}
                      />
                      <Bar dataKey="score" fill="#078BFF" radius={[0, 6, 6, 0]} barSize={22} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* 3 Metric Pills */}
              <div className="grid grid-cols-3 gap-3 pt-2">
                {(['CN', 'MCI', 'AD'] as const).map(k => (
                  <div
                    key={k}
                    className={`p-3 rounded-xl border text-center ${
                      k === r.predicted_class
                        ? 'bg-[#E2EEFE] border-[#078BFF] text-[#0B2B55]'
                        : 'bg-[#F8FAFC] border-slate-200 text-slate-600'
                    }`}
                  >
                    <div className="text-[11px] font-bold uppercase">{k}</div>
                    <div className="text-lg font-extrabold font-mono mt-0.5">
                      {(r.probabilities[k] * 100).toFixed(2)}%
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-[11px] text-[#64748B] leading-relaxed">
                * Uncalibrated outputs are model confidence estimates and do not represent the clinical probability of disease progression.
              </p>
            </div>

            {/* Panel 2: Validation Trail & Model Telemetry (5 cols) */}
            <div className="lg:col-span-5 bg-white rounded-2xl p-7 border border-[#CBDDF5] shadow-sm space-y-5">
              <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
                <FileSearch size={20} className="text-[#078BFF]" />
                <h3 className="text-base font-extrabold text-[#0B2B55]">Validation Trail</h3>
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-[#64748B] font-medium">Prediction Job ID</span>
                  <span className="font-mono font-bold text-[#0B2B55] truncate max-w-[200px]">{job.id}</span>
                </div>

                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-[#64748B] font-medium">Model Architecture</span>
                  <span className="font-semibold text-[#0B2B55]">Frozen Multimodal 3D CNN</span>
                </div>

                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-[#64748B] font-medium">Model Parameters</span>
                  <span className="font-mono font-bold text-[#078BFF]">14,787,489</span>
                </div>

                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-[#64748B] font-medium">Model Weights SHA256</span>
                  <span className="font-mono text-[10px] text-slate-500 truncate max-w-[180px]">
                    {r.model_sha256}
                  </span>
                </div>

                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-[#64748B] font-medium">Missing Clinical Fields</span>
                  <span className="font-semibold text-slate-700">
                    {r.missing_clinical_fields.length ? r.missing_clinical_fields.join(', ') : 'None (Full vector)'}
                  </span>
                </div>

                <div className="flex justify-between py-1.5">
                  <span className="text-[#64748B] font-medium">Input Validation</span>
                  <span className="font-bold text-emerald-600 flex items-center gap-1">
                    <CheckCircle2 size={14} /> Passed
                  </span>
                </div>
              </div>

              <button
                onClick={() => download(job, `NeuroInsight_${job.id}.json`)}
                className="w-full bg-[#F3F8FF] hover:bg-[#E2EEFE] border border-[#CBDDF5] text-[#078BFF] font-bold text-xs py-3 rounded-xl transition-all flex items-center justify-center gap-2 mt-2"
              >
                <Download size={15} />
                <span>Download Full Provenance Report (.json)</span>
              </button>
            </div>
          </div>

          {/* RESEARCH WARNING NOTICE */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-[#E2EEFE] to-[#F3F8FF] border border-[#BFD9FC] text-xs text-[#0B2B55] leading-relaxed">
            <strong className="font-extrabold text-[#0B2B55]">Research Context:</strong> Clinical cognitive assessments have diagnostic dependence. The multimodal model was evaluated on a balanced research cohort and is intended for scientific investigation, not diagnostic decision-making.
          </div>

          {/* EXPLAINABILITY ARTIFACTS: 3D GRAD-CAM & CLINICAL SHAPLEY */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-[#CBDDF5] shadow-sm flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-[#078BFF] uppercase tracking-wider block">Explainable AI</span>
                <h3 className="text-lg font-extrabold text-[#0B2B55] mt-0.5">
                  Visual Interpretability &amp; Attributions
                </h3>
                <p className="text-xs text-[#64748B] mt-1 max-w-2xl">
                  {r.explanations?.status === 'generated_for_current_case'
                    ? '3D Grad-CAM (multi-plane MRI and PET overlays) and grouped Clinical Shapley attributions were generated dynamically for this prediction target.'
                    : r.explanations?.status === 'failed'
                    ? r.explanations.message
                    : 'Grad-CAM explanations were not requested for this job.'}
                </p>
              </div>

              <Link
                to="/research"
                className="text-xs font-bold text-[#078BFF] hover:underline shrink-0 hidden sm:inline-flex items-center gap-1"
              >
                <span>Methodology</span>
                <ChevronRight size={14} />
              </Link>
            </div>

            {/* Render Authenticated Artifacts Gallery */}
            <Artifacts jobId={job.id} eai={r.explanations?.status === 'generated_for_current_case'} />
          </div>

          {/* PROVENANCE JSON DROPDOWN */}
          <details className="bg-white rounded-2xl border border-[#CBDDF5] p-5 shadow-sm text-xs group">
            <summary className="font-bold text-[#0B2B55] cursor-pointer flex items-center justify-between">
              <span>View Cryptographic Input Provenance &amp; Preprocessing Details</span>
              <span className="text-slate-400 group-open:rotate-180 transition-transform">▼</span>
            </summary>
            <pre className="mt-4 p-4 rounded-xl bg-slate-900 text-slate-200 overflow-x-auto text-[11px] font-mono leading-relaxed">
              {JSON.stringify({input_sha256: r.input_sha256, preparation: r.preparation}, null, 2)}
            </pre>
          </details>

          {/* ACTION BUTTONS */}
          <div className="flex items-center justify-center gap-4 pt-4 pb-12">
            <Link
              to="/predict"
              className="inline-flex items-center gap-2 bg-[#078BFF] hover:bg-[#0670D1] text-white font-bold text-xs px-6 py-3 rounded-xl shadow-md transition-all"
            >
              <span>Start New Analysis Case</span>
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 font-bold text-xs px-6 py-3 rounded-xl shadow-sm transition-all"
            >
              <span>Return to Dashboard</span>
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
