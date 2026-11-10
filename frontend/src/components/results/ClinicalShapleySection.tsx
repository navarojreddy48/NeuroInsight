import {useState} from 'react';
import {Sliders, Info, Image, BarChart2} from 'lucide-react';
import type {ExplanationClinicalData} from '../../types';

interface ClinicalShapleySectionProps {
  clinicalShapley?: ExplanationClinicalData;
  shapleyArtifactUrl?: string | null;
  predictedClass: string;
}

export default function ClinicalShapleySection({
  clinicalShapley,
  shapleyArtifactUrl,
  predictedClass,
}: ClinicalShapleySectionProps) {
  const [showPlotImage, setShowPlotImage] = useState(false);

  const featureLabels: Record<string, string> = {
    age: 'Age (Years)',
    sex: 'Biological Sex',
    education: 'Education (Years)',
    mmse: 'MMSE Cognitive Score',
    adas_cog13: 'ADAS-Cog 13 Score',
    cdr_global: 'CDR Global Dementia Rating',
    apoe4: 'APOE4 Allele Count',
  };

  const hasData =
    Boolean(clinicalShapley?.features?.length) &&
    Boolean(clinicalShapley?.shapley_ensemble_probability_units?.length);

  // Pair features with their SHAP values
  const featureContributions = hasData
    ? clinicalShapley!.features.map((feat, idx) => ({
        key: feat,
        name: featureLabels[feat] || feat.replace(/_/g, ' ').toUpperCase(),
        value: clinicalShapley!.shapley_ensemble_probability_units[idx] || 0,
      }))
    : [];

  // Sort by absolute attribution magnitude
  const sortedContributions = [...featureContributions].sort(
    (a, b) => Math.abs(b.value) - Math.abs(a.value)
  );

  // Maximum value for proportional bar scaling
  const maxAbsValue = Math.max(
    ...sortedContributions.map((c) => Math.abs(c.value)),
    0.05
  );

  return (
    <div className="bg-white rounded-2xl border border-[#DFE9F5] p-6 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Sliders size={18} className="text-[#078BFF]" />
            <h3 className="text-base font-extrabold text-[#0B2B55]">
              Clinical Feature Contribution (SHAP)
            </h3>
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-50 text-[#078BFF] border border-blue-200">
              Shapley Attributions
            </span>
          </div>
          <p className="text-xs text-slate-500">
            Exact grouped interventional Shapley values quantifying how clinical variables shifted the probability towards{' '}
            <strong className="text-[#0B2B55] font-bold">{predictedClass}</strong>.
          </p>
        </div>

        {/* Toggle between Interactive Bars and Static Matplotlib Plot */}
        {shapleyArtifactUrl && (
          <button
            type="button"
            onClick={() => setShowPlotImage(!showPlotImage)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors self-start sm:self-auto cursor-pointer"
          >
            {showPlotImage ? <BarChart2 size={14} /> : <Image size={14} />}
            <span>{showPlotImage ? 'Interactive Bars' : 'Backend Plot'}</span>
          </button>
        )}
      </div>

      {/* Main Content */}
      {hasData ? (
        showPlotImage && shapleyArtifactUrl ? (
          /* Rendered Backend Matplotlib Plot */
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col items-center justify-center space-y-2">
            <img
              src={shapleyArtifactUrl}
              alt="Clinical Shapley Plot"
              className="max-h-80 w-auto object-contain rounded-lg shadow-sm"
            />
            <span className="text-[11px] text-slate-400 font-mono">
              Source: backend/neuroinsight/explain.py · 64 coalitions / 32 backgrounds
            </span>
          </div>
        ) : (
          /* Interactive High-Fidelity Horizontal Attributions Bars */
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-3">
              {sortedContributions.map((item) => {
                const isPositive = item.value >= 0;
                const widthPercent = (Math.abs(item.value) / maxAbsValue) * 100;
                const formattedVal = (item.value >= 0 ? '+' : '') + item.value.toFixed(4);

                return (
                  <div
                    key={item.key}
                    className="p-3 rounded-xl bg-[#F8FAFC] border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                  >
                    <div className="min-w-[200px]">
                      <span className="text-xs font-bold text-[#142B4E]">
                        {item.name}
                      </span>
                      <span className="text-[10px] text-slate-400 block font-mono">
                        {item.key}
                      </span>
                    </div>

                    {/* Bar visualization */}
                    <div className="flex-1 flex items-center gap-3 min-w-[240px]">
                      <div className="flex-1 h-3 bg-slate-200/80 rounded-full overflow-hidden flex items-center">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            isPositive ? 'bg-[#078BFF]' : 'bg-[#EF4444]'
                          }`}
                          style={{width: `${Math.max(widthPercent, 3)}%`}}
                        />
                      </div>

                      {/* Numerical Value */}
                      <span
                        className={`text-xs font-mono font-bold w-16 text-right shrink-0 ${
                          isPositive ? 'text-[#078BFF]' : 'text-[#EF4444]'
                        }`}
                      >
                        {formattedVal}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Baseline probability note */}
            {clinicalShapley?.baseline_ensemble_probability !== undefined && (
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 pt-2 border-t border-slate-100">
                <span>
                  Baseline Population Probability: <strong className="font-mono text-slate-700">{(clinicalShapley.baseline_ensemble_probability * 100).toFixed(1)}%</strong>
                </span>
                <span>
                  Target Probability: <strong className="font-mono text-[#078BFF]">{((clinicalShapley.target_ensemble_probability || 0) * 100).toFixed(1)}%</strong>
                </span>
                <span className="text-[11px] text-slate-400 font-mono">
                  {clinicalShapley.coalitions || 64} Coalitions / {clinicalShapley.background_n || 32} Backgrounds
                </span>
              </div>
            )}
          </div>
        )
      ) : (
        /* Empty State */
        <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-2">
          <Info size={20} className="mx-auto text-slate-400" />
          <h4 className="text-xs font-bold text-slate-700">Clinical Attributions Not Computed</h4>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Feature attributions require fresh explanation flags enabled during analysis submission.
          </p>
        </div>
      )}

      {/* Mandatory Explanation Disclaimer */}
      <div className="p-3.5 rounded-xl bg-[#EAF3FF] border border-[#BFDBFE] text-xs text-[#0B2B55] flex items-start gap-2.5">
        <Info size={15} className="text-[#078BFF] shrink-0 mt-0.5" />
        <p className="text-[11px] leading-relaxed">
          Feature attribution illustrates how individual clinical variables contribute to the model's prediction. Shapley values represent additive contributions to the ensemble prediction probability; they do not establish causal clinical mechanisms.
        </p>
      </div>
    </div>
  );
}

