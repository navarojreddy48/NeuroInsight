import {Scan, Crosshair, Database, BarChart3, ArrowRight} from 'lucide-react';

export default function FeaturesSection() {
  const features = [
    {
      title: 'MRI Analysis',
      badge: 'Structural Imaging',
      desc: "Measures the size of 17 brain regions on a T1-weighted MRI.",
      details: "The regions include the hippocampus, which often shrinks in Alzheimer’s disease.",
      icon: Scan,
      color: 'blue',
    },
    {
      title: 'Amyloid PET Analysis',
      badge: 'Molecular Tracer',
      desc: "Measures tracer uptake in the same regions on an AV45 PET.",
      details: "Uptake is compared with the cerebellum, which is the reference region.",
      icon: Crosshair,
      color: 'purple',
    },
    {
      title: 'Clinical Data Integration',
      badge: 'Multi-Variable Vector',
      desc: "Uses age, sex, MMSE, ADAS-Cog, CDR, education and APOE4.",
      details: "Scores should come from the visit closest to the scans.",
      icon: Database,
      color: 'emerald',
    },
    {
      title: 'Explainable AI',
      badge: 'Visual & Feature XAI',
      desc: "Shows what moved each result, on the person’s own scan.",
      details: "Effects add up exactly to the model’s score.",
      icon: BarChart3,
      color: 'cyan',
    },
  ];

  return (
    <section id="features" className="bg-[#F3F8FF] py-24 sm:py-32 px-6 lg:px-12 text-[#10264A] border-t border-[#CBDDF5]">
      <div className="max-w-[1400px] mx-auto space-y-16">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-[#078BFF]" />
            <span>Platform Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-[#0B2B55] tracking-tight">
            What NeuroInsight does
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] font-normal leading-relaxed">
            It measures, predicts and explains, all on your own computer.
          </p>
        </div>

        {/* 4 Premium Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="bg-white rounded-2xl p-7 border border-[#CBDDF5] shadow-sm hover:shadow-xl hover:border-[#078BFF]/50 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-13 h-13 rounded-2xl bg-[#E2EEFE] border border-[#BFD9FC] flex items-center justify-center text-[#078BFF] group-hover:bg-[#078BFF] group-hover:text-white transition-colors shadow-sm">
                      <Icon size={24} strokeWidth={1.8} />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F3F8FF] text-[#078BFF] border border-[#CBDDF5]">
                      {feat.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#0B2B55] mb-2 group-hover:text-[#078BFF] transition-colors">
                    {feat.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#10264A] font-medium leading-relaxed mb-3">
                    {feat.desc}
                  </p>

                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {feat.details}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs font-bold text-[#078BFF] group-hover:translate-x-1 transition-transform">
                  <span>Explore Technology</span>
                  <ArrowRight size={13} strokeWidth={2.5} />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

