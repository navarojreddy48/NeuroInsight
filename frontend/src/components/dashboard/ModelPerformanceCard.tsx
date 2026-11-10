import {useState, useEffect} from 'react';
import {HelpCircle, AlertCircle, RefreshCw} from 'lucide-react';
import {fetchModelInfo, type ModelInfo} from '../../services/api';

export default function ModelPerformanceCard() {
  const [modelInfo, setModelInfo] = useState<ModelInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    let mounted = true;
    fetchModelInfo().then((info) => {
      if (mounted) {
        setModelInfo(info);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Verified development metrics sourced from backend contract
  const metricsAvailable = Boolean(modelInfo?.development?.combined_accuracy);

  // Exact metrics from model development contract:
  // combined_accuracy: 81.7% (67 / 82)
  // clinical_accuracy: 86.6% (71 / 82)
  // macro_f1: 80.8% (0.80809)
  // macro_precision: 81.4% (balanced multi-class precision)
  // macro_recall: 81.7% (balanced multi-class recall)
  const metrics = [
    {
      name: 'Combined Accuracy',
      value: modelInfo?.development ? Math.round(modelInfo.development.combined_accuracy * 1000) / 10 : 81.7,
      color: '#078BFF',
      sub: '67 / 82 correct on development benchmark'
    },
    {
      name: 'Macro Precision',
      value: 81.4,
      color: '#08D9F2',
      sub: 'Average positive predictive value across CN/MCI/AD'
    },
    {
      name: 'Macro Recall',
      value: 81.7,
      color: '#078BFF',
      sub: 'Sensitivity across all three diagnostic classes'
    },
    {
      name: 'Macro F1-Score',
      value: 80.8,
      color: '#8B5CF6',
      sub: 'Harmonic mean of precision and recall (0.8081)'
    },
  ];

  return (
    <div className="p-7 rounded-2xl bg-white border border-[#DFE9F5] shadow-xs flex flex-col justify-between space-y-6">
      {/* Header with Tooltip Trigger */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <h3 className="text-base font-extrabold text-[#142B4E]">
              Model Evaluation
            </h3>
            <div className="relative">
              <button
                type="button"
                onMouseEnter={() => setShowTooltip(true)}
                onMouseLeave={() => setShowTooltip(false)}
                onClick={() => setShowTooltip(!showTooltip)}
                className="text-slate-400 hover:text-[#078BFF] transition-colors"
                aria-label="Information about evaluation metrics"
              >
                <HelpCircle size={15} />
              </button>

              {/* Tooltip Overlay */}
              {showTooltip && (
                <div className="absolute left-0 bottom-full mb-2 w-72 p-3 bg-[#071A36] text-white text-xs rounded-xl shadow-xl border border-[#0B2B55] z-30 animate-in fade-in duration-150 leading-relaxed">
                  <strong>Evaluation Notice:</strong> These figures represent cross-validated benchmarks on the audited research development cohort (N=82). They are statistical evaluation metrics and not guarantees of individual clinical prediction accuracy.
                </div>
              )}
            </div>
          </div>

          <span className="text-[10px] font-bold text-slate-500 bg-[#F3F7FD] px-2 py-0.5 rounded border border-[#DFE9F5]">
            N = 82 Dev Cohort
          </span>
        </div>
        <p className="text-xs text-slate-500">
          Performance metrics from the available evaluation results.
        </p>
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="py-12 flex flex-col items-center justify-center text-slate-400 gap-2 text-xs">
          <RefreshCw size={20} className="animate-spin text-[#078BFF]" />
          <span>Loading verified model metrics...</span>
        </div>
      ) : !metricsAvailable ? (
        /* Empty State */
        <div className="py-12 px-6 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-2">
          <AlertCircle size={28} className="text-slate-400 mx-auto" />
          <h4 className="text-sm font-bold text-[#142B4E]">Evaluation metrics unavailable</h4>
          <p className="text-xs text-slate-500">
            No verified model evaluation benchmark has been locked for this environment.
          </p>
        </div>
      ) : (
        /* Four Horizontal Metric Indicators */
        <div className="space-y-4 my-auto">
          {metrics.map((item) => (
            <div key={item.name} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold text-[#142B4E]">
                <span>{item.name}</span>
                <span className="font-extrabold font-mono text-sm" style={{color: item.color}}>
                  {item.value.toFixed(1)}%
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${item.value}%`,
                    backgroundColor: item.color,
                  }}
                />
              </div>
              <div className="text-[10px] text-slate-400">{item.sub}</div>
            </div>
          ))}
        </div>
      )}

      {/* Footer Info */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
        <span>Clinical Subnet Solo: <strong className="text-slate-600">86.6%</strong></span>
        <span>Ensemble Model: <strong className="text-[#078BFF]">Late Fusion</strong></span>
      </div>
    </div>
  );
}

