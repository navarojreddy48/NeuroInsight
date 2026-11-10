import {Layers, AlertOctagon, BarChart2} from 'lucide-react';

export default function ClassificationMethodology() {
  const classes = [
    {
      code: 'CN',
      name: 'Cognitively Normal',
      color: '#078BFF',
      bgLight: 'bg-blue-50/70',
      border: 'border-blue-200',
      pillBg: 'bg-blue-100 text-blue-800',
      definition:
        'Participants demonstrating age- and education-appropriate cognitive performance across standardized batteries, no subjective memory complaints, a global CDR of 0.0, and non-pathological cortical amyloid accumulation.',
      hallmarks: [
        'Preserved hippocampal and entorhinal cortex volumes',
        'Minimal or negative cortical 18F-AV45 amyloid uptake',
        'Normal psychometric screening scores (MMSE typically 28–30)',
        'Unimpaired activities of daily living (ADL)',
      ],
    },
    {
      code: 'MCI',
      name: 'Mild Cognitive Impairment',
      color: '#08D9F2',
      bgLight: 'bg-cyan-50/70',
      border: 'border-cyan-200',
      pillBg: 'bg-cyan-100 text-cyan-800',
      definition:
        'A critical transitional clinical state characterized by measurable objective cognitive impairment (predominantly amnestic memory decline) with essentially preserved independent activities of daily living and global CDR of 0.5.',
      hallmarks: [
        'Incipient medial temporal lobe volumetric attenuation',
        'Variable neocortical amyloid-beta retention on PET',
        'Mildly diminished psychometric test scores (MMSE typically 24–27)',
        'Heightened conversion risk to dementia within 2–5 years',
      ],
    },
    {
      code: 'AD',
      name: "Alzheimer's Disease",
      color: '#8B5CF6',
      bgLight: 'bg-purple-50/70',
      border: 'border-purple-200',
      pillBg: 'bg-purple-100 text-purple-800',
      definition:
        'Dementia syndrome with progressive, multifocal cognitive decline severe enough to compromise occupational and social autonomy, substantiated by objective neurodegenerative and molecular amyloid pathology.',
      hallmarks: [
        'Marked bilateral hippocampal atrophy and diffuse cortical thinning',
        'Widespread, elevated neocortical 18F-AV45 radiotracer binding',
        'Substantially impaired cognitive indices (MMSE typically ≤ 23)',
        'Global CDR of 1.0, 2.0, or 3.0 reflecting overt functional deficit',
      ],
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-[#DFE9F5] p-6 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-wider">
            <Layers className="w-4 h-4" />
            <span>Target Classification Space</span>
          </div>
          <h2 className="text-xl font-bold text-[#142B4E] tracking-tight mt-1">
            Trilateral Diagnostic Categories (CN · MCI · AD)
          </h2>
          <p className="text-xs text-slate-500 mt-1 max-w-3xl leading-relaxed">
            NeuroInsight structures Alzheimer’s disease detection as a trilateral classification problem, distinguishing cognitively intact aging from intermediate prodromal impairment and overt clinical dementia.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold px-3 py-1 bg-slate-100 text-slate-700 rounded-full border border-slate-200">
            3-Class Categorical Output
          </span>
        </div>
      </div>

      {/* 3 Classification Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {classes.map((cls) => (
          <div
            key={cls.code}
            className={`rounded-xl border ${cls.border} ${cls.bgLight} p-5 space-y-4 flex flex-col justify-between`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className={`text-xs font-extrabold px-2.5 py-1 rounded-md ${cls.pillBg}`}>
                  {cls.code}
                </span>
                <span className="text-xs font-bold text-slate-600">{cls.name}</span>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                {cls.definition}
              </p>

              <div className="pt-2 border-t border-slate-200/60 space-y-1.5">
                <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">
                  Pathological &amp; Clinical Hallmarks
                </span>
                <ul className="space-y-1 text-xs text-slate-600">
                  {cls.hallmarks.map((h, hIdx) => (
                    <li key={hIdx} className="flex items-start gap-1.5 leading-tight">
                      <span className="w-1.5 h-1.5 rounded-full mt-1 shrink-0" style={{backgroundColor: cls.color}} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Historical Development Boundary Callout */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2 text-xs text-slate-600">
        <div className="font-bold text-slate-800 flex items-center gap-1.5">
          <BarChart2 className="w-4 h-4 text-[#078BFF]" />
          <span>Audited Model Benchmark Context (Development Partition)</span>
        </div>
        <p className="leading-relaxed text-[11px] text-slate-500">
          In repository verification audits (<code className="font-mono text-slate-700">AUDIT_REPORT.json</code>), historical development evaluations on an 82-case internal development split recorded an ensemble accuracy of 81.71% (67/82) and a clinical-only baseline of 86.59% (71/82). Crucially, this development partition is not an independent external clinical validation set, and multimodal fusion did not exceed clinical-only accuracy on that subset due to cognitive score dominance. No claims of unvalidated diagnostic superiority are made.
        </p>
      </div>

      {/* Regulatory Diagnostic Boundary */}
      <div className="p-3.5 bg-rose-50/80 border border-rose-200/70 rounded-xl text-xs text-rose-950 flex items-start gap-2.5">
        <AlertOctagon className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong className="font-bold text-rose-900">Investigational Use Notice:</strong> Classification categories represent probabilistic model predictions intended exclusively for academic pair programming, scientific evaluation, and multimodal decision-support research. The system is not cleared as an independent medical device or standalone clinical diagnostic tool.
        </div>
      </div>
    </div>
  );
}
