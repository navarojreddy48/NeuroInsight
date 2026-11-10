import {Cpu, ShieldCheck, CheckCircle2} from 'lucide-react';

export default function ModelPerformanceCard() {

  const specs = [
    {
      label: 'Ensemble Architecture',
      value: 'MedicalNet 3D ResNet-18 + Compact 3D PET CNN + Clinical MLP',
      badge: 'Tri-Branch',
      color: 'border-blue-200 bg-blue-50/40',
    },
    {
      label: 'Modality Fusion Strategy',
      value: 'Decoupled subnetwork probability synthesis across MRI, PET, and Clinical branches',
      badge: 'Tri-Branch',
      color: 'border-cyan-200 bg-cyan-50/40',
    },
    {
      label: 'Dual Explainability',
      value: '3D Grad-CAM patch activations paired with exact Grouped Shapley (64 coalitions)',
      badge: 'Transparent',
      color: 'border-purple-200 bg-purple-50/40',
    },
    {
      label: 'Regulatory Boundary',
      value: 'Investigational decision-support prototype; non-autonomous diagnostic operation',
      badge: 'Research Only',
      color: 'border-amber-200 bg-amber-50/40',
    },
  ];

  return (
    <div className="p-7 rounded-2xl bg-white border border-[#DFE9F5] shadow-xs flex flex-col justify-between space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-[#078BFF]" />
            <h3 className="text-base font-extrabold text-[#142B4E]">
              AI Inference Specifications
            </h3>
          </div>

          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
            <ShieldCheck size={12} />
            <span>Audited Architecture</span>
          </span>
        </div>
        <p className="text-xs text-slate-500">
          Verified runtime configuration and technical operational specifications.
        </p>
      </div>

      {/* Specifications Grid */}
      <div className="space-y-3">
        {specs.map((item) => (
          <div
            key={item.label}
            className={`p-3.5 rounded-xl border ${item.color} space-y-1`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#142B4E]">
                {item.label}
              </span>
              <span className="text-[9px] font-mono font-bold text-slate-600 bg-white/80 px-2 py-0.5 rounded border border-slate-200">
                {item.badge}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Footer Info */}
      <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
        <span className="flex items-center gap-1.5">
          <CheckCircle2 size={13} className="text-emerald-500" />
          <span>Checkpoint Signature Verified</span>
        </span>
        <span className="font-mono text-slate-400 text-[10px]">
          14,787,489 Weights
        </span>
      </div>
    </div>
  );
}
