import {useState} from 'react';
import {Link} from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  XCircle,
  Eye,
  Download,
  Copy,
  Check,
  Layers,
  ArrowUpRight,
  AlertCircle
} from 'lucide-react';
import type {Job, TargetClass} from '../../types';
import {downloadPredictionReport} from '../../services/api';
import {stageIndex, stageText} from '../../data/analysisStages';

interface HistoryTableProps {
  jobs: Job[];
  confidences: Record<string, number | null>;
  loadingConfidences: boolean;
}

export default function HistoryTable({
  jobs,
  confidences,
  loadingConfidences,
}: HistoryTableProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  const handleDownload = async (jobId: string, caseId: string) => {
    try {
      setDownloadingId(jobId);
      await downloadPredictionReport(jobId, caseId);
    } catch (err) {
      console.error('Failed to download report', err);
    } finally {
      setDownloadingId(null);
    }
  };

  const formatDate = (timestamp?: number) => {
    if (!timestamp) return '—';
    const date = new Date(timestamp < 1e11 ? timestamp * 1000 : timestamp);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const renderPredictionBadge = (pred?: TargetClass, status?: Job['status']) => {
    if (status === 'failed') {
      return (
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-500 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
          <AlertCircle size={10} />
          <span>Error</span>
        </span>
      );
    }
    if (!pred || status !== 'completed') {
      return (
        <span className="inline-flex items-center text-xs font-semibold text-slate-400 bg-slate-100 px-2.5 py-0.5 rounded-full border border-slate-200">
          Pending
        </span>
      );
    }
    if (pred === 'CN') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#078BFF] bg-[#078BFF]/10 px-2.5 py-0.5 rounded-full border border-[#078BFF]/30">
          <span className="w-1.5 h-1.5 rounded-full bg-[#078BFF]" />
          <span>CN (Normal)</span>
        </span>
      );
    }
    if (pred === 'MCI') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#08D9F2] bg-[#08D9F2]/10 px-2.5 py-0.5 rounded-full border border-[#08D9F2]/30">
          <span className="w-1.5 h-1.5 rounded-full bg-[#08D9F2]" />
          <span>MCI (Impaired)</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8B5CF6] bg-purple-100 px-2.5 py-0.5 rounded-full border border-purple-200">
        <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]" />
        <span>AD (Alzheimer's)</span>
      </span>
    );
  };

  const renderStatusBadge = (status: Job['status']) => {
    if (status === 'completed') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
          <CheckCircle2 size={12} className="text-emerald-500 shrink-0" />
          <span>Completed</span>
        </span>
      );
    }
    if (status === 'running' || status === 'queued') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
          <Clock size={12} className="text-amber-500 animate-spin shrink-0" />
          <span>Processing</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
        <XCircle size={12} className="text-rose-500 shrink-0" />
        <span>Failed</span>
      </span>
    );
  };

  const renderConfidence = (job: Job) => {
    if (job.status !== 'completed') {
      return <span className="text-slate-400 font-mono text-xs">—</span>;
    }

    const conf = confidences[job.id];
    if (conf === undefined && loadingConfidences) {
      return (
        <div className="w-14 h-4 bg-slate-100 animate-pulse rounded-md" />
      );
    }

    if (typeof conf === 'number') {
      const percentage = (conf * 100).toFixed(1);
      return (
        <div className="flex items-center gap-2">
          <div className="w-12 bg-slate-100 rounded-full h-1.5 overflow-hidden">
            <div
              className={`h-full rounded-full ${
                job.predicted_class === 'CN'
                  ? 'bg-[#078BFF]'
                  : job.predicted_class === 'MCI'
                  ? 'bg-[#08D9F2]'
                  : 'bg-[#8B5CF6]'
              }`}
              style={{width: `${Math.min(100, conf * 100)}%`}}
            />
          </div>
          <span className="text-xs font-bold text-[#142B4E]">{percentage}%</span>
        </div>
      );
    }

    return <span className="text-slate-400 font-mono text-xs">—</span>;
  };

  return (
    <div className="bg-white rounded-2xl border border-[#DFE9F5] shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 border-b border-[#DFE9F5] text-xs font-bold text-slate-500 uppercase tracking-wider">
              <th scope="col" className="py-4 px-6">
                Subject ID
              </th>
              <th scope="col" className="py-4 px-4">
                Analysis ID
              </th>
              <th scope="col" className="py-4 px-4">
                Date & Time
              </th>
              <th scope="col" className="py-4 px-4">
                Input Modalities
              </th>
              <th scope="col" className="py-4 px-4">
                Predicted Class
              </th>
              <th scope="col" className="py-4 px-4">
                Confidence
              </th>
              <th scope="col" className="py-4 px-4">
                Status
              </th>
              <th scope="col" className="py-4 px-6 text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {jobs.map((job) => {
              const shortId = job.id.slice(0, 8);
              const isCaseCopied = copiedId === `case-${job.id}`;
              const isIdCopied = copiedId === `id-${job.id}`;

              return (
                <tr
                  key={job.id}
                  className="hover:bg-[#F3F7FD]/60 transition-colors duration-150 group"
                >
                  {/* Subject ID */}
                  <td className="py-4 px-6 font-semibold text-[#142B4E]">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-[#078BFF]/10 text-[#078BFF] flex items-center justify-center font-bold text-xs shrink-0 border border-[#078BFF]/20">
                        {job.case_id.slice(0, 2).toUpperCase()}
                      </div>
                      <span className="font-mono text-xs text-[#142B4E]">{job.case_id}</span>
                      <button
                        onClick={() => handleCopy(job.case_id, `case-${job.id}`)}
                        className="text-slate-300 hover:text-slate-600 transition-colors p-1 rounded-sm opacity-0 group-hover:opacity-100"
                        title="Copy Subject ID"
                      >
                        {isCaseCopied ? (
                          <Check size={12} className="text-emerald-500" />
                        ) : (
                          <Copy size={12} />
                        )}
                      </button>
                    </div>
                  </td>

                  {/* Analysis ID */}
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="font-mono text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200"
                        title={job.id}
                      >
                        {shortId}…
                      </span>
                      <button
                        onClick={() => handleCopy(job.id, `id-${job.id}`)}
                        className="text-slate-300 hover:text-slate-600 transition-colors p-1 rounded-sm opacity-0 group-hover:opacity-100"
                        title="Copy full Analysis ID"
                      >
                        {isIdCopied ? (
                          <Check size={12} className="text-emerald-500" />
                        ) : (
                          <Copy size={12} />
                        )}
                      </button>
                    </div>
                  </td>

                  {/* Date & Time */}
                  <td className="py-4 px-4 text-slate-600 whitespace-nowrap">
                    {formatDate(job.created)}
                  </td>

                  {/* Input Modalities */}
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-slate-600 text-xs font-medium">
                      <Layers size={11} className="text-slate-400" />
                      <span>MRI + PET</span>
                    </span>
                  </td>

                  {/* Predicted Class */}
                  <td className="py-4 px-4">
                    {renderPredictionBadge(job.predicted_class, job.status)}
                  </td>

                  {/* Confidence */}
                  <td className="py-4 px-4">
                    {renderConfidence(job)}
                  </td>

                  {/* Status */}
                  <td className="py-4 px-4">
                    {renderStatusBadge(job.status)}
                    {job.status !== 'completed' && stageIndex(job.stage) > 0 && (
                      <div className="mt-1 text-xs text-slate-500 whitespace-nowrap">{stageText(job.stage, job.status)}</div>
                    )}
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-6 text-right">
                    <div className="inline-flex items-center justify-end gap-2">
                      {job.status === 'completed' && (
                        <button
                          onClick={() => handleDownload(job.id, job.case_id)}
                          disabled={downloadingId === job.id}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-[#078BFF] hover:bg-[#078BFF]/10 transition-colors"
                          title="Download Report JSON"
                        >
                          <Download size={14} className={downloadingId === job.id ? 'animate-bounce' : ''} />
                        </button>
                      )}

                      <Link
                        to={`/predictions/${job.id}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-[#078BFF] text-slate-700 hover:text-white font-bold text-xs border border-slate-200 hover:border-[#078BFF] transition-all duration-200 shadow-2xs group/btn"
                      >
                        <Eye size={13} className="text-slate-400 group-hover/btn:text-white transition-colors" />
                        <span>{job.status === 'completed' ? 'View Details' : job.status === 'running' || job.status === 'queued' ? 'View Progress' : 'What Happened'}</span>
                        <ArrowUpRight size={11} className="opacity-60 group-hover/btn:opacity-100" />
                      </Link>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
