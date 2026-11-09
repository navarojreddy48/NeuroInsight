import {UploadCloud, ClipboardList, Layers, Cpu, BarChart3} from 'lucide-react';

export default function WorkflowSection() {
  const steps = [
    {
      num: '01',
      title: 'Data Upload',
      subtitle: 'MRI and PET Imaging',
      desc: 'Upload 3D T1-weighted MRI volumes paired with 18F-AV45 Amyloid PET scans in standard medical formats.',
      icon: UploadCloud,
    },
    {
      num: '02',
      title: 'Clinical Information',
      subtitle: 'Enter Clinical Variables',
      desc: 'Input optional neuropsychological assessments (MMSE, ADAS-Cog 13, CDR) and genetic factors (APOE4).',
      icon: ClipboardList,
    },
    {
      num: '03',
      title: 'Preprocessing',
      subtitle: 'Prepare Imaging & Inputs',
      desc: 'Standardize tensors to 128³ voxel grids, intensity normalization, and continuous feature scaling.',
      icon: Layers,
    },
    {
      num: '04',
      title: 'AI Prediction',
      subtitle: 'Deep Learning Analysis',
      desc: 'Multimodal late-fusion neural network calculates calibrated Softmax probabilities across CN, MCI, and AD.',
      icon: Cpu,
    },
    {
      num: '05',
      title: 'Explainable Results',
      subtitle: 'Model Interpretation',
      desc: 'Generate interactive 3D Grad-CAM cortical activation maps and game-theoretic SHAP feature attributions.',
      icon: BarChart3,
    },
  ];

  return (
    <section className="bg-white py-24 sm:py-32 px-6 lg:px-12 text-[#10264A] border-t border-[#CBDDF5]">
      <div className="max-w-[1400px] mx-auto space-y-16">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-[#078BFF]" />
            <span>End-to-End Workflow</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-[#0B2B55] tracking-tight">
            How NeuroInsight Works
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] font-normal leading-relaxed">
            A reproducible five-stage protocol translating raw neuroimaging data and clinical markers into explainable classification insights.
          </p>
        </div>

        {/* 5-Step Horizontal Workflow */}
        <div className="relative">
          
          {/* Horizontal Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-10 left-12 right-12 h-0.5 bg-gradient-to-r from-[#078BFF]/20 via-[#08D9F2]/40 to-[#078BFF]/20 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
            {steps.map((st) => {
              const Icon = st.icon;
              return (
                <div
                  key={st.num}
                  className="bg-[#F3F8FF] rounded-2xl p-6 border border-[#CBDDF5] hover:border-[#078BFF]/50 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    {/* Numbered Circle & Icon Header */}
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-10 h-10 rounded-full bg-white border border-[#CBDDF5] shadow-sm flex items-center justify-center font-mono font-extrabold text-sm text-[#078BFF] group-hover:bg-[#078BFF] group-hover:text-white transition-colors">
                        {st.num}
                      </div>
                      <div className="w-9 h-9 rounded-xl bg-[#E2EEFE] text-[#078BFF] flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Icon size={18} strokeWidth={2} />
                      </div>
                    </div>

                    <h3 className="text-base font-extrabold text-[#0B2B55] mb-1">
                      {st.title}
                    </h3>

                    <p className="text-xs font-semibold text-[#078BFF] mb-3">
                      {st.subtitle}
                    </p>

                    <p className="text-xs text-[#64748B] leading-relaxed">
                      {st.desc}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[#CBDDF5]/60 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Step {st.num}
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

