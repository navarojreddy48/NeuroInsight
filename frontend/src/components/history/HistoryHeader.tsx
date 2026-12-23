import {Link} from 'react-router-dom';
import {RefreshCw, Plus, Clock} from 'lucide-react';
import {duration} from '../../lib/duration';

interface HistoryHeaderProps {
  totalCount: number;
  completedCount: number;
  loading: boolean;
  onRefresh: () => void;
  lastUpdated?: Date | null;
  keepHours?: number;
}

export default function HistoryHeader({
  totalCount,
  completedCount,
  loading,
  onRefresh,
  lastUpdated,
  keepHours,
}: HistoryHeaderProps) {
  const formatTime = (d?: Date | null) => {
    if (!d) return 'Just now';
    return d.toLocaleTimeString([], {hour: '2-digit', minute: '2-digit', second: '2-digit'});
  };

  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-2">
      {/* Title & Description */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-3">
          <div>
            <div className="flex flex-wrap items-end gap-3">
              <h1 className="display text-4xl sm:text-5xl pt-4">
                Analysis History
              </h1>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[0.8125rem] font-semibold bg-accent/10 text-accent border border-accent/20">
                {totalCount} {totalCount === 1 ? 'Record' : 'Records'} ({completedCount} Completed)
              </span>
            </div>
            <p className="text-sm text-ink-3 mt-0.5">
              Results are deleted automatically {keepHours ? `${duration(keepHours)} after they finish` : 'after a limited time'}. Export any report you want to keep.
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Last Refreshed Pill */}
        {lastUpdated && (
          <div className="hidden sm:inline-flex items-center gap-1.5 text-[0.8125rem] text-ink-3 font-medium px-3 py-1.5 rounded-xl bg-white border border-line">
            <Clock size={12} className="text-ink-3" />
            <span>Updated: {formatTime(lastUpdated)}</span>
          </div>
        )}

        {/* Refresh Button */}
        <button
          onClick={onRefresh}
          disabled={loading}
          aria-label="Refresh analysis records"
          className="btn btn-glass !py-2 !px-4 !text-sm"
          title="Refresh analysis records"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin text-accent' : 'text-ink-3'} />
          <span className="hidden sm:inline">Refresh</span>
        </button>

        {/* Primary CTA: New Brain Analysis */}
        <Link
          to="/predict"
          className="btn btn-primary"
        >
          <Plus size={15} />
          <span>New Brain Analysis</span>
        </Link>
      </div>
    </div>
  );
}
