import {ArrowRight, Cpu, Network, BarChart3, ArrowUpRight} from 'lucide-react';

export default function AboutSection() {
  const cards = [
    {
      title: 'AI & Deep Learning',
      desc: 'Advanced deep learning techniques for brain imaging analysis.',
      subtext: '3D Volumetric Neural Nets',
      icon: Cpu,
    },
    {
      title: 'Multimodal Intelligence',
      desc: 'Integration of MRI, PET, and clinical information.',
      subtext: 'Tri-Modal Late Fusion',
      icon: Network,
    },
    {
      title: 'Explainable AI',
      desc: 'Interpretable visualizations and feature-level insights.',
      subtext: 'Grad-CAM & SHAP Metrics',
      icon: BarChart3,
    },
  ];

  return (
    <section id="about" className="bg-white py-24 sm:py-32 px-6 lg:px-12 text-[#10264A]">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Narrative & Learn More */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-[#078BFF]" />
              <span>About Platform</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#10264A] tracking-tight leading-[1.2]">
              Advancing Neuroscience Through{' '}
              <span className="text-[#0B2B55]">Intelligent</span>{' '}
              <span className="text-[#078BFF]">Technology</span>
            </h2>

            <p className="text-base sm:text-lg text-[#64748B] leading-relaxed font-normal">
              NeuroInsight is an explainable multimodal AI research platform that integrates structural brain imaging, amyloid PET imaging, and clinical information to study Alzheimer's disease classification.
            </p>

            <p className="text-sm text-[#64748B] leading-relaxed">
              By combining macroscopic structural neuroanatomy from T1-weighted MRI, molecular biomarker kinetics from 18F-AV45 PET, and quantitative neuropsychological assessments, NeuroInsight supports reproducible neuroscience investigation.
            </p>

            <div className="pt-2">
              <a
                href="#features"
                className="inline-flex items-center gap-3 bg-[#0B2B55] hover:bg-[#06152F] text-white font-semibold text-sm sm:text-base px-8 py-3.5 rounded-xl shadow-lg shadow-[#0B2B55]/15 transition-all duration-200 transform hover:-translate-y-0.5"
              >
                <span>Learn More</span>
                <ArrowRight size={17} className="text-[#08D9F2]" strokeWidth={2.5} />
              </a>
            </div>
          </div>

          {/* Right Column: Three Compact Feature Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {cards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="bg-[#F3F8FF] rounded-2xl p-7 border border-[#D9E8F9] hover:border-[#078BFF]/40 hover:shadow-xl hover:shadow-[#078BFF]/10 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#E2EEFE] border border-[#BFD9FC] flex items-center justify-center text-[#078BFF] group-hover:bg-[#078BFF] group-hover:text-white transition-colors mb-6 shadow-sm">
                      <Icon size={24} strokeWidth={1.8} />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-[#10264A] mb-2.5 group-hover:text-[#0B2B55]">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                  
                  <div className="mt-6 pt-4 border-t border-[#D9E8F9] text-xs font-semibold text-[#078BFF] flex items-center justify-between group-hover:translate-x-0.5 transition-transform">
                    <span>{card.subtext}</span>
                    <ArrowUpRight size={14} />
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}

