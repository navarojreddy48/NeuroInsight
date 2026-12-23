import {Brain, Layers, Activity, Boxes, AlertCircle} from 'lucide-react';

export default function ResearchCohortSection() {
  const diagnosticSpectrum = [
    {
      group: 'CN (Cognitively Normal)',
      stage: "Normal",
      color: '#078BFF',
      desc: "People whose thinking and memory are normal for their age.",
    },
    {
      group: 'MCI (Mild Cognitive Impairment)',
      stage: "Mild impairment",
      color: '#08D9F2',
      desc: "Measurable memory or thinking problems, while daily life is mostly unaffected.",
    },
    {
      group: "AD (Alzheimer's Disease)",
      stage: "Dementia",
      color: '#8B5CF6',
      desc: "Dementia with a clinical diagnosis of Alzheimer’s disease.",
    },
  ];

  return (
    <section id="cohort" className="py-24 px-6 lg:px-12 bg-white text-[#10264A] relative">
      <div className="max-w-[1400px] mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#078BFF]/10 border border-[#078BFF]/20 text-xs font-bold text-[#078BFF] uppercase tracking-wider">
            Study groups
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#10264A] tracking-tight">
            Three diagnostic groups
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            The models were developed with 541 ADNI participants and tested on people held out from their training.
          </p>
        </div>

        {/* 4 SUMMARY ARCHITECTURE CARDS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="p-6 rounded-3xl bg-[#F3F8FF] border border-blue-100 flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#078BFF]/10 text-[#078BFF] flex items-center justify-center shrink-0">
              <Brain size={28} strokeWidth={2.2} />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-[#10264A]">17</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Brain regions measured</div>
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
              <div className="text-2xl sm:text-3xl font-black text-[#10264A]">7</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Clinical values</div>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-[#F3F8FF] border border-blue-100 flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#078BFF]/15 text-[#078BFF] flex items-center justify-center shrink-0">
              <Boxes size={28} strokeWidth={2.2} />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-[#10264A]">3 Classes</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">CN, MCI and AD</div>
            </div>
          </div>

        </div>

        {/* DETAILED CLASS DISTRIBUTION STRIP */}
        <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-[#10264A]">From normal to dementia</h3>
              <p className="text-xs text-slate-500">The groups overlap, and MCI is the hardest to recognise from scans alone.</p>
            </div>
            <span className="text-xs font-mono font-bold text-[#078BFF] px-3 py-1 bg-white rounded-lg border border-slate-200 shrink-0">
              Three groups
            </span>
          </div>

          {/* Segmented Progress Bar */}
          <div className="h-4 rounded-full overflow-hidden flex bg-slate-200">
            <div className="h-full bg-[#078BFF] w-1/3" title="CN" />
            <div className="h-full bg-[#08D9F2] w-1/3" title="MCI" />
            <div className="h-full bg-[#8B5CF6] w-1/3" title="AD" />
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
              NeuroInsight is research software. It has no regulatory approval and must not be used to diagnose anyone.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
