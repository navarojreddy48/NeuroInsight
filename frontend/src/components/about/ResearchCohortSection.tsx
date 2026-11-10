import {Brain, Layers, Activity, Boxes, AlertCircle} from 'lucide-react';

export default function ResearchCohortSection() {
  const diagnosticSpectrum = [
    {
      group: 'CN (Cognitively Normal)',
      stage: 'Normal Control Baseline',
      color: '#078BFF',
      desc: 'Normal cognitive function, intact hippocampal volume on T1 MRI, and negative cortical amyloid radiotracer retention.',
    },
    {
      group: 'MCI (Mild Cognitive Impairment)',
      stage: 'Prodromal Continuum',
      color: '#08D9F2',
      desc: 'Measurable memory deficit with preserved functional independence, localized medial temporal atrophy, and intermediate amyloid burden.',
    },
    {
      group: "AD (Alzheimer's Disease)",
      stage: 'Clinical Dementia',
      color: '#8B5CF6',
      desc: 'Significant multi-domain cognitive decline, pronounced temporoparietal cortical atrophy, and elevated neocortical amyloid deposition.',
    },
  ];

  return (
    <section id="cohort" className="py-24 px-6 lg:px-12 bg-white text-[#10264A] relative">
      <div className="max-w-[1400px] mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#078BFF]/10 border border-[#078BFF]/20 text-xs font-bold text-[#078BFF] uppercase tracking-wider">
            Diagnostic Classification Framework
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#10264A] tracking-tight">
            Diagnostic Classification Continuum
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            A trilateral classification framework designed to differentiate cross-domain neuroimaging and clinical patterns across the Alzheimer’s disease trajectory.
          </p>
        </div>

        {/* 4 SUMMARY ARCHITECTURE CARDS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="p-6 rounded-3xl bg-[#F3F8FF] border border-blue-100 flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#078BFF]/10 text-[#078BFF] flex items-center justify-center shrink-0">
              <Brain size={28} strokeWidth={2.2} />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-[#10264A]">128³</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Structural MRI Grid</div>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-[#F3F8FF] border border-blue-100 flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-cyan-100 text-[#08D9F2] flex items-center justify-center shrink-0">
              <Layers size={28} strokeWidth={2.2} />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-[#10264A]">18F-AV45</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Amyloid PET Tracer</div>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-[#F3F8FF] border border-blue-100 flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-purple-100 text-[#8B5CF6] flex items-center justify-center shrink-0">
              <Activity size={28} strokeWidth={2.2} />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-[#10264A]">15-D</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Clinical Vector</div>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-[#F3F8FF] border border-blue-100 flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#078BFF]/15 text-[#078BFF] flex items-center justify-center shrink-0">
              <Boxes size={28} strokeWidth={2.2} />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-[#10264A]">3 Classes</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Softmax Spectrum</div>
            </div>
          </div>

        </div>

        {/* DETAILED CLASS DISTRIBUTION STRIP */}
        <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-[#10264A]">Trilateral Spectrum Representation</h3>
              <p className="text-xs text-slate-500">Each diagnostic stratum captures distinct biological and psychometric disease manifestations.</p>
            </div>
            <span className="text-xs font-mono font-bold text-[#078BFF] px-3 py-1 bg-white rounded-lg border border-slate-200 shrink-0">
              Trilateral Softmax Architecture
            </span>
          </div>

          {/* Segmented Progress Bar */}
          <div className="h-4 rounded-full overflow-hidden flex bg-slate-200">
            <div className="h-full bg-[#078BFF] w-1/3" title="CN: Baseline Control" />
            <div className="h-full bg-[#08D9F2] w-1/3" title="MCI: Prodromal Continuum" />
            <div className="h-full bg-[#8B5CF6] w-1/3" title="AD: Clinical Dementia" />
          </div>

          {/* 3 Detail Cards for Each group */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            {diagnosticSpectrum.map((item) => (
              <div key={item.group} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full" style={{backgroundColor: item.color}} />
                    <span className="text-sm font-bold text-[#10264A]">{item.group.split(' ')[0]}</span>
                  </div>
                  <span className="text-xs font-bold text-slate-500">
                    {item.stage}
                  </span>
                </div>
                <div className="text-xs font-semibold text-slate-600">{item.group}</div>
                <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* EXPLICIT RESEARCH DISCLAIMER BANNER */}
        <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-4">
          <AlertCircle size={22} className="text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="text-sm font-bold">Investigational Decision-Support Disclaimer</h4>
            <p className="text-xs text-amber-800 leading-relaxed">
              NeuroInsight is an experimental deep learning research framework developed for academic analysis and multimodal explainability investigation. Predictions represent probabilistic subnetwork consensus and do not constitute an autonomous medical device or clinical diagnostic finding.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
