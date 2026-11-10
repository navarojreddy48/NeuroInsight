import {Scan, Database, BrainCircuit, ArrowUpRight} from 'lucide-react';

export default function PlatformOverview() {
  const cards = [
    {
      step: '01',
      title: 'Brain Imaging',
      tagline: 'Structural & Molecular Phenotyping',
      description: 'Analyze structural MRI and amyloid PET imaging to explore different characteristics of the brain.',
      details: [
        'T1-weighted high-resolution structural MRI',
        '18F-AV45 Amyloid radiotracer distribution',
        'Spatial normalization & intensity standardization'
      ],
      icon: Scan,
      badgeColor: 'text-[#078BFF] bg-[#078BFF]/10 border-[#078BFF]/20',
      gradient: 'from-[#078BFF]/5 to-transparent',
      borderColor: 'border-[#078BFF]/20 hover:border-[#078BFF]/50',
      iconBg: 'bg-[#078BFF]/10 text-[#078BFF]'
    },
    {
      step: '02',
      title: 'Clinical Integration',
      tagline: 'Cognitive & Genetic Biomarkers',
      description: 'Combine demographic, cognitive, and genetic information to support multimodal analysis.',
      details: [
        'Standardized cognitive batteries (MMSE & ADAS-Cog)',
        'Clinical Dementia Rating (CDR Global staging)',
        'APOE-ε4 allelic risk quantification & age factors'
      ],
      icon: Database,
      badgeColor: 'text-[#08D9F2] bg-[#08D9F2]/10 border-[#08D9F2]/20',
      gradient: 'from-[#08D9F2]/5 to-transparent',
      borderColor: 'border-[#08D9F2]/20 hover:border-[#08D9F2]/50',
      iconBg: 'bg-[#08D9F2]/10 text-[#08D9F2]'
    },
    {
      step: '03',
      title: 'Intelligent Prediction',
      tagline: 'Multimodal Deep Learning',
      description: 'Apply multimodal deep learning to classify subjects into CN, MCI, and AD categories.',
      details: [
        'Calibrated late-fusion linear probability combination',
        'Cognitively Normal (CN) baseline differentiation',
        'MCI prodromal and AD clinical severity mapping'
      ],
      icon: BrainCircuit,
      badgeColor: 'text-[#8B5CF6] bg-[#8B5CF6]/10 border-[#8B5CF6]/20',
      gradient: 'from-[#8B5CF6]/5 to-transparent',
      borderColor: 'border-[#8B5CF6]/20 hover:border-[#8B5CF6]/50',
      iconBg: 'bg-[#8B5CF6]/10 text-[#8B5CF6]'
    }
  ];

  return (
    <section id="overview" className="py-24 px-6 lg:px-12 bg-white text-[#10264A] border-b border-slate-100">
      <div className="max-w-[1400px] mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#078BFF]/10 border border-[#078BFF]/20 text-xs font-bold text-[#078BFF] uppercase tracking-wider">
            Architecture Pillars
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#10264A] tracking-tight">
            Understanding NeuroInsight
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            A tripartite computational pipeline harmonizing multi-source neurobiological signals into a transparent, unified classification architecture.
          </p>
        </div>

        {/* 3 Large Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className={`group relative p-8 rounded-3xl bg-gradient-to-b ${card.gradient} bg-white border ${card.borderColor} shadow-lg shadow-slate-200/50 hover:shadow-xl transition-all duration-300 flex flex-col justify-between`}
              >
                <div>
                  {/* Top Bar: Icon & Step Number */}
                  <div className="flex items-center justify-between mb-8">
                    <div className={`w-14 h-14 rounded-2xl ${card.iconBg} flex items-center justify-center transition-transform group-hover:scale-110 duration-200`}>
                      <Icon size={28} strokeWidth={2.2} />
                    </div>
                    <span className="text-3xl font-black text-slate-200 group-hover:text-slate-300 transition-colors">
                      {card.step}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <div className="space-y-1 mb-4">
                    <span className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${card.badgeColor}`}>
                      {card.tagline}
                    </span>
                    <h3 className="text-2xl font-extrabold text-[#10264A] pt-1">
                      {card.title}
                    </h3>
                  </div>

                  {/* Primary Description */}
                  <p className="text-sm text-slate-600 leading-relaxed font-normal mb-6">
                    {card.description}
                  </p>

                  {/* Specific Functional Points */}
                  <ul className="space-y-2.5 pt-4 border-t border-slate-100">
                    {card.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2.5 text-xs text-slate-500">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#078BFF] mt-1.5 shrink-0" />
                        <span className="leading-snug">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Subtle Card Footer Indicator */}
                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#078BFF] group-hover:text-[#08D9F2] transition-colors">
                  <span>Explore Modality</span>
                  <ArrowUpRight size={16} className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

