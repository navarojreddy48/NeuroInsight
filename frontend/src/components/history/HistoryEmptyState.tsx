import {Link} from 'react-router-dom';
import {FolderSearch, FilterX, Plus, RotateCcw} from 'lucide-react';

interface HistoryEmptyStateProps {
  type: 'no-data' | 'no-match';
  onResetFilters?: () => void;
}

export default function HistoryEmptyState({
  type,
  onResetFilters,
}: HistoryEmptyStateProps) {
  if (type === 'no-data') {
    return (
      <div className="py-16 px-6 text-center rounded-2xl bg-white border border-[#DFE9F5] shadow-xs space-y-4">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-[#078BFF]/10 text-[#078BFF] flex items-center justify-center border border-[#078BFF]/20 shadow-xs">
          <FolderSearch size={32} />
        </div>
        <div className="space-y-1.5 max-w-md mx-auto">
          <h3 className="text-lg font-extrabold text-[#142B4E]">
            No Prediction Analyses Recorded
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            There are currently no multimodal brain analysis records stored in this local session.
            Submit paired MRI + PET neuroimaging scans along with clinical scores to generate inferences.
          </p>
        </div>
        <div className="pt-2">
          <Link
            to="/predict"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#078BFF] hover:bg-[#0674d4] text-white text-xs font-bold shadow-md shadow-[#078BFF]/20 transition-all duration-200"
          >
            <Plus size={15} />
            <span>Run First Analysis</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16 px-6 text-center rounded-2xl bg-white border border-[#DFE9F5] shadow-xs space-y-4">
      <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-200 shadow-xs">
        <FilterX size={32} />
      </div>
      <div className="space-y-1.5 max-w-md mx-auto">
        <h3 className="text-lg font-extrabold text-[#142B4E]">
          No Records Match Filters
        </h3>
        <p className="text-xs text-slate-500 leading-relaxed">
          No analysis sessions match the active search terms or category criteria. Try modifying your search keywords or resetting all active filters.
        </p>
      </div>
      {onResetFilters && (
        <div className="pt-2">
          <button
            onClick={onResetFilters}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all duration-200"
          >
            <RotateCcw size={14} />
            <span>Clear All Filters</span>
          </button>
        </div>
      )}
    </div>
  );
}
