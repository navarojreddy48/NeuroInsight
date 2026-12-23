import {ShieldAlert, Award, FileCode2, ExternalLink} from 'lucide-react';

export default function ResearchSignificance() {
  const significancePoints = [
    {
      title: 'Tri-Modality Complementarity',
      desc: 'Alzheimer’s disease manifests on molecular (amyloid PET), macroscopic structural (MRI), and functional/behavioral (clinical evaluations) axes. Each gives a different view. In our tests, MRI and PET together separated CN from AD better than either scan alone, but adding scans to clinical data gave no measurable gain in accuracy.',
    },
    {
      title: "Models are fixed and checked",
      desc: "Model files are checked against their recorded fingerprints at start-up. If a file has changed, it is not used.",
    },
    {
      title: "Results are explained",
      desc: "Brain maps and charts show what moved each result. They describe the model, not the cause of a person’s condition.",
    },
  ];

  const limitations = [
    'Cognitive assessments (MMSE, ADAS-Cog13, CDR) overlap diagnostically with clinical disease definitions, creating diagnostic dependence.',
    "All participants came from ADNI, so results may differ in other clinics and populations.",
    "Brain maps show whole regions and what the model used. They do not show damage or disease.",
    'The system is an investigational research prototype for academic evaluation and does not possess regulatory clearance as an autonomous diagnostic device.',
  ];

  return (
    <div className="glass p-6 space-y-6">
      {/* Header */}
      <div className="pb-4 border-b border-line">
        <div className="flex items-center gap-2 text-[0.8125rem] font-semibold text-accent">
          <Award className="w-4 h-4" />
          <span>Research Synthesis &amp; Academic Scope</span>
        </div>
        <h2 className="text-xl font-semibold text-ink tracking-tight mt-1">
          Scientific Significance &amp; Methodological Limitations
        </h2>
        <p className="text-[0.8125rem] text-ink-3 mt-1 max-w-3xl leading-relaxed">
          What the study shows, and what it does not.
        </p>
      </div>

      {/* 3 Significance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {significancePoints.map((sp, idx) => (
          <div
            key={idx}
            className="p-5 rounded-2xl border border-line bg-white/45 space-y-2"
          >
            <div className="w-8 h-8 rounded-lg bg-accent/8 text-accent flex items-center justify-center font-semibold text-[0.8125rem]">
              0{idx + 1}
            </div>
            <h3 className="text-sm font-semibold text-ink">{sp.title}</h3>
            <p className="text-[0.8125rem] text-ink-3 leading-relaxed font-normal">{sp.desc}</p>
          </div>
        ))}
      </div>

      {/* Limitations Section */}
      <div className="p-5 rounded-2xl bg-white/45 border border-line space-y-3">
        <div className="flex items-center gap-2 text-[0.8125rem] font-semibold text-ink">
          <ShieldAlert className="w-4 h-4 text-amber-600" />
          <span>Documented Methodological Limitations</span>
        </div>
        <ul className="space-y-2 text-[0.8125rem] text-ink-2">
          {limitations.map((lim, idx) => (
            <li key={idx} className="flex items-start gap-2 leading-relaxed">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-1.5 shrink-0" />
              <span>{lim}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Academic Citation / ADNI Attribution */}
      <div className="well p-5 text-ink-2 text-[0.8125rem] space-y-2">
        <div className="flex items-center justify-between text-ink-3 text-[0.8125rem] pb-1 border-b border-line">
          <span className="font-semibold text-ink flex items-center gap-1.5">
            <FileCode2 className="w-3.5 h-3.5 text-aqua" />
            <span>Dataset &amp; Software Attribution</span>
          </span>
          <span className="text-aqua">ADNI Consortium</span>
        </div>
        <p className="text-[0.8125rem] font-sans leading-relaxed text-ink-3">
          Data used in preparation of this system were obtained from the Alzheimer’s Disease Neuroimaging Initiative (ADNI) database (<a href="https://adni.loni.usc.edu" target="_blank" rel="noreferrer" className="text-aqua hover:underline inline-flex items-center gap-0.5">adni.loni.usc.edu <ExternalLink className="w-3 h-3" /></a>). The ADNI was launched in 2003 as a public-private partnership led by Principal Investigator Michael W. Weiner, MD.
        </p>
      </div>
    </div>
  );
}
