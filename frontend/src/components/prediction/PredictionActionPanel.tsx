import {Sparkles, ArrowRight, RotateCcw, AlertCircle} from 'lucide-react';

interface PredictionActionPanelProps {
  onRunPrediction: () => void;
  onClearAll: () => void;
  isEngineReady: boolean;
  isSubmitting: boolean;
  error?: string | null;
}

export default function PredictionActionPanel({
  onRunPrediction,
  onClearAll,
  isEngineReady,
  isSubmitting,
  error,
}: PredictionActionPanelProps) {
  return (
    <div className="space-y-4 pt-2">
      {/* Centered Actions */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        {/* Primary Run AI Prediction Button */}
        <button
          type="button"
          onClick={onRunPrediction}
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[#078BFF] hover:bg-[#0672d4] active:scale-[0.98] text-white font-extrabold text-sm shadow-md shadow-[#078BFF]/35 transition-all disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
        >
          <Sparkles size={16} className="text-[#08D9F2]" />
          <span>{isSubmitting ? 'Running Inference...' : 'Run AI Prediction'}</span>
          <ArrowRight size={16} />
        </button>

        {/* Secondary Clear All Button */}
        <button
          type="button"
          onClick={onClearAll}
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 font-bold text-sm shadow-xs transition-colors disabled:opacity-50 cursor-pointer"
        >
          <RotateCcw size={16} className="text-slate-500" />
          <span>Clear All</span>
        </button>
      </div>

      {/* Engine Offline Warning */}
      {!isEngineReady && (
        <div className="max-w-2xl mx-auto p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-center justify-center gap-2.5">
          <AlertCircle size={16} className="text-amber-600 shrink-0" />
          <span>NeuroInsight local inference service is currently offline. Please ensure the local service daemon is running.</span>
        </div>
      )}

      {/* Missing Input Alert */}
      {error && (
        <div role="alert" className="max-w-2xl mx-auto p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center justify-center gap-2.5">
          <AlertCircle size={16} className="text-rose-600 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
