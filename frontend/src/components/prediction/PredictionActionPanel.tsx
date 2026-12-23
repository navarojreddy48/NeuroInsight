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
          className="btn btn-primary"
        >
          <Sparkles size={16} className="text-aqua" />
          <span>{isSubmitting ? 'Running Inference...' : 'Run AI Prediction'}</span>
          <ArrowRight size={16} />
        </button>

        {/* Secondary Clear All Button */}
        <button
          type="button"
          onClick={onClearAll}
          disabled={isSubmitting}
          className="btn btn-glass !py-2 !px-4 !text-sm"
        >
          <RotateCcw size={16} className="text-ink-3" />
          <span>Clear All</span>
        </button>
      </div>

      {/* Engine Offline Warning */}
      {!isEngineReady && (
        <div className="max-w-2xl mx-auto p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-[0.8125rem] flex items-center justify-center gap-2.5">
          <AlertCircle size={16} className="text-amber-600 shrink-0" />
          <span>NeuroInsight local inference service is currently offline. Please ensure the local service daemon is running.</span>
        </div>
      )}

      {/* Missing Input Alert */}
      {error && (
        <div role="alert" className="max-w-2xl mx-auto p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-[0.8125rem] flex items-center justify-center gap-2.5">
          <AlertCircle size={16} className="text-rose-600 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
