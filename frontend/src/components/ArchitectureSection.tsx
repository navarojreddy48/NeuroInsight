import {Scan, Crosshair, ClipboardList, Cpu, GitMerge, Filter, Layers, Brain, BarChart3, ArrowRight, ArrowDown} from 'lucide-react';

// Three input branches, preprocessing, feature extraction, multimodal fusion,
// classification into CN / MCI / AD, and an explanation for each modality.
export default function ArchitectureSection() {
  const inputs = [
    {title: '3D T1 MRI', desc: 'Brain structure', icon: Scan, color: 'text-[#078BFF] border-[#078BFF]/40'},
    {title: '3D 18F-AV45 PET', desc: 'Amyloid uptake', icon: Crosshair, color: 'text-[#A855F7] border-[#8B5CF6]/40'},
    {title: 'Clinical data', desc: 'Age, sex, education, APOE4, MMSE, ADAS-Cog 13, CDR', icon: ClipboardList, color: 'text-[#08D9F2] border-[#08D9F2]/40'},
  ];
  const stages = [
    {
      step: '01', title: 'Preprocessing', icon: Filter,
      points: ['Quality assessment', 'Spatial standardisation', 'Dimensional consistency checks', 'Intensity normalisation'],
    },
    {
      step: '02', title: 'Feature extraction', icon: Layers,
      points: ['3D networks read the MRI and the PET', 'Brain divided into 17 regions', 'Size and amyloid uptake of each region'],
    },
    {
      step: '03', title: 'Multimodal feature fusion', icon: GitMerge,
      points: ['Scan features adjusted for age and sex', 'Joined with the clinical data', 'A learned weight for each kind of data'],
    },
    {
      step: '04', title: 'Classification', icon: Cpu,
      points: ['Hybrid deep-learning network', 'A probability for each group', 'Predicted group = highest probability'],
    },
  ];
  const outputs = [
    {code: 'CN', name: 'Cognitively Normal', dot: 'bg-emerald-400', color: 'text-emerald-400'},
    {code: 'MCI', name: 'Mild Cognitive Impairment', dot: 'bg-[#078BFF]', color: 'text-[#078BFF]'},
    {code: 'AD', name: "Alzheimer's Disease", dot: 'bg-[#8B5CF6]', color: 'text-[#A855F7]'},
  ];
  const explain = [
    {title: 'MRI explanation', text: 'Regional brain map on the person’s own MRI: which region sizes moved the CN vs AD result.', icon: Brain},
    {title: 'PET explanation', text: 'Amyloid uptake in each region, compared with healthy people of the same age and sex.', icon: Crosshair},
    {title: 'Clinical explanation', text: 'Contribution of each clinical input. Effects add up exactly to the model’s score.', icon: BarChart3},
  ];

  return (
    <section id="architecture" className="bg-[#06152F] py-28 px-6 lg:px-12 text-white border-t border-[#0B2B55] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#078BFF]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto space-y-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#08D9F2] uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-[#08D9F2]" />
            <span>Proposed Architecture</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-white tracking-tight">How a result is made</h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Three input branches go through preprocessing and feature extraction, are fused into one representation, classified into CN, MCI or AD,
            and explained modality by modality.
          </p>
        </div>

        <div className="bg-[#0B2B55]/60 rounded-3xl border border-[#08D9F2]/25 p-6 lg:p-10 backdrop-blur-md shadow-2xl space-y-8">
          {/* inputs */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#08D9F2] mb-3">Inputs</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {inputs.map((inp) => {
                const Icon = inp.icon;
                return (
                  <div key={inp.title} className={`bg-[#06152F]/90 rounded-2xl p-4 border flex items-start gap-3 ${inp.color}`}>
                    <Icon size={20} className="shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-bold text-white">{inp.title}</div>
                      <div className="text-xs text-slate-400 leading-snug">{inp.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-center text-[#08D9F2]"><ArrowDown size={20} /></div>

          {/* four stages */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            {stages.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={s.step} className="relative bg-[#06152F] rounded-2xl p-5 border border-[#08D9F2]/30">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#078BFF] to-[#08D9F2] flex items-center justify-center text-white"><Icon size={18} /></div>
                    <div>
                      <span className="text-xs font-bold text-[#08D9F2] uppercase tracking-wider block">Stage {s.step}</span>
                      <h4 className="text-sm font-extrabold text-white">{s.title}</h4>
                    </div>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-300 leading-snug">
                    {s.points.map((p) => <li key={p} className="flex gap-2"><span className="text-[#08D9F2]">•</span><span>{p}</span></li>)}
                  </ul>
                  {i < stages.length - 1 && <ArrowRight size={18} className="hidden lg:block absolute -right-3.5 top-1/2 -translate-y-1/2 text-[#08D9F2] bg-[#0B2B55] rounded-full" />}
                </div>
              );
            })}
          </div>

          <div className="flex justify-center text-[#08D9F2]"><ArrowDown size={20} /></div>

          {/* outputs and explanations */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4">
              <div className="text-xs font-bold uppercase tracking-wider text-[#08D9F2] mb-3">Prediction with class probabilities</div>
              <div className="space-y-3">
                {outputs.map((o) => (
                  <div key={o.code} className="bg-[#06152F]/90 rounded-xl px-4 py-3 border border-[#0B2B55] flex items-center gap-3">
                    <span className={`w-2.5 h-2.5 rounded-full ${o.dot}`} />
                    <span className={`font-mono font-extrabold ${o.color}`}>{o.code}</span>
                    <span className="text-xs text-slate-300">{o.name}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-8">
              <div className="text-xs font-bold uppercase tracking-wider text-[#08D9F2] mb-3">Modality-specific explainability</div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {explain.map((e) => {
                  const Icon = e.icon;
                  return (
                    <div key={e.title} className="bg-[#06152F]/90 rounded-xl p-4 border border-[#0B2B55] h-full">
                      <div className="flex items-center gap-2 mb-1.5 text-[#08D9F2]"><Icon size={16} /><span className="text-sm font-bold text-white">{e.title}</span></div>
                      <p className="text-xs text-slate-400 leading-snug">{e.text}</p>
                    </div>
                  );
                })}
              </div>
              <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                3D Grad-CAM maps come from the network’s own MRI and PET parts. They are coarse and show what supported each part’s answer.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
