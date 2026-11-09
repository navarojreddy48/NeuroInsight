import {Scan, Crosshair, ClipboardList, Cpu, GitMerge} from 'lucide-react';

export default function ArchitectureSection() {
  const inputs = [
    {
      title: 'T1 MRI',
      desc: 'Structural Brain Imaging',
      detail: 'High-resolution voxel grid for volumetric atrophy mapping',
      icon: Scan,
      badge: 'Input 01',
      badgeColor: 'text-[#078BFF] bg-[#078BFF]/10 border-[#078BFF]/30',
    },
    {
      title: '18F-AV45 PET',
      desc: 'Amyloid Imaging',
      detail: 'Molecular radiotracer uptake and cortical plaque retention',
      icon: Crosshair,
      badge: 'Input 02',
      badgeColor: 'text-[#8B5CF6] bg-[#8B5CF6]/10 border-[#8B5CF6]/30',
    },
    {
      title: 'Clinical Data',
      desc: 'Age, Sex, Education, MMSE, ADAS-Cog, CDR, APOE4',
      detail: 'Standardized neuropsychological and genetic biomarkers',
      icon: ClipboardList,
      badge: 'Input 03',
      badgeColor: 'text-[#08D9F2] bg-[#08D9F2]/10 border-[#08D9F2]/30',
    },
  ];

  const outputs = [
    {
      code: 'CN',
      name: 'Cognitively Normal',
      status: 'Normal Age-Expected Brain Status',
      color: 'border-emerald-500/40 text-emerald-400 bg-emerald-500/10',
      dot: 'bg-emerald-400',
    },
    {
      code: 'MCI',
      name: 'Mild Cognitive Impairment',
      status: 'Early Prodromal Window',
      color: 'border-[#078BFF]/50 text-[#078BFF] bg-[#078BFF]/10',
      dot: 'bg-[#078BFF]',
    },
    {
      code: 'AD',
      name: "Alzheimer's Disease",
      status: 'Established Plaque Pathology',
      color: 'border-[#8B5CF6]/50 text-[#A855F7] bg-[#8B5CF6]/10',
      dot: 'bg-[#8B5CF6]',
    },
  ];

  return (
    <section id="architecture" className="bg-[#06152F] py-28 px-6 lg:px-12 text-white border-t border-[#0B2B55] relative overflow-hidden">
      
      {/* Ambient Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#078BFF]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto space-y-16 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#08D9F2] uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-[#08D9F2]" />
            <span>Multimodal System Architecture</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-white tracking-tight">
            One Platform. Multiple Sources of Intelligence.
          </h2>
          <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed">
            A cohesive deep learning pipeline uniting anatomical 3D volumes, molecular radiotracer scans, and neuropsychological indices into calibrated predictions.
          </p>
        </div>

        {/* Scientific Architecture Diagram Flow */}
        <div className="bg-[#0B2B55]/60 rounded-3xl border border-[#08D9F2]/25 p-8 lg:p-12 backdrop-blur-md shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* COLUMN 1: THREE INPUT SOURCES (4 COLS) */}
            <div className="lg:col-span-4 space-y-4">
              <div className="text-xs font-bold uppercase tracking-wider text-[#08D9F2] flex items-center gap-2 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#08D9F2]" />
                <span>Input Modalities</span>
              </div>

              {inputs.map((inp) => {
                const Icon = inp.icon;
                return (
                  <div
                    key={inp.title}
                    className="bg-[#06152F]/90 rounded-2xl p-4 sm:p-5 border border-[#0B2B55] hover:border-[#08D9F2]/50 transition-all flex items-start gap-4 shadow-sm"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#0B2B55] border border-white/10 flex items-center justify-center text-[#08D9F2] shrink-0">
                      <Icon size={20} strokeWidth={2} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h4 className="text-sm font-bold text-white tracking-tight">{inp.title}</h4>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${inp.badgeColor}`}>
                          {inp.badge}
                        </span>
                      </div>
                      <p className="text-xs text-[#08D9F2] font-semibold">{inp.desc}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">{inp.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* COLUMN 2: MULTIMODAL FUSION & AI PREDICTION ENGINE (4 COLS) */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 border-y lg:border-y-0 lg:border-x border-[#08D9F2]/20 space-y-6 text-center">
              
              {/* Multimodal Fusion Engine */}
              <div className="w-full bg-[#06152F] rounded-2xl p-6 border border-[#08D9F2]/40 relative shadow-lg">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-tr from-[#078BFF] to-[#08D9F2] flex items-center justify-center text-white mb-3 shadow-[0_0_20px_rgba(8,217,242,0.4)]">
                  <GitMerge size={26} strokeWidth={2.2} />
                </div>
                <span className="text-[10px] font-bold text-[#08D9F2] uppercase tracking-wider block">Stage 01</span>
                <h4 className="text-base font-extrabold text-white mt-0.5">MULTIMODAL FUSION ENGINE</h4>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  Calibrated late-fusion ensemble uniting structural, metabolic, and clinical embeddings.
                </p>
              </div>

              {/* Connecting Flow Arrow */}
              <div className="flex items-center justify-center text-[#08D9F2]">
                <div className="w-0.5 h-6 bg-gradient-to-b from-[#08D9F2] to-[#078BFF]" />
              </div>

              {/* AI Prediction Engine */}
              <div className="w-full bg-[#06152F] rounded-2xl p-6 border border-[#078BFF]/40 relative shadow-lg">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-tr from-[#0B2B55] to-[#078BFF] border border-[#08D9F2]/40 flex items-center justify-center text-[#08D9F2] mb-3 shadow-[0_0_20px_rgba(7,139,255,0.3)]">
                  <Cpu size={26} strokeWidth={2.2} />
                </div>
                <span className="text-[10px] font-bold text-[#078BFF] uppercase tracking-wider block">Stage 02</span>
                <h4 className="text-base font-extrabold text-white mt-0.5">AI PREDICTION ENGINE</h4>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  3D deep neural network generating calibrated Softmax classification vectors.
                </p>
              </div>

            </div>

            {/* COLUMN 3: THREE TARGET CLASSIFICATIONS (4 COLS) */}
            <div className="lg:col-span-4 space-y-4">
              <div className="text-xs font-bold uppercase tracking-wider text-[#08D9F2] flex items-center gap-2 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#08D9F2]" />
                <span>Prediction Categories</span>
              </div>

              {outputs.map((out) => (
                <div
                  key={out.code}
                  className="bg-[#06152F]/90 rounded-2xl p-4 sm:p-5 border border-[#0B2B55] hover:border-[#08D9F2]/40 transition-all flex items-center justify-between shadow-sm"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2.5">
                      <span className={`w-2.5 h-2.5 rounded-full ${out.dot}`} />
                      <span className="text-lg font-mono font-extrabold text-white">{out.code}</span>
                    </div>
                    <div className="text-xs font-semibold text-slate-200">{out.name}</div>
                    <div className="text-[10px] text-slate-400">{out.status}</div>
                  </div>

                  <span className={`text-[11px] font-extrabold px-3 py-1 rounded-lg border font-mono ${out.color}`}>
                    Target
                  </span>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
