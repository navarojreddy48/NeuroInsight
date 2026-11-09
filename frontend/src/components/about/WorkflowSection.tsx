import {UploadCloud, ClipboardCheck, Sliders, Cpu, Sparkles} from 'lucide-react';

export default function WorkflowSection() {
  const steps = [
    {
      number: '01',
      title: 'Image Upload',
      description: 'Ingest high-resolution T1-weighted structural MRI and 18F-AV45 amyloid PET volumetric volumes.',
      icon: UploadCloud,
      color: '#078BFF',
    },
    {
      number: '02',
      title: 'Clinical Data Integration',
      description: 'Incorporate subject age, sex, education, and validated cognitive scores (MMSE, ADAS-Cog, CDR, APOE4).',
      icon: ClipboardCheck,
      color: '#08D9F2',
    },
    {
      number: '03',
      title: 'Image & Data Preprocessing',
      description: 'Execute skull-stripping, spatial alignment to MNI152 template, voxel intensity z-scoring, and imputation.',
      icon: Sliders,
      color: '#3B82F6',
    },
    {
      number: '04',
      title: 'Multimodal AI Prediction',
      description: 'Forward joint embeddings through the deep learning classifier to yield calibrated CN, MCI, and AD probabilities.',
      icon: Cpu,
      color: '#8B5CF6',
    },
    {
      number: '05',
      title: 'Explainable Results',
      description: 'Generate Grad-CAM activation heatmaps across cortical regions and SHAP game-theoretic feature attributions.',
      icon: Sparkles,
      color: '#08D9F2',
    },
  ];

  return (
    <section id="workflow" className="py-24 px-6 lg:px-12 bg-[#F3F8FF] text-[#10264A] relative">
      <div className="max-w-[1400px] mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#078BFF]/10 border border-[#078BFF]/20 text-xs font-bold text-[#078BFF] uppercase tracking-wider">
            Operational Protocol
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#10264A] tracking-tight">
            From Brain Imaging to Explainable Insights
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            A 5-stage sequential architecture ensuring high data integrity, robust feature extraction, and verifiable model accountability.
          </p>
        </div>

        {/* 5-STEP HORIZONTAL WORKFLOW */}
        <div className="relative">
          {/* Desktop Connecting Line behind circles */}
          <div className="hidden lg:block absolute top-10 left-[10%] right-[10%] h-1 bg-gradient-to-r from-[#078BFF] via-[#08D9F2] to-[#8B5CF6] -z-0 opacity-40 rounded-full" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 relative z-10">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="group bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center space-y-4 transform hover:-translate-y-1.5"
                >
                  {/* Numbered Circle & Icon */}
                  <div className="relative">
                    <div
                      className="w-20 h-20 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg transition-transform group-hover:scale-105 duration-200"
                      style={{
                        backgroundColor: '#06152F',
                        border: `2px solid ${step.color}`
                      }}
                    >
                      <Icon size={28} strokeWidth={2.2} style={{color: step.color}} />
                    </div>
                    {/* Badge Number */}
                    <span
                      className="absolute -top-2 -right-2 w-7 h-7 rounded-full text-xs font-black flex items-center justify-center text-[#06152F] shadow"
                      style={{backgroundColor: step.color}}
                    >
                      {step.number}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2">
                    <h3 className="text-base font-extrabold text-[#10264A] leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed font-normal">
                      {step.description}
                    </p>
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

