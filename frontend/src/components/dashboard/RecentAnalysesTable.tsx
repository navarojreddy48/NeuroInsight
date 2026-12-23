import {useState, useEffect} from 'react';
import {createPortal} from 'react-dom';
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
        <span className="text-[0.8125rem] font-semibold text-ink-3 bg-ink/6 px-2.5 py-0.5 rounded-full border border-line">
          Pending
        </span>
      );
    }
    if (pred === 'CN') {
      return (
        <span className="text-[0.8125rem] font-semibold text-cn bg-cn/10 px-2.5 py-0.5 rounded-full border border-cn/30">
          CN (Normal)
        </span>
      );
    }
    if (pred === 'MCI') {
      return (
        <span className="text-[0.8125rem] font-semibold text-mci bg-mci/10 px-2.5 py-0.5 rounded-full border border-mci/30">
          MCI (Impaired)
        </span>
      );
    }
    return (
      <span className="text-[0.8125rem] font-semibold text-ad bg-ad/8 px-2.5 py-0.5 rounded-full border border-ad/25">
        AD (Alzheimer's)
      </span>
    );
  };

  const renderStatusBadge = (status: Job['status']) => {
    if (status === 'completed') {
      return (
        <span className="inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-cn bg-cn/8 px-2.5 py-0.5 rounded-full border border-cn/25">
          <CheckCircle2 size={12} className="text-cn" />
          <span>Completed</span>
        </span>
      );
    }
    if (status === 'running' || status === 'queued') {
      return (
        <span className="inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
          <Clock size={12} className="text-amber-500 animate-spin" />
          <span>Processing</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
        <XCircle size={12} className="text-rose-500" />
        <span>Failed</span>
      </span>
    );
  };

  return (
    <div className="glass p-7 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-4">
        <div>
          <h3 className="text-lg font-semibold text-ink">
            Recent Analyses
          </h3>
          <p className="text-[0.8125rem] text-ink-3 mt-0.5">
            Overview of the latest AI prediction jobs.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={loadData}
            disabled={loading}
            className="p-2 text-ink-3 hover:text-accent rounded-2xl border border-line hover:bg-white/45 transition-colors"
            title="Refresh history"
            aria-label="Refresh history"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          </button>

          <Link
            to="/history"
            className="inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-accent hover:text-accent px-3.5 py-1.5 rounded-xl border border-line hover:bg-white/45 transition-colors"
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
              <div key={n} className="h-14 w-full bg-white/45 animate-pulse rounded-xl border border-line" />
            ))}
          </div>
        ) : error ? (
          /* ERROR STATE */
          <div className="py-12 px-6 rounded-2xl bg-rose-50/60 border border-rose-100 text-center space-y-3">
            <AlertCircle size={28} className="text-rose-500 mx-auto" />
            <div className="text-sm font-semibold text-ink">{error}</div>
            <p className="text-[0.8125rem] text-ink-3">
              Ensure the NeuroInsight local backend daemon is running.
            </p>
            <button
              onClick={loadData}
              className="btn btn-glass !py-2 !px-4 !text-sm"
            >
              <RefreshCw size={13} />
              <span>Retry Connection</span>
            </button>
          </div>
        ) : jobs.length === 0 ? (
          /* EMPTY STATE */
          <div className="py-16 px-6 text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-accent/8 text-accent flex items-center justify-center mx-auto border border-accent/25">
              <FileText size={28} strokeWidth={1.8} />
            </div>
            <div className="space-y-1">
              <h4 className="text-lg font-semibold text-ink">No analysis records available yet.</h4>
              <p className="text-[0.8125rem] text-ink-3 max-w-sm mx-auto">
                Upload paired MRI (T1) and PET (18F-AV45) scans to initiate your first multimodal analysis.
              </p>
            </div>
            <div>
              <Link
                to="/predict"
                className="btn btn-primary"
              >
                <span>Start Your First Analysis</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        ) : (
          /* DATA TABLE */
          <table className="w-full text-left border-collapse whitespace-nowrap [&_td]:pr-6 [&_th]:pr-6">
            <thead>
              <tr className="border-b border-line text-[0.8125rem] font-semibold text-ink-3">
                <th className="pb-3 pl-2">Subject ID</th>
                <th className="pb-3">Analysis Date</th>
                <th className="pb-3">Prediction</th>
                <th className="pb-3">Processing Status</th>
                <th className="pb-3 text-right pr-2">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-[0.8125rem] font-medium">
              {jobs.map((job) => (
                <tr key={job.id} className="hover:bg-white/45 transition-colors group">
                  {/* Subject ID */}
                  <td className="py-4 pl-2 font-mono font-semibold text-ink">
                    {job.case_id || 'Unnamed case'}
                  </td>

                  {/* Date */}
                  <td className="py-4 text-ink-3">
                    {formatDate(job.created)}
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
                        className="inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-accent hover:text-accent px-3 py-1.5 rounded-lg hover:bg-accent/8 transition-colors"
                      >
                        <Eye size={13} />
                        <span>{job.status === 'running' || job.status === 'queued' ? 'View Progress' : 'What Happened'}</span>
                      </Link>
                    ) : (
                    <button
                      onClick={() => setSelectedJob(job)}
                      className="inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-accent hover:text-accent px-3 py-1.5 rounded-lg hover:bg-accent/8 transition-colors"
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
      {selectedJob && createPortal(
        <div role="dialog" aria-modal="true" aria-label="Analysis Job Record" className="fixed inset-0 bg-ink/45 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="glass glass-solid max-w-lg w-full p-6 space-y-5 animate-in fade-in duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-line">
              <div>
                <h4 className="text-lg font-semibold text-ink">Analysis Job Record</h4>
                <p className="text-[0.8125rem] text-ink-3 font-mono">Job ID: {selectedJob.id}</p>
              </div>
              <button
                onClick={() => setSelectedJob(null)}
                className="w-11 h-11 rounded-full text-ink-3 hover:text-ink hover:bg-ink/8"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-[0.8125rem]">
              <div className="flex items-center justify-between p-3 rounded-2xl bg-white/45 border border-line">
                <span className="text-ink-3 font-semibold">Subject Identifier</span>
                <span className="font-mono font-semibold text-ink">{selectedJob.case_id}</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-2xl bg-white/45 border border-line">
                <span className="text-ink-3 font-semibold">Classification Result</span>
                <span>{renderPredictionBadge(selectedJob.predicted_class)}</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-2xl bg-white/45 border border-line">
                <span className="text-ink-3 font-semibold">Execution Stage</span>
                <span className="text-ink-2 font-mono text-[0.8125rem] truncate max-w-[240px]">
                  {stageText(selectedJob.stage, selectedJob.status)}
                </span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-2xl bg-white/45 border border-line">
                <span className="text-ink-3 font-semibold">Completed Timestamp</span>
                <span className="text-ink-2">{formatDate(selectedJob.updated || selectedJob.created)}</span>
              </div>
            </div>

            <div className="pt-2 flex justify-between items-center gap-3">
              <Link
                to={`/predictions/${selectedJob.id}`}
                className="btn btn-primary"
              >
                <span>Open Full Results &amp; Explainability</span>
                <ArrowRight size={13} />
              </Link>
              <button
                onClick={() => setSelectedJob(null)}
                className="px-4 py-2.5 rounded-xl bg-ink/6 text-ink-2 text-[0.8125rem] font-semibold hover:bg-ink/10 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
