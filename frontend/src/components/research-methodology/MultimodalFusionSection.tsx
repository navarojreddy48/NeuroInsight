import {GitMerge, CheckCircle2} from 'lucide-react';

export default function MultimodalFusionSection() {
  const fusionBranches = [
    {
      modality: 'T1-weighted Structural MRI',
      badge: 'Structural Biomarker',
      color: '#078BFF',
      role: 'Macroscopic cortical thinning and hippocampal volumetric atrophy neurodegeneration evidence.',
    },
    {
      modality: '18F-AV45 Amyloid PET CNN',
      badge: 'Molecular Tracer',
      color: '#08D9F2',
      role: 'Molecular amyloid plaque burden biomarker providing early pathological confirmation.',
    },
    {
      modality: 'Clinical & Psychometric MLP',
      badge: 'Cognitive Baseline',
      color: '#8B5CF6',
      role: 'Core functional status and cognitive assessment baseline (MMSE, ADAS-Cog13, CDR Global, APOE4).',
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-[#DFE9F5] p-6 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-wider">
            <GitMerge className="w-4 h-4" />
            <span>Ensemble Integration Strategy</span>
          </div>
          <h2 className="text-xl font-bold text-[#142B4E] tracking-tight mt-1">
            Late Fusion: Probability-Level Decision Synthesis
          </h2>
          <p className="text-xs text-slate-500 mt-1 max-w-3xl leading-relaxed">
            NeuroInsight deploys a calibrated late-fusion probability synthesis mechanism, integrating decoupled subnetwork outputs into unified trilateral classification probabilities.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold px-3 py-1 bg-blue-50 text-[#078BFF] rounded-full border border-blue-200">
            Tri-Branch Decision Synthesis
          </span>
        </div>
      </div>

      {/* Formulation Card */}
      <div className="p-5 rounded-xl bg-slate-900 text-white border border-slate-800 space-y-3 font-mono text-xs">
        <div className="flex items-center justify-between text-slate-400 text-[11px] pb-2 border-b border-slate-800">
          <span className="font-bold text-slate-300 uppercase tracking-wider">Probability Late Fusion Architecture</span>
          <span className="text-[#08D9F2]">Multi-Branch Consensus</span>
        </div>
        <div className="text-center py-3 text-sm sm:text-base font-bold text-white bg-black/40 rounded-lg p-3">
          <span className="text-emerald-400">P(c)</span> = 
          <span className="text-[#078BFF]"> F_ensemble</span>
          <span className="text-slate-300">(</span>
          <span className="text-[#078BFF]">P_MRI(c)</span>
          <span className="text-slate-400">, </span>
          <span className="text-[#08D9F2]">P_PET(c)</span>
          <span className="text-slate-400">, </span>
          <span className="text-purple-400">P_Clin(c)</span>
          <span className="text-slate-300">)</span>
        </div>
        <p className="text-[11px] text-slate-400 text-center font-sans font-normal">
          where <code className="text-emerald-300">c &isin; &#123;CN, MCI, AD&#125;</code> and the resulting trilateral probabilities satisfy <code className="text-slate-300">&sum; P(c) = 1.0</code>.
        </p>
      </div>

      {/* 3 Modality Branch Breakdown Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {fusionBranches.map((fb, idx) => (
          <div
            key={idx}
            className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#142B4E]">{fb.modality}</span>
              <span
                className="text-[10px] font-bold px-2.5 py-0.5 rounded-full text-white"
                style={{backgroundColor: fb.color}}
              >
                {fb.badge}
              </span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed font-normal">{fb.role}</p>
          </div>
        ))}
      </div>

      {/* Rationale Callout */}
      <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-200/80 text-xs text-[#06152F] space-y-2">
        <div className="font-bold text-[#078BFF] flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4" />
          <span>Why Late Fusion over Early Feature Concatenation?</span>
        </div>
        <p className="text-slate-600 leading-relaxed">
          High-dimensional 3D imaging tensors (over 2 million voxels each) vastly outnumber low-dimensional tabular clinical metrics (15 values). Early feature concatenation often leads to imaging gradients overwhelming clinical signals during backpropagation, or conversely causes severe tabular overfitting. Decoupled subnetwork feature extraction followed by calibrated late probability fusion preserves the full independent inductive bias of each modality.
        </p>
      </div>
    </div>
  );
}
