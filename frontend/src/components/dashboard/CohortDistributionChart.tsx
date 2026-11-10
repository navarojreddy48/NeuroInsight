import {GitMerge, CheckCircle2} from 'lucide-react';

export default function CohortDistributionChart() {
  const workflowSteps = [
    {
      step: '01',
      title: 'Multimodal Data Ingestion',
      desc: 'Synchronized ingestion of paired 3D T1 MRI, 18F-AV45 Amyloid PET, and 6 standardized clinical variables.',
      badge: 'Inputs',
      color: 'border-blue-200 bg-blue-50/50 text-[#078BFF]',
    },
    {
      step: '02',
      title: 'Spatial Standardization',
      desc: 'Automated brain masking and 2.0mm isotropic resampling into unified 128³ C-order voxel space.',
      badge: 'Preprocessing',
      color: 'border-cyan-200 bg-cyan-50/50 text-[#08D9F2]',
    },
    {
      step: '03',
      title: 'Decoupled Feature Extraction',
      desc: 'Independent deep subnetwork representations via MedicalNet 3D ResNet-18, PET CNN, and Clinical MLP.',
      badge: 'Subnetworks',
      color: 'border-purple-200 bg-purple-50/50 text-[#8B5CF6]',
    },
    {
      step: '04',
      title: 'Consensus Synthesis & XAI',
      desc: 'Equal-weight late probability consensus (⅓ each) paired with 3D Grad-CAM and Shapley feature attributions.',
      badge: 'Decision & XAI',
      color: 'border-emerald-200 bg-emerald-50/50 text-emerald-600',
    },
  ];

  return (
    <div className="p-7 rounded-2xl bg-white border border-[#DFE9F5] shadow-xs flex flex-col justify-between space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <GitMerge className="w-5 h-5 text-[#078BFF]" />
            <h3 className="text-base font-extrabold text-[#142B4E]">
              Multimodal Analysis Workflow
            </h3>
          </div>
          <span className="text-[10px] font-bold text-[#078BFF] bg-[#F3F7FD] px-2.5 py-0.5 rounded-full border border-[#DFE9F5]">
            4 Core Stages
          </span>
        </div>
        <p className="text-xs text-slate-500">
          End-to-end operational pipeline from raw volumes to explainable predictions.
        </p>
      </div>

      {/* Sequential Workflow Steps */}
      <div className="space-y-3">
        {workflowSteps.map((item) => (
          <div
            key={item.step}
            className={`p-3.5 rounded-xl border ${item.color} flex items-start gap-3 transition-colors`}
          >
            <div className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center font-mono font-bold text-xs text-slate-700 shrink-0 shadow-2xs">
              {item.step}
            </div>
            <div className="space-y-0.5 min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#142B4E] truncate">
                  {item.title}
                </span>
                <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.2 rounded bg-white/80 border border-slate-200 text-slate-600 shrink-0">
                  {item.badge}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 leading-snug">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Footer info */}
      <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
        <span className="flex items-center gap-1.5">
          <CheckCircle2 size={13} className="text-emerald-500" />
          <span>Synchronized cross-domain inference</span>
        </span>
        <span className="font-mono text-slate-400 text-[10px]">
          Pipeline: tensor541
        </span>
      </div>
    </div>
  );
}
