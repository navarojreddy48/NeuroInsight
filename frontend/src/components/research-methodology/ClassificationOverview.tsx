import {Layers, AlertOctagon} from 'lucide-react';

export default function ClassificationMethodology() {
  const classes = [
    {
      code: 'CN',
      name: 'Cognitively Normal',
      color: '#096a49',
      bgLight: 'bg-cn/8',
      border: 'border-cn/25',
      pillBg: 'bg-cn/8 text-cn',
      definition:
        "Normal memory and thinking for age, usually with a global CDR of 0. Some have raised amyloid.",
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
      color: '#0057bb',
      bgLight: 'bg-mci/8',
      border: 'border-mci/25',
      pillBg: 'bg-mci/8 text-mci',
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
      color: '#6d3fd0',
      bgLight: 'bg-ad/8',
      border: 'border-ad/25',
      pillBg: 'bg-ad/8 text-ad',
      definition:
        "Dementia with a clinical diagnosis of Alzheimer’s disease. In ADNI this is a clinical judgement and was not confirmed by examining brain tissue.",
      hallmarks: [
        'Marked bilateral hippocampal atrophy and diffuse cortical thinning',
        'Widespread, elevated neocortical 18F-AV45 radiotracer binding',
        'Substantially impaired cognitive indices (MMSE typically ≤ 23)',
        'Global CDR of 1.0, 2.0, or 3.0 reflecting overt functional deficit',
      ],
    },
  ];

  return (
    <div className="glass p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-line">
        <div>
          <div className="flex items-center gap-2 text-[0.8125rem] font-semibold text-accent">
            <Layers className="w-4 h-4" />
            <span>Target Classification Space</span>
          </div>
          <h2 className="text-xl font-semibold text-ink tracking-tight mt-1">
            The three groups (CN, MCI, AD)
          </h2>
          <p className="text-[0.8125rem] text-ink-3 mt-1 max-w-3xl leading-relaxed">
            The groups follow the clinical diagnoses recorded in ADNI. The features below are typical, not required.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[0.8125rem] font-semibold px-3 py-1 bg-ink/6 text-ink-2 rounded-full border border-line">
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
                <span className={`text-[0.8125rem] font-semibold px-2.5 py-1 rounded-md ${cls.pillBg}`}>
                  {cls.code}
                </span>
                <span className="text-[0.8125rem] font-semibold text-ink-2">{cls.name}</span>
              </div>

              <p className="text-[0.8125rem] text-ink-2 leading-relaxed font-normal">
                {cls.definition}
              </p>

              <div className="pt-2 border-t border-line space-y-1.5">
                <span className="text-[0.8125rem] font-semibold text-ink-2 block">
                  Pathological &amp; Clinical Hallmarks
                </span>
                <ul className="space-y-1 text-[0.8125rem] text-ink-2">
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

      {/* Regulatory Diagnostic Boundary */}
      <div className="p-3.5 bg-rose-50/80 border border-rose-200/70 rounded-2xl text-[0.8125rem] text-rose-950 flex items-start gap-2.5">
        <AlertOctagon className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong className="font-semibold text-rose-900">Investigational Use Notice:</strong> The results are for research only and must not be used to diagnose anyone.
        </div>
      </div>
    </div>
  );
}
