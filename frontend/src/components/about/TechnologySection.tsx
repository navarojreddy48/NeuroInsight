import {Brain, Scan, Flame, ClipboardCheck, ArrowRight} from 'lucide-react';

export default function TechnologySection() {
  const technologies = [
    {
      title: 'Deep Learning',
      subtitle: 'Neural Pattern Extraction',
      description: 'Deep learning architectures extract meaningful patterns from brain imaging and clinical information.',
      icon: Brain,
      color: '#078BFF',
      bgColor: 'bg-[#078BFF]/10 text-[#078BFF]',
      borderColor: 'border-[#078BFF]/20 hover:border-[#078BFF]/50',
      tag: 'Core ML Architecture'
    },
    {
      title: 'MRI Analysis',
      subtitle: 'T1 Morphometry & Atrophy',
      description: 'Analyze T1-weighted MRI images to explore structural brain characteristics.',
      icon: Scan,
      color: '#08D9F2',
      bgColor: 'bg-[#08D9F2]/10 text-[#08D9F2]',
      borderColor: 'border-[#08D9F2]/20 hover:border-[#08D9F2]/50',
      tag: 'Structural Imaging'
    },
    {
      title: 'Amyloid PET Analysis',
      subtitle: '18F-AV45 Radiotracer',
      description: 'Use 18F-AV45 PET imaging to study amyloid-related brain imaging patterns.',
      icon: Flame,
      color: '#8B5CF6',
      bgColor: 'bg-purple-100 text-[#8B5CF6]',
      borderColor: 'border-purple-200 hover:border-purple-400',
      tag: 'Molecular Imaging'
    },
    {
      title: 'Clinical Data Integration',
      subtitle: 'Demographics & Cognitive Scores',
      description: 'Integrate age, sex, education, MMSE, ADAS-Cog, CDR, and APOE4 information.',
      icon: ClipboardCheck,
      color: '#10B981',
      bgColor: 'bg-emerald-100 text-[#10B981]',
      borderColor: 'border-emerald-200 hover:border-emerald-400',
      tag: 'Multivariate Biomarkers'
    }
  ];

  return (
    <section id="technology" className="py-24 px-6 lg:px-12 bg-[#F3F8FF] text-[#10264A] relative">
      <div className="max-w-[1400px] mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#078BFF]/10 border border-[#078BFF]/20 text-xs font-bold text-[#078BFF] uppercase tracking-wider">
            Engineering &amp; Methods
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#10264A] tracking-tight">
            Technologies Powering NeuroInsight
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Harnessing specialized convolutional representations, radiotracer quantitation, and cognitive psychometrics in a calibrated analytical framework.
          </p>
        </div>

        {/* 4 Visually Balanced Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {technologies.map((tech) => {
            const Icon = tech.icon;
            return (
              <div
                key={tech.title}
                className={`group p-7 rounded-3xl bg-white border ${tech.borderColor} shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between transform hover:-translate-y-1.5`}
              >
                <div>
                  {/* Icon & Category Tag */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-12 h-12 rounded-2xl ${tech.bgColor} flex items-center justify-center transition-transform group-hover:scale-110 duration-200`}>
                      <Icon size={24} strokeWidth={2.2} />
                    </div>
                    <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                      {tech.tag}
                    </span>
                  </div>

                  {/* Feature Title & Subtitle */}
                  <h3 className="text-xl font-extrabold text-[#10264A] mb-1">
                    {tech.title}
                  </h3>
                  <div className="text-xs font-semibold text-[#078BFF] mb-3">
                    {tech.subtitle}
                  </div>

                  {/* Short Description */}
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {tech.description}
                  </p>
                </div>

                {/* Subtle Interactive Footer */}
                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-400 group-hover:text-[#078BFF] transition-colors">
                  <span>Learn Specifications</span>
                  <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

