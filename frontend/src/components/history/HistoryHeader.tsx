import {Link} from 'react-router-dom';
import {History, RefreshCw, Plus, Clock} from 'lucide-react';

interface HistoryHeaderProps {
  totalCount: number;
  completedCount: number;
  loading: boolean;
  onRefresh: () => void;
  lastUpdated?: Date | null;
}

export default function HistoryHeader({
  totalCount,
  completedCount,
  loading,
  onRefresh,
  lastUpdated,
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
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#078BFF]/20 to-[#08D9F2]/20 flex items-center justify-center text-[#078BFF] border border-[#078BFF]/20 shadow-xs">
            <History size={20} className="text-[#078BFF]" />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#142B4E] tracking-tight">
                Analysis History
              </h1>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#078BFF]/10 text-[#078BFF] border border-[#078BFF]/20">
                {totalCount} {totalCount === 1 ? 'Record' : 'Records'} ({completedCount} Completed)
              </span>
            </div>
            <p className="text-sm text-slate-500 mt-0.5">
              Audit log and historical repository of multimodal AI prediction sessions, subject records, and diagnostic inferences.
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Last Refreshed Pill */}
        {lastUpdated && (
          <div className="hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-400 font-medium px-3 py-1.5 rounded-xl bg-white border border-[#DFE9F5] shadow-2xs">
            <Clock size={12} className="text-slate-400" />
            <span>Updated: {formatTime(lastUpdated)}</span>
          </div>
        )}

        {/* Refresh Button */}
        <button
          onClick={onRefresh}
          disabled={loading}
          aria-label="Refresh analysis records"
          className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-[#142B4E] text-xs font-bold border border-[#DFE9F5] transition-all duration-200 shadow-2xs disabled:opacity-50"
          title="Refresh analysis records"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin text-[#078BFF]' : 'text-slate-500'} />
          <span className="hidden sm:inline">Refresh</span>
        </button>

        {/* Primary CTA: New Brain Analysis */}
        <Link
          to="/predict"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#078BFF] to-[#0070d6] hover:from-[#067ae0] hover:to-[#005cb3] text-white text-xs font-bold shadow-md shadow-[#078BFF]/20 transition-all duration-200"
        >
          <Plus size={15} />
          <span>New Brain Analysis</span>
        </Link>
      </div>
    </div>
  );
}
