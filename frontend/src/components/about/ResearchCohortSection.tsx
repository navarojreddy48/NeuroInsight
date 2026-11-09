import {Users, Layers, Activity, AlertCircle} from 'lucide-react';

export default function ResearchCohortSection() {
  const cohortBreakdown = [
    {
      group: 'CN (Cognitively Normal)',
      count: 100,
      percentage: '33.3%',
      color: '#078BFF',
      desc: 'Healthy control subjects with verified normal cognitive baseline scores.'
    },
    {
      group: 'MCI (Mild Cognitive Impairment)',
      count: 100,
      percentage: '33.3%',
      color: '#08D9F2',
      desc: 'Subjects meeting consensus criteria for prodromal amnestic impairment.'
    },
    {
      group: "AD (Alzheimer's Disease)",
      count: 100,
      percentage: '33.3%',
      color: '#8B5CF6',
      desc: 'Subjects diagnosed with mild-to-moderate clinical Alzheimer’s dementia.'
    }
  ];

  return (
    <section id="cohort" className="py-24 px-6 lg:px-12 bg-white text-[#10264A] relative">
      <div className="max-w-[1400px] mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#078BFF]/10 border border-[#078BFF]/20 text-xs font-bold text-[#078BFF] uppercase tracking-wider">
            Dataset Characterization
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#10264A] tracking-tight">
            Our Research Cohort
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            A balanced research dataset curated for training and benchmarking multimodal deep learning models across uniform diagnostic strata.
          </p>
        </div>

        {/* 4 SUMMARY STATISTIC CARDS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="p-6 rounded-3xl bg-[#F3F8FF] border border-blue-100 flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#078BFF]/10 text-[#078BFF] flex items-center justify-center shrink-0">
              <Users size={28} strokeWidth={2.2} />
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-black text-[#10264A]">300</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Subjects</div>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-[#F3F8FF] border border-blue-100 flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#078BFF]/10 text-[#078BFF] flex items-center justify-center shrink-0">
              <Layers size={28} strokeWidth={2.2} />
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-black text-[#10264A]">300</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">T1 MRI Scans</div>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-[#F3F8FF] border border-blue-100 flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-purple-100 text-[#8B5CF6] flex items-center justify-center shrink-0">
              <Activity size={28} strokeWidth={2.2} />
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-black text-[#10264A]">300</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">18F-AV45 PET Scans</div>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-[#F3F8FF] border border-blue-100 flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-cyan-100 text-[#08D9F2] flex items-center justify-center shrink-0">
              <div className="text-xl font-black text-[#08D9F2]">1:1:1</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-black text-[#10264A]">100 ea.</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Uniform Classes</div>
            </div>
          </div>

        </div>

        {/* DETAILED CLASS DISTRIBUTION STRIP */}
        <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-[#10264A]">Diagnostic Stratification Balance</h3>
              <p className="text-xs text-slate-500">Each cohort stratum is strictly balanced to mitigate algorithmic class imbalance bias.</p>
            </div>
            <span className="text-xs font-mono font-bold text-slate-500 px-3 py-1 bg-white rounded-lg border border-slate-200 shrink-0">
              N = 300 Total Cohort
            </span>
          </div>

          {/* Segmented Progress Bar */}
          <div className="h-4 rounded-full overflow-hidden flex bg-slate-200">
            <div className="h-full bg-[#078BFF] w-1/3" title="CN: 100 subjects (33.3%)" />
            <div className="h-full bg-[#08D9F2] w-1/3" title="MCI: 100 subjects (33.3%)" />
            <div className="h-full bg-[#8B5CF6] w-1/3" title="AD: 100 subjects (33.3%)" />
          </div>

          {/* 3 Detail Cards for Each 100-subject group */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            {cohortBreakdown.map((item) => (
              <div key={item.group} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full" style={{backgroundColor: item.color}} />
                    <span className="text-sm font-bold text-[#10264A]">{item.group.split(' ')[0]}</span>
                  </div>
                  <span className="text-sm font-extrabold text-[#10264A]">
                    {item.count} <span className="text-xs text-slate-400 font-normal">({item.percentage})</span>
                  </span>
                </div>
                <div className="text-xs font-semibold text-slate-500">{item.group}</div>
                <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* EXPLICIT RESEARCH COHORT DISCLAIMER BANNER */}
        <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-4">
          <AlertCircle size={22} className="text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="text-sm font-bold">Research Cohort Dataset Specification Note</h4>
            <p className="text-xs text-amber-800 leading-relaxed">
              These figures describe the fixed research cohort dataset (300 subjects: 100 CN, 100 MCI, 100 AD; 300 T1 MRI scans, and 300 18F-AV45 PET scans) utilized for computational model training, cross-validation, and interpretability research. They represent the experimental cohort sample size and do not denote clinical prediction accuracy claims, diagnostic guarantees, or prospective patient counts.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

