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
      <div className="glass py-16 px-6 text-center space-y-4">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-accent/10 text-accent flex items-center justify-center border border-accent/20">
          <FolderSearch size={32} />
        </div>
        <div className="space-y-1.5 max-w-md mx-auto">
          <h3 className="text-lg font-semibold text-ink">
            No Prediction Analyses Recorded
          </h3>
          <p className="text-[0.8125rem] text-ink-3 leading-relaxed">
            There are currently no multimodal brain analysis records stored in this local session.
            Submit paired MRI + PET neuroimaging scans along with clinical scores to generate inferences.
          </p>
        </div>
        <div className="pt-2">
          <Link
            to="/predict"
            className="btn btn-primary"
          >
            <Plus size={15} />
            <span>Run First Analysis</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="glass py-16 px-6 text-center space-y-4">
      <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-200">
        <FilterX size={32} />
      </div>
      <div className="space-y-1.5 max-w-md mx-auto">
        <h3 className="text-lg font-semibold text-ink">
          No Records Match Filters
        </h3>
        <p className="text-[0.8125rem] text-ink-3 leading-relaxed">
          No analysis sessions match the active search terms or category criteria. Try modifying your search keywords or resetting all active filters.
        </p>
      </div>
      {onResetFilters && (
        <div className="pt-2">
          <button
            onClick={onResetFilters}
            className="btn btn-glass !py-2 !px-4 !text-sm"
          >
            <RotateCcw size={14} />
            <span>Clear All Filters</span>
          </button>
        </div>
      )}
    </div>
  );
}
