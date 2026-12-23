import {useState, useEffect} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight, RefreshCw, AlertCircle, Eye, FileText, CheckCircle2, Clock, XCircle} from 'lucide-react';
import {fetchPredictions} from '../../services/api';
import type {Job, TargetClass} from '../../types';
import {stageText} from '../../data/analysisStages';

export default function RecentAnalysesTable() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    const result = await fetchPredictions();
    if (result.error) {
      setError(result.error);
    } else {
      setJobs(result.items);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const formatDate = (timestamp?: number) => {
    if (!timestamp) return '—';
    // If timestamp is in seconds, convert to ms
    const date = new Date(timestamp < 1e11 ? timestamp * 1000 : timestamp);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const renderPredictionBadge = (pred?: TargetClass) => {
    if (!pred) {
      return (
        <span className="text-xs font-semibold text-slate-400 bg-slate-100 px-2.5 py-0.5 rounded-full border border-slate-200">
          Pending
        </span>
      );
    }
    if (pred === 'CN') {
      return (
        <span className="text-xs font-bold text-[#078BFF] bg-[#078BFF]/10 px-2.5 py-0.5 rounded-full border border-[#078BFF]/30">
          CN (Normal)
        </span>
      );
    }
    if (pred === 'MCI') {
      return (
        <span className="text-xs font-bold text-[#08D9F2] bg-[#08D9F2]/10 px-2.5 py-0.5 rounded-full border border-[#08D9F2]/30">
          MCI (Impaired)
        </span>
      );
    }
    return (
      <span className="text-xs font-bold text-[#8B5CF6] bg-purple-100 px-2.5 py-0.5 rounded-full border border-purple-200">
        AD (Alzheimer's)
      </span>
    );
  };

  const renderStatusBadge = (status: Job['status']) => {
    if (status === 'completed') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
          <CheckCircle2 size={12} className="text-emerald-500" />
          <span>Completed</span>
        </span>
      );
    }
    if (status === 'running' || status === 'queued') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
          <Clock size={12} className="text-amber-500 animate-spin" />
          <span>Processing</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
        <XCircle size={12} className="text-rose-500" />
        <span>Failed</span>
      </span>
    );
  };

  return (
    <div className="p-7 rounded-2xl bg-white border border-[#DFE9F5] shadow-xs space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <h3 className="text-base font-extrabold text-[#142B4E]">
            Recent Analyses
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Overview of the latest AI prediction jobs.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={loadData}
            disabled={loading}
            className="p-2 text-slate-400 hover:text-[#078BFF] rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors"
            title="Refresh history"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          </button>

          <Link
            to="/history"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#078BFF] hover:text-[#066fd1] px-3.5 py-1.5 rounded-xl border border-[#DFE9F5] hover:bg-[#F3F7FD] transition-colors"
          >
            <span>View All History</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto">
        {loading ? (
          /* SKELETON LOADING STATE */
          <div className="space-y-3 py-4">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-14 w-full bg-slate-50 animate-pulse rounded-xl border border-slate-100" />
            ))}
          </div>
        ) : error ? (
          /* ERROR STATE */
          <div className="py-12 px-6 rounded-2xl bg-rose-50/60 border border-rose-100 text-center space-y-3">
            <AlertCircle size={28} className="text-rose-500 mx-auto" />
            <div className="text-sm font-bold text-[#142B4E]">{error}</div>
            <p className="text-xs text-slate-500">
              Ensure the NeuroInsight local backend daemon is running.
            </p>
            <button
              onClick={loadData}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-[#142B4E] hover:bg-slate-50 shadow-xs"
            >
              <RefreshCw size={13} />
              <span>Retry Connection</span>
            </button>
          </div>
        ) : jobs.length === 0 ? (
          /* EMPTY STATE */
          <div className="py-16 px-6 text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 text-[#078BFF] flex items-center justify-center mx-auto border border-blue-100">
              <FileText size={28} strokeWidth={1.8} />
            </div>
            <div className="space-y-1">
              <h4 className="text-base font-bold text-[#142B4E]">No analysis records available yet.</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Upload paired MRI (T1) and PET (18F-AV45) scans to initiate your first multimodal analysis.
              </p>
            </div>
            <div>
              <Link
                to="/predict"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#078BFF] hover:bg-[#066fd1] text-white text-xs font-extrabold shadow-md shadow-[#078BFF]/20 transition-all"
              >
                <span>Start Your First Analysis</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        ) : (
          /* DATA TABLE */
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
                <th className="pb-3 pl-2">Subject ID</th>
                <th className="pb-3">Analysis Date</th>
                <th className="pb-3">Input Modalities</th>
                <th className="pb-3">Prediction</th>
                <th className="pb-3">Processing Status</th>
                <th className="pb-3 text-right pr-2">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs font-medium">
              {jobs.map((job) => (
                <tr key={job.id} className="hover:bg-slate-50/70 transition-colors group">
                  {/* Subject ID */}
                  <td className="py-4 pl-2 font-mono font-bold text-[#142B4E]">
                    {job.case_id || 'Unnamed case'}
                  </td>

                  {/* Date */}
                  <td className="py-4 text-slate-500">
                    {formatDate(job.created)}
                  </td>

                  {/* Modalities */}
                  <td className="py-4">
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-md">
                      MRI + PET + Clinical
                    </span>
                  </td>

                  {/* Prediction Badge */}
                  <td className="py-4">
                    {renderPredictionBadge(job.predicted_class)}
                  </td>

                  {/* Status */}
                  <td className="py-4">
                    {renderStatusBadge(job.status)}
                  </td>

                  {/* Action */}
                  <td className="py-4 text-right pr-2">
                    {job.status !== 'completed' ? (
                      <Link
                        to={`/predictions/${job.id}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#078BFF] hover:text-[#066fd1] px-3 py-1.5 rounded-lg hover:bg-blue-50 transition-colors"
                      >
                        <Eye size={13} />
                        <span>{job.status === 'running' || job.status === 'queued' ? 'View Progress' : 'What Happened'}</span>
                      </Link>
                    ) : (
                    <button
                      onClick={() => setSelectedJob(job)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#078BFF] hover:text-[#066fd1] px-3 py-1.5 rounded-lg hover:bg-blue-50 transition-colors"
                    >
                      <Eye size={13} />
                      <span>View Details</span>
                    </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Job Details Modal for Active Job */}
      {selectedJob && (
        <div className="fixed inset-0 bg-[#06152F]/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full border border-[#DFE9F5] shadow-2xl p-6 space-y-5 animate-in fade-in duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h4 className="text-base font-extrabold text-[#142B4E]">Analysis Job Record</h4>
                <p className="text-xs text-slate-400 font-mono">Job ID: {selectedJob.id}</p>
              </div>
              <button
                onClick={() => setSelectedJob(null)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-slate-500 font-semibold">Subject Identifier</span>
                <span className="font-mono font-bold text-[#142B4E]">{selectedJob.case_id}</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-slate-500 font-semibold">Classification Result</span>
                <span>{renderPredictionBadge(selectedJob.predicted_class)}</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-slate-500 font-semibold">Execution Stage</span>
                <span className="text-slate-600 font-mono text-xs truncate max-w-[240px]">
                  {stageText(selectedJob.stage, selectedJob.status)}
                </span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-slate-500 font-semibold">Completed Timestamp</span>
                <span className="text-slate-600">{formatDate(selectedJob.updated || selectedJob.created)}</span>
              </div>
            </div>

            <div className="pt-2 flex justify-between items-center gap-3">
              <Link
                to={`/predictions/${selectedJob.id}`}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#078BFF] text-white text-xs font-bold hover:bg-[#066fd1] transition-colors"
              >
                <span>Open Full Results &amp; Explainability</span>
                <ArrowRight size={13} />
              </Link>
              <button
                onClick={() => setSelectedJob(null)}
                className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

