import {Link} from 'react-router-dom';
import {ArrowLeft, Printer, Download, Sparkles, CheckCircle2, AlertCircle} from 'lucide-react';
import type {Job} from '../../types';

interface ResultHeaderProps {
  job: Job;
  onPrint: () => void;
  onDownloadReport: () => void;
}

export default function ResultHeader({job, onPrint, onDownloadReport}: ResultHeaderProps) {
  const isCompleted = job.status === 'completed';
  const createdDate = job.created ? new Date(job.created * 1000).toLocaleString() : 'Recent Analysis';

  return (
    <div className="space-y-4">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500">
        <Link to="/dashboard" className="hover:text-[#078BFF] transition-colors">
          Dashboard
        </Link>
        <span className="text-slate-300">/</span>
        <Link to="/predict" className="hover:text-[#078BFF] transition-colors">
          Brain Analysis
        </Link>
        <span className="text-slate-300">/</span>
        <span className="font-bold text-[#142B4E]">Prediction Results</span>
      </nav>

      {/* Main Header Card */}
      <div className="bg-white rounded-2xl border border-[#DFE9F5] p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2B55] tracking-tight">
              Prediction Results &amp; Explainability
            </h1>
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-bold ${
                isCompleted
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-rose-50 text-rose-700 border border-rose-200'
              }`}
            >
              {isCompleted ? <CheckCircle2 size={13} /> : <AlertCircle size={13} />}
              <span className="capitalize">{job.status}</span>
            </span>
          </div>

          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
            Detailed AI-generated assessment with multimodal analysis and interpretable prediction insights.
          </p>

          {/* Subject & Analysis Identifiers */}
          <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
            <div className="flex items-center gap-1.5 text-slate-600 bg-[#F3F7FD] px-3 py-1 rounded-lg border border-[#DFE9F5]">
              <span className="font-semibold text-slate-400">Subject ID:</span>
              <span className="font-bold font-mono text-[#0B2B55]">{job.case_id}</span>
            </div>

            <div className="flex items-center gap-1.5 text-slate-600 bg-[#F3F7FD] px-3 py-1 rounded-lg border border-[#DFE9F5]">
              <span className="font-semibold text-slate-400">Analysis ID:</span>
              <span className="font-mono text-slate-700 truncate max-w-[130px] sm:max-w-none" title={job.id}>
                {job.id}
              </span>
            </div>

            <div className="text-slate-400 text-[11px]">
              {createdDate}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-xs font-bold text-slate-700 shadow-2xs transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to History</span>
          </Link>

          <button
            type="button"
            onClick={onDownloadReport}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-xs font-bold text-slate-700 shadow-2xs transition-colors cursor-pointer"
            title="Download JSON Research Report"
          >
            <Download size={14} />
            <span>Export Report</span>
          </button>

          <button
            type="button"
            onClick={onPrint}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#078BFF] hover:bg-[#0672d4] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
          >
            <Printer size={14} />
            <span>Print Report</span>
          </button>

          <Link
            to="/predict"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#06152F] hover:bg-[#0B2B55] text-white text-xs font-bold shadow-xs transition-colors"
          >
            <Sparkles size={14} className="text-[#08D9F2]" />
            <span>New Analysis</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

