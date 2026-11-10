import {Scan, Layers, ClipboardCheck, ArrowRight, GitMerge} from 'lucide-react';

export default function MultimodalOverview() {
  const clinicalFeatures = [
    'Age',
    'Sex',
    'MMSE',
    'ADAS-Cog13',
    'CDR Global',
    'APOE4',
  ];

  return (
    <div className="p-7 rounded-2xl bg-white border border-[#DFE9F5] shadow-xs space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <h3 className="text-base font-extrabold text-[#142B4E]">
            Multimodal Research Overview
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Synchronized ingestion of anatomical, molecular, and cognitive streams for joint diagnostic reasoning.
          </p>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="text-[10px] font-bold text-[#078BFF] bg-[#F3F7FD] px-2.5 py-1 rounded-md border border-[#DFE9F5]">
            Late-Fusion Architecture
          </span>
        </div>
      </div>

      {/* Tri-Modality Connected Grid */}
      <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
        
        {/* CARD 1: MRI */}
        <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#078BFF]/25 hover:border-[#078BFF] transition-colors relative flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#078BFF]/10 text-[#078BFF] flex items-center justify-center">
                <Scan size={20} strokeWidth={2.2} />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#078BFF] px-2 py-0.5 rounded bg-blue-50 border border-blue-100">
                Structural
              </span>
            </div>
            <h4 className="text-base font-bold text-[#142B4E]">T1-weighted MRI</h4>
            <div className="text-xs font-semibold text-[#078BFF] mt-0.5">Structural Volumetric Modality</div>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              High-resolution 3D volumetric scans mapping hippocampal preservation, ventricular dilation, and cortical thinning.
            </p>
          </div>
          <div className="pt-3 border-t border-slate-200/60 text-[11px] font-mono text-slate-400">
            128³ Normalized Voxels (2mm LPS)
          </div>
        </div>

        {/* CARD 2: PET */}
        <div className="p-5 rounded-2xl bg-[#FAF5FF] border border-purple-200 hover:border-purple-400 transition-colors relative flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-purple-100 text-[#8B5CF6] flex items-center justify-center">
                <Layers size={20} strokeWidth={2.2} />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B5CF6] px-2 py-0.5 rounded bg-purple-50 border border-purple-200">
                Molecular
              </span>
            </div>
            <h4 className="text-base font-bold text-[#142B4E]">18F-AV45 Amyloid PET</h4>
            <div className="text-xs font-semibold text-[#8B5CF6] mt-0.5">Molecular Tracer Kinetics</div>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              Radiotracer concentration distribution capturing cortical amyloid plaque burden across precuneus and frontal lobes.
            </p>
          </div>
          <div className="pt-3 border-t border-purple-100 text-[11px] font-mono text-slate-400">
            SUVR Cerebellar Reference Normalized
          </div>
        </div>

        {/* CARD 3: CLINICAL DATA */}
        <div className="p-5 rounded-2xl bg-[#ECFEFF]/60 border border-cyan-200 hover:border-cyan-400 transition-colors relative flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-100 text-[#08D9F2] flex items-center justify-center">
                <ClipboardCheck size={20} strokeWidth={2.2} />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#06B6D4] px-2 py-0.5 rounded bg-cyan-50 border border-cyan-200">
                Cognitive &amp; Genetic
              </span>
            </div>
            <h4 className="text-base font-bold text-[#142B4E]">Clinical Information</h4>
            <div className="text-xs font-semibold text-[#06B6D4] mt-0.5">6 Validated Variables</div>
            <div className="pt-2 flex flex-wrap gap-1.5">
              {clinicalFeatures.map((feat) => (
                <span
                  key={feat}
                  className="text-[11px] font-semibold text-slate-700 px-2 py-0.5 rounded-md bg-white border border-slate-200 shadow-2xs"
                >
                  {feat}
                </span>
              ))}
            </div>
          </div>
          <div className="pt-3 border-t border-cyan-100 text-[11px] font-mono text-slate-400">
            Imputed Medians &amp; Normalized Scales
          </div>
        </div>

      </div>

      {/* Central Visual Connector Banner */}
      <div className="p-4 rounded-xl bg-[#071A36] text-white flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#0B2B55] text-[#08D9F2] flex items-center justify-center shrink-0 border border-[#08D9F2]/30">
            <GitMerge size={18} />
          </div>
          <div>
            <div className="text-xs font-extrabold text-white">Multimodal AI Integration</div>
            <div className="text-[11px] text-slate-300">
              Equal-distribution late fusion probability combination across MRI (33.3%), PET (33.3%), and Clinical (33.3%)
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold text-[#08D9F2] shrink-0">
          <span>Tri-Class Outputs (CN · MCI · AD)</span>
          <ArrowRight size={14} />
        </div>
      </div>
    </div>
  );
}

