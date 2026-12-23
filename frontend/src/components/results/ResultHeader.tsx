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
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[0.8125rem] text-ink-3">
        <Link to="/dashboard" className="hover:text-accent transition-colors">
          Dashboard
        </Link>
        <span className="text-ink-3">/</span>
        <Link to="/predict" className="hover:text-accent transition-colors">
          Brain Analysis
        </Link>
        <span className="text-ink-3">/</span>
        <span className="font-semibold text-ink">Prediction Results</span>
      </nav>

      {/* Main Header Card */}
      <div className="glass p-6 flex flex-col 2xl:flex-row 2xl:items-center justify-between gap-5">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="display text-3xl sm:text-4xl">
              Prediction Results &amp; Explainability
            </h1>
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[0.8125rem] font-semibold ${
                isCompleted
                  ? 'bg-cn/8 text-cn border border-cn/25'
                  : 'bg-rose-50 text-rose-700 border border-rose-200'
              }`}
            >
              {isCompleted ? <CheckCircle2 size={13} /> : <AlertCircle size={13} />}
              <span className="capitalize">{job.status}</span>
            </span>
          </div>

          <p className="text-[0.8125rem] sm:text-sm text-ink-3 leading-relaxed">
            Detailed AI-generated assessment with multimodal analysis and interpretable prediction insights.
          </p>

          {/* Subject & Analysis Identifiers */}
          <div className="flex flex-wrap items-center gap-3 pt-1 text-[0.8125rem]">
            <div className="flex items-center gap-1.5 text-ink-2 bg-white/45 px-3 py-1 rounded-lg border border-line">
              <span className="font-semibold text-ink-3">Subject ID:</span>
              <span className="font-semibold font-mono text-ink">{job.case_id}</span>
            </div>

            <div className="flex items-center gap-1.5 text-ink-2 bg-white/45 px-3 py-1 rounded-lg border border-line">
              <span className="font-semibold text-ink-3">Analysis ID:</span>
              <span className="font-mono text-ink-2 truncate max-w-[130px] sm:max-w-none" title={job.id}>
                {job.id}
              </span>
            </div>

            <div className="text-ink-3 text-[0.8125rem]">
              {createdDate}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link
            to="/dashboard"
            className="btn btn-glass !py-2 !px-4 !text-sm"
          >
            <ArrowLeft size={14} />
            <span>Back to History</span>
          </Link>

          <button
            type="button"
            onClick={onDownloadReport}
            className="btn btn-glass !py-2 !px-4 !text-sm"
            title="Download JSON Research Report"
          >
            <Download size={14} />
            <span>Export Report</span>
          </button>

          <button
            type="button"
            onClick={onPrint}
            className="btn btn-primary !py-2 !px-4 !text-sm"
          >
            <Printer size={14} />
            <span>Print Report</span>
          </button>

          <Link
            to="/predict"
            className="btn btn-glass !py-2 !px-4 !text-sm"
          >
            <Sparkles size={14} />
            <span>New Analysis</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

