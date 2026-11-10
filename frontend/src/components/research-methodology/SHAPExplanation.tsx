import {BarChart3, AlertOctagon} from 'lucide-react';

export default function SHAPExplanation() {
  const axioms = [
    {
      title: 'Efficiency Axiom',
      desc: 'The sum of all clinical feature Shapley values exactly equals the difference between the model prediction and the background expected value.',
    },
    {
      title: 'Symmetry & Null Player',
      desc: 'Features contributing identically across all coalitions receive identical attribution values; features with zero marginal contribution receive zero attribution.',
    },
    {
      title: 'Additivity Across Coalitions',
      desc: 'Attributions are evaluated through cooperative game theory over 64 feature coalitions, eliminating ordering bias.',
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-[#DFE9F5] p-6 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-wider">
            <BarChart3 className="w-4 h-4" />
            <span>Cooperative Game Theory Explainability</span>
          </div>
          <h2 className="text-xl font-bold text-[#142B4E] tracking-tight mt-1">
            Grouped Shapley: Exact Clinical Feature Attribution
          </h2>
          <p className="text-xs text-slate-500 mt-1 max-w-3xl leading-relaxed">
            NeuroInsight implements exact grouped Shapley values, calculating the marginal contribution of each clinical and cognitive metric towards the final predicted class probability.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold px-3 py-1 bg-purple-50 text-[#8B5CF6] rounded-full border border-purple-200">
            64 Coalitions · Exact Calculation
          </span>
        </div>
      </div>

      {/* Axioms & Mathematical Properties */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {axioms.map((ax, idx) => (
          <div
            key={idx}
            className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 space-y-1.5"
          >
            <span className="text-xs font-bold text-[#8B5CF6] block">{ax.title}</span>
            <p className="text-xs text-slate-500 leading-relaxed font-normal">{ax.desc}</p>
          </div>
        ))}
      </div>

      {/* Attribution Mechanism Details */}
      <div className="p-5 rounded-xl bg-slate-900 text-white border border-slate-800 space-y-3 font-mono text-xs">
        <div className="flex items-center justify-between text-slate-400 text-[11px] pb-2 border-b border-slate-800">
          <span className="font-bold text-slate-300 uppercase tracking-wider">
            Clinical XAI Execution Pipeline
          </span>
          <span className="text-[#08D9F2]">Artifact: CLINICAL_EAI.json</span>
        </div>
        <div className="space-y-1.5 text-[11px] text-slate-300 font-sans">
          <p>
            • <strong className="text-white">Reference Background:</strong> Attributions are calculated against 32 verified training baseline profiles (<code className="text-purple-300 font-mono">BACKGROUND32.json</code>).
          </p>
          <p>
            • <strong className="text-white">Unit of Measurement:</strong> Shapley values are expressed directly in <strong className="text-emerald-300">predicted-class probability units (ΔP)</strong>, indicating the exact shift in trilateral probability induced by each clinical assessment.
          </p>
          <p>
            • <strong className="text-white">Visual Artifact:</strong> Generates a signed horizontal divergence bar chart (<code className="text-[#08D9F2] font-mono">CLINICAL_EAI.png</code>) color-coded by positive versus negative contribution towards the predicted diagnostic class.
          </p>
        </div>
      </div>

      {/* Attribution vs Causation Vital Disclaimer */}
      <div className="p-4 bg-amber-50/90 border border-amber-200/80 rounded-xl text-xs text-amber-950 space-y-1.5">
        <div className="font-bold text-amber-900 flex items-center gap-1.5">
          <AlertOctagon className="w-4 h-4 text-amber-600" />
          <span>Crucial Epistemological Boundary: Attribution ≠ Causation</span>
        </div>
        <p className="text-[11px] leading-relaxed text-amber-900/90">
          A positive Shapley value for a variable (such as ADAS-Cog13 or APOE4) indicates that this feature shifted the neural network’s numerical prediction score towards that classification category. <strong>It does not prove or establish biological clinical causation.</strong> Psychometric tests are symptomatic manifestations of underlying neurodegeneration, not the etiologic driver of the disease.
        </p>
      </div>
    </div>
  );
}
