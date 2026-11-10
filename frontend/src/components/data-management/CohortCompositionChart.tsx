import {PieChart as PieChartIcon, Info} from 'lucide-react';

interface CohortCompositionChartProps {
  actualSubjectsCount?: number;
}

export default function CohortCompositionChart({actualSubjectsCount = 0}: CohortCompositionChartProps) {
  const cohortGroups = [
    {
      code: 'CN',
      name: 'Cognitively Normal',
      stage: 'Normal Control Baseline',
      allocation: '33.3%',
      description: 'Healthy control category with preserved neurocognitive benchmarks and non-pathological amyloid retention.',
      color: '#078BFF',
      bgBar: 'bg-[#078BFF]',
      border: 'border-[#078BFF]/30',
      pillBg: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      code: 'MCI',
      name: 'Mild Cognitive Impairment',
      stage: 'Prodromal Continuum',
      allocation: '33.3%',
      description: 'Intermediate clinical stage exhibiting measurable cognitive deficit with preserved everyday functioning.',
      color: '#08D9F2',
      bgBar: 'bg-[#08D9F2]',
      border: 'border-[#08D9F2]/30',
      pillBg: 'bg-cyan-50 text-cyan-700 border-cyan-200',
    },
    {
      code: 'AD',
      name: "Alzheimer's Disease",
      stage: 'Clinical Dementia',
      allocation: '33.3%',
      description: 'Dementia phase characterized by marked neurodegeneration, temporal atrophy, and cortical amyloid plaque burden.',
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
              Diagnostic Classification Schema — Reference Architecture
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Equalized trilateral classification targets derived from standardized neurological criteria.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold px-3 py-1 bg-blue-50 text-[#078BFF] rounded-full border border-blue-200">
            Tri-Class Schema
          </span>
          <span className="text-xs font-semibold px-3 py-1 bg-slate-100 text-slate-600 rounded-full border border-slate-200">
            {actualSubjectsCount} PostgreSQL Records
          </span>
        </div>
      </div>

      {/* Database Telemetry Explanation Callout */}
      <div className="bg-slate-50 border border-slate-200/90 rounded-xl p-3.5 flex items-start gap-3 text-xs text-slate-700 leading-relaxed">
        <Info className="w-4 h-4 text-[#078BFF] shrink-0 mt-0.5" />
        <div>
          <strong className="font-semibold text-slate-900">Database Storage Architecture:</strong> The PostgreSQL application database
          stores admitted research subject cases (<code className="font-mono text-slate-700">research_subjects</code>). As clinical prediction jobs run, actual subject cases and predictions populate the database according to these three reference diagnostic target categories.
        </div>
      </div>

      {/* Visual Composition Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs font-semibold text-slate-600">
          <span>Target Stratum Allocation</span>
          <span>Equal Trilateral Representation (33.3% Target Allocation)</span>
        </div>
        <div className="h-4 w-full bg-slate-100 rounded-full overflow-hidden flex shadow-inner">
          <div className="h-full bg-[#078BFF] w-1/3 transition-all duration-500" title="CN: Cognitively Normal (33.3%)" />
          <div className="h-full bg-[#08D9F2] w-1/3 transition-all duration-500" title="MCI: Mild Cognitive Impairment (33.3%)" />
          <div className="h-full bg-[#8B5CF6] w-1/3 transition-all duration-500" title="AD: Alzheimer's Disease (33.3%)" />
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
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full" style={{backgroundColor: group.color}} />
                <span className="text-sm font-bold text-[#142B4E]">{group.name}</span>
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${group.pillBg}`}>
                {group.code}
              </span>
            </div>
            <div className="text-[11px] font-semibold text-slate-500">{group.stage}</div>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              {group.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
