import {CheckCircle2, Info, PieChart as PieChartIcon} from 'lucide-react';

interface CohortCompositionChartProps {
  actualSubjectsCount?: number;
}

export default function CohortCompositionChart({actualSubjectsCount = 0}: CohortCompositionChartProps) {
  const cohortGroups = [
    {
      code: 'CN',
      name: 'Cognitively Normal',
      count: 100,
      percentage: '33.3%',
      description: 'Healthy control group with unimpaired cognitive scores and negative amyloid baseline.',
      color: '#078BFF',
      bgBar: 'bg-[#078BFF]',
      border: 'border-[#078BFF]/30',
      pillBg: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      code: 'MCI',
      name: 'Mild Cognitive Impairment',
      count: 100,
      percentage: '33.3%',
      description: 'Intermediate clinical stage exhibiting measurable cognitive decline with preserved daily functioning.',
      color: '#08D9F2',
      bgBar: 'bg-[#08D9F2]',
      border: 'border-[#08D9F2]/30',
      pillBg: 'bg-cyan-50 text-cyan-700 border-cyan-200',
    },
    {
      code: 'AD',
      name: "Alzheimer's Disease",
      count: 100,
      percentage: '33.3%',
      description: 'Dementia phase with marked neurodegeneration, cortical atrophy, and elevated cortical amyloid deposition.',
      color: '#8B5CF6',
      bgBar: 'bg-[#8B5CF6]',
      border: 'border-[#8B5CF6]/30',
      pillBg: 'bg-purple-50 text-purple-700 border-purple-200',
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-[#DFE9F5] p-6 shadow-sm space-y-5">
      {/* Chart Title and Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <PieChartIcon className="w-5 h-5 text-[#078BFF]" />
            <h3 className="text-base font-bold text-[#142B4E]">
              Finalized Research Cohort — Reference Distribution
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Equalized trilateral classification cohort derived from the Alzheimer&apos;s Disease Neuroimaging Initiative (ADNI).
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold px-3 py-1 bg-blue-50 text-[#078BFF] rounded-full border border-blue-200">
            N = 300 Balanced Cohort
          </span>
          <span className="text-xs font-semibold px-3 py-1 bg-slate-100 text-slate-600 rounded-full border border-slate-200">
            {actualSubjectsCount} PostgreSQL Rows
          </span>
        </div>
      </div>

      {/* Explicit Fresh Database Explanation Callout */}
      <div className="bg-amber-50/90 border border-amber-200/80 rounded-xl p-3.5 flex items-start gap-3 text-xs text-amber-900 leading-relaxed">
        <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <strong className="font-semibold text-amber-950">Architecture Note:</strong> The PostgreSQL application database
          starts completely fresh and empty. These values describe the reference research cohort definition (100 CN · 100 MCI · 100 AD = 300 subjects),
          <strong> not populated database rows</strong>. As new research cases are admitted and processed, actual records populate the PostgreSQL database without altering this reference distribution.
        </div>
      </div>

      {/* Visual Composition Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs font-semibold text-slate-600">
          <span>Cohort Group Split</span>
          <span>100 Subjects Each (1:1:1 Balanced)</span>
        </div>
        <div className="h-4 w-full bg-slate-100 rounded-full overflow-hidden flex shadow-inner">
          <div className="h-full bg-[#078BFF] w-1/3 transition-all duration-500" title="CN: 100 subjects (33.3%)" />
          <div className="h-full bg-[#08D9F2] w-1/3 transition-all duration-500" title="MCI: 100 subjects (33.3%)" />
          <div className="h-full bg-[#8B5CF6] w-1/3 transition-all duration-500" title="AD: 100 subjects (33.3%)" />
        </div>
      </div>

      {/* 3 Trilateral Class Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
        {cohortGroups.map((group) => (
          <div
            key={group.code}
            className={`rounded-xl border ${group.border} p-4 bg-slate-50/50 hover:bg-slate-50 transition-colors space-y-2.5`}
          >
            <div className="flex items-center justify-between">
              <span className={`text-xs font-bold px-2 py-0.5 rounded-md border ${group.pillBg}`}>
                {group.code}
              </span>
              <span className="text-xs font-bold text-slate-700">
                {group.count} Subjects ({group.percentage})
              </span>
            </div>

            <h4 className="text-sm font-bold text-[#142B4E]">{group.name}</h4>
            <p className="text-xs text-slate-500 leading-relaxed">{group.description}</p>

            <div className="pt-2 border-t border-slate-200/60 flex items-center gap-1.5 text-[11px] text-slate-600 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Full paired MRI + PET requirement</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
