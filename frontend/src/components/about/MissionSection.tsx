import {Cpu, Network, Eye, Layers, Dna, Activity} from 'lucide-react';

export default function MissionSection() {
  const highlights = [
    {
      title: 'AI-Driven Research',
      description: 'Investigating deep learning architectures to discover complex neurodegenerative patterns across patient cohorts.',
      icon: Cpu,
      accent: 'from-[#078BFF]/10 to-[#08D9F2]/10',
      iconColor: 'text-[#078BFF]',
      border: 'border-[#078BFF]/20',
    },
    {
      title: 'Multimodal Intelligence',
      description: 'Synthesizing complementary modalities including volumetric T1 MRI, amyloid PET radiotracers, and clinical scores.',
      icon: Network,
      accent: 'from-[#08D9F2]/10 to-[#078BFF]/10',
      iconColor: 'text-[#08D9F2]',
      border: 'border-[#08D9F2]/20',
    },
    {
      title: 'Explainable Predictions',
      description: 'Providing visual heatmaps and feature attribution metrics to ensure complete methodological transparency.',
      icon: Eye,
      accent: 'from-[#8B5CF6]/10 to-[#078BFF]/10',
      iconColor: 'text-[#8B5CF6]',
      border: 'border-[#8B5CF6]/20',
    },
  ];

  return (
    <section id="mission" className="py-24 px-6 lg:px-12 bg-[#F3F8FF] text-[#10264A] relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT COLUMN: MISSION STATEMENT & 3 HIGHLIGHTS */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#078BFF]/10 border border-[#078BFF]/20 text-xs font-bold text-[#078BFF] uppercase tracking-wider">
                Platform Purpose
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#10264A] tracking-tight">
                Our Mission
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                To explore the potential of artificial intelligence in neuroscience by combining advanced medical imaging, clinical information, and deep learning techniques to support Alzheimer's disease research.
              </p>
            </div>

            {/* Three Supporting Highlights */}
            <div className="space-y-4">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className={`p-5 rounded-2xl bg-white border ${item.border} shadow-sm hover:shadow-md transition-all duration-200 flex items-start gap-4`}
                  >
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.accent} flex items-center justify-center ${item.iconColor} shrink-0`}>
                      <Icon size={22} strokeWidth={2.2} />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-base font-bold text-[#10264A]">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: SCIENTIFIC ILLUSTRATION CONNECTING BRAIN TO MRI, PET, AND CLINICAL DATA */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="relative w-full max-w-[540px] p-8 rounded-3xl bg-white border border-blue-100 shadow-xl shadow-blue-500/5">
              
              {/* Header Label inside illustration */}
              <div className="text-center pb-6 border-b border-slate-100">
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#078BFF]">
                  Multimodal Data Convergence
                </span>
                <p className="text-xs text-slate-400 mt-1">
                  Synchronous integration of anatomical, molecular, and cognitive streams
                </p>
              </div>

              {/* Connected Diagram Canvas */}
              <div className="relative my-6 flex flex-col items-center justify-center min-h-[360px]">
                {/* SVG Connecting Vectors */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 460 360" fill="none">
                  {/* MRI to Center */}
                  <path d="M100 70 C160 70, 170 180, 230 180" stroke="#078BFF" strokeWidth="2.5" strokeDasharray="5 5" opacity="0.8" />
                  {/* PET to Center */}
                  <path d="M360 70 C300 70, 290 180, 230 180" stroke="#8B5CF6" strokeWidth="2.5" strokeDasharray="5 5" opacity="0.8" />
                  {/* Clinical to Center */}
                  <path d="M230 310 L230 225" stroke="#08D9F2" strokeWidth="2.5" strokeDasharray="5 5" opacity="0.8" />
                  {/* Concentric Signal Rings */}
                  <circle cx="230" cy="180" r="55" stroke="#078BFF" strokeWidth="1" opacity="0.3" />
                  <circle cx="230" cy="180" r="70" stroke="#08D9F2" strokeWidth="1" strokeDasharray="4 4" opacity="0.25" />
                </svg>

                {/* Top Left Node: MRI Scan */}
                <div className="absolute top-2 left-2 sm:left-4 z-10 w-40 p-3 bg-[#F3F8FF] border border-[#078BFF]/30 rounded-2xl shadow-sm hover:scale-105 transition-transform">
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className="w-6 h-6 rounded-lg bg-[#078BFF]/15 text-[#078BFF] flex items-center justify-center">
                      <Layers size={14} />
                    </div>
                    <span className="text-[11px] font-extrabold text-[#10264A]">MRI (T1) Scan</span>
                  </div>
                  <div className="text-[10px] text-slate-500 font-medium">Volumetric Brain Anatomy</div>
                  <div className="mt-2 h-1 w-full bg-[#078BFF]/20 rounded-full overflow-hidden">
                    <div className="h-full bg-[#078BFF] w-4/5 rounded-full" />
                  </div>
                </div>

                {/* Top Right Node: PET Scan */}
                <div className="absolute top-2 right-2 sm:right-4 z-10 w-40 p-3 bg-purple-50/70 border border-purple-200 rounded-2xl shadow-sm hover:scale-105 transition-transform">
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className="w-6 h-6 rounded-lg bg-purple-100 text-[#8B5CF6] flex items-center justify-center">
                      <Activity size={14} />
                    </div>
                    <span className="text-[11px] font-extrabold text-[#10264A]">PET (18F-AV45)</span>
                  </div>
                  <div className="text-[10px] text-slate-500 font-medium">Amyloid Tracer Density</div>
                  <div className="mt-2 h-1 w-full bg-purple-200 rounded-full overflow-hidden">
                    <div className="h-full bg-[#8B5CF6] w-3/5 rounded-full" />
                  </div>
                </div>

                {/* Center Hub: AI Brain Core */}
                <div className="relative z-20 w-28 h-28 rounded-3xl bg-[#06152F] border-2 border-[#08D9F2] shadow-xl shadow-[#08D9F2]/20 flex flex-col items-center justify-center text-center p-2">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#078BFF] to-[#08D9F2] text-[#06152F] flex items-center justify-center mb-1">
                    <Cpu size={22} strokeWidth={2.2} />
                  </div>
                  <span className="text-[10px] font-extrabold text-white">AI Fusion</span>
                  <span className="text-[8px] text-[#08D9F2] font-semibold uppercase">Core Engine</span>
                </div>

                {/* Bottom Node: Clinical Assessment */}
                <div className="absolute bottom-1 z-10 w-44 p-3 bg-cyan-50/80 border border-cyan-200 rounded-2xl shadow-sm hover:scale-105 transition-transform text-center">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <div className="w-6 h-6 rounded-lg bg-cyan-100 text-[#08D9F2] flex items-center justify-center">
                      <Dna size={14} />
                    </div>
                    <span className="text-[11px] font-extrabold text-[#10264A]">Clinical Data</span>
                  </div>
                  <div className="text-[10px] text-slate-500">MMSE · CDR · ADAS-Cog · APOE4</div>
                </div>
              </div>

              {/* Bottom Caption */}
              <div className="pt-4 border-t border-slate-100 text-center">
                <span className="text-xs text-slate-500 font-medium">
                  Continuous multimodal synthesis feeds the predictive deep neural architecture.
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

