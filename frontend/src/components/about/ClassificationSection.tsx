import {ShieldCheck, AlertTriangle, AlertOctagon} from 'lucide-react';

export default function ClassificationSection() {
  const categories = [
    {
      code: 'CN',
      title: 'Cognitively Normal',
      stage: 'Baseline Control',
      description: 'Classification category representing cognitively normal subjects.',
      characteristics: [
        'Normal age-adjusted cognitive performance (MMSE 28-30)',
        'Intact medial temporal lobe volume on T1 MRI',
        'Minimal cortical beta-amyloid retention on PET'
      ],
      color: '#078BFF',
      icon: ShieldCheck,
      borderColor: 'border-[#078BFF]/30 hover:border-[#078BFF]',
      cardBg: 'bg-white',
      badgeBg: 'bg-[#078BFF]/10 text-[#078BFF]',
      accentGlow: 'from-[#078BFF]/10 to-transparent',
      brainVisual: {
        glow: '#078BFF',
        primary: '#078BFF',
        secondary: '#38BDF8',
      }
    },
    {
      code: 'MCI',
      title: 'Mild Cognitive Impairment',
      stage: 'Prodromal / Intermediate',
      description: 'Classification category representing subjects with mild cognitive impairment.',
      characteristics: [
        'Objective memory impairment with preserved daily function',
        'Subtle hippocampal/entorhinal volume shrinkage',
        'Intermediate or localized amyloid tracer deposition'
      ],
      color: '#08D9F2',
      icon: AlertTriangle,
      borderColor: 'border-[#08D9F2]/30 hover:border-[#08D9F2]',
      cardBg: 'bg-white',
      badgeBg: 'bg-[#08D9F2]/10 text-[#08D9F2]',
      accentGlow: 'from-[#08D9F2]/10 to-transparent',
      brainVisual: {
        glow: '#08D9F2',
        primary: '#08D9F2',
        secondary: '#8B5CF6',
      }
    },
    {
      code: 'AD',
      title: "Alzheimer's Disease",
      stage: 'Clinical Dementia',
      description: "Classification category representing subjects classified within the Alzheimer's disease group.",
      characteristics: [
        'Significant cognitive decline affecting multiple domains',
        'Pronounced cerebral cortical atrophy & ventricular enlargement',
        'Extensive diffuse neocortical amyloid plaque accumulation'
      ],
      color: '#8B5CF6',
      icon: AlertOctagon,
      borderColor: 'border-[#8B5CF6]/30 hover:border-[#8B5CF6]',
      cardBg: 'bg-white',
      badgeBg: 'bg-purple-100 text-[#8B5CF6]',
      accentGlow: 'from-[#8B5CF6]/10 to-transparent',
      brainVisual: {
        glow: '#8B5CF6',
        primary: '#8B5CF6',
        secondary: '#C084FC',
      }
    }
  ];

  return (
    <section id="classification" className="py-24 px-6 lg:px-12 bg-[#F3F8FF] text-[#10264A] relative">
      <div className="max-w-[1400px] mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#078BFF]/10 border border-[#078BFF]/20 text-xs font-bold text-[#078BFF] uppercase tracking-wider">
            Diagnostic Taxonomy
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#10264A] tracking-tight">
            Three Prediction Categories
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            NeuroInsight investigates classification boundaries across the three primary clinical diagnostic states defined by the research criteria.
          </p>
        </div>

        {/* 3 EQUAL-SIZED CARDS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.code}
                className={`group p-8 rounded-3xl ${cat.cardBg} border ${cat.borderColor} shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between transform hover:-translate-y-1.5 relative overflow-hidden`}
              >
                {/* Top Subtle Gradient */}
                <div className={`absolute top-0 left-0 right-0 h-32 bg-gradient-to-b ${cat.accentGlow} pointer-events-none`} />

                <div className="relative z-10 space-y-6">
                  {/* Header: Code & Category Icon */}
                  <div className="flex items-center justify-between">
                    <span className="text-4xl font-black tracking-tight" style={{color: cat.color}}>
                      {cat.code}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center" style={{color: cat.color}}>
                      <Icon size={20} />
                    </div>
                  </div>

                  {/* Brain Scientific Illustration Visual */}
                  <div className="h-44 w-full rounded-2xl bg-[#06152F] flex items-center justify-center p-4 relative overflow-hidden shadow-inner border border-slate-800">
                    <svg viewBox="0 0 200 150" className="w-full h-full drop-shadow-md" fill="none">
                      {/* Ambient background radiance */}
                      <circle cx="100" cy="75" r="45" fill={cat.brainVisual.glow} opacity="0.2" filter="blur(14px)" />
                      
                      {/* Cerebral Cortex Silhouette */}
                      <path
                        d="M100 25 
                           C75 25, 45 45, 38 75 
                           C30 102, 42 122, 60 135 
                           C70 142, 90 144, 100 144 
                           C110 144, 130 142, 140 135 
                           C158 122, 170 102, 162 75 
                           C155 45, 125 25, 100 25 Z"
                        fill="#0B2B55"
                        stroke={cat.brainVisual.primary}
                        strokeWidth="1.8"
                        opacity="0.9"
                      />

                      {/* Longitudinal Fissure */}
                      <line x1="100" y1="25" x2="100" y2="140" stroke={cat.brainVisual.secondary} strokeWidth="1.5" strokeDasharray="3 3" opacity="0.7" />

                      {/* Sulci Convolutions */}
                      <path d="M65 50 C60 62, 70 75, 60 88" stroke={cat.brainVisual.primary} strokeWidth="1.2" opacity="0.75" />
                      <path d="M135 50 C140 62, 130 75, 140 88" stroke={cat.brainVisual.primary} strokeWidth="1.2" opacity="0.75" />
                      <path d="M78 105 C85 115, 95 120, 100 125" stroke={cat.brainVisual.secondary} strokeWidth="1.2" opacity="0.75" />
                      <path d="M122 105 C115 115, 105 120, 100 125" stroke={cat.brainVisual.secondary} strokeWidth="1.2" opacity="0.75" />

                      {/* Synaptic Nodes */}
                      <circle cx="100" cy="40" r="3" fill="#FFFFFF" />
                      <circle cx="70" cy="65" r="2.5" fill={cat.brainVisual.primary} />
                      <circle cx="130" cy="65" r="2.5" fill={cat.brainVisual.primary} />
                      <circle cx="85" cy="95" r="2.5" fill={cat.brainVisual.secondary} />
                      <circle cx="115" cy="95" r="2.5" fill={cat.brainVisual.secondary} />
                    </svg>

                    <span className="absolute bottom-2 right-3 text-[9px] font-mono text-slate-400">
                      Modality Profile: {cat.code}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <span className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${cat.badgeBg} mb-2`}>
                      {cat.stage}
                    </span>
                    <h3 className="text-xl font-extrabold text-[#10264A] mb-1">
                      {cat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      {cat.description}
                    </p>
                  </div>

                  {/* Characteristics Checklist */}
                  <div className="pt-4 border-t border-slate-100 space-y-2">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Key Clinical Indicators:
                    </div>
                    {cat.characteristics.map((char) => (
                      <div key={char} className="flex items-start gap-2 text-xs text-slate-600">
                        <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{backgroundColor: cat.color}} />
                        <span>{char}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative z-10 pt-6 mt-6 border-t border-slate-100 text-xs text-slate-400 font-medium">
                  Standardized ADNI clinical diagnosis reference
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

