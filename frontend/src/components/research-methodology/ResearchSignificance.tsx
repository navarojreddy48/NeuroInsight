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
    <div className="bg-white rounded-2xl border border-[#DFE9F5] p-6 shadow-sm space-y-6">
      {/* Header */}
      <div className="pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-wider">
          <Award className="w-4 h-4" />
          <span>Research Synthesis &amp; Academic Scope</span>
        </div>
        <h2 className="text-xl font-bold text-[#142B4E] tracking-tight mt-1">
          Scientific Significance &amp; Methodological Limitations
        </h2>
        <p className="text-xs text-slate-500 mt-1 max-w-3xl leading-relaxed">
          What the study shows, and what it does not.
        </p>
      </div>

      {/* 3 Significance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {significancePoints.map((sp, idx) => (
          <div
            key={idx}
            className="p-5 rounded-xl border border-slate-100 bg-slate-50/50 space-y-2"
          >
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#078BFF] flex items-center justify-center font-bold text-xs">
              0{idx + 1}
            </div>
            <h3 className="text-sm font-bold text-[#142B4E]">{sp.title}</h3>
            <p className="text-xs text-slate-500 leading-relaxed font-normal">{sp.desc}</p>
          </div>
        ))}
      </div>

      {/* Limitations Section */}
      <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
          <ShieldAlert className="w-4 h-4 text-amber-600" />
          <span>Documented Methodological Limitations</span>
        </div>
        <ul className="space-y-2 text-xs text-slate-600">
          {limitations.map((lim, idx) => (
            <li key={idx} className="flex items-start gap-2 leading-relaxed">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-1.5 shrink-0" />
              <span>{lim}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Academic Citation / ADNI Attribution */}
      <div className="p-4 bg-slate-900 text-slate-300 rounded-xl text-xs space-y-2 font-mono">
        <div className="flex items-center justify-between text-slate-400 text-xs pb-1 border-b border-slate-800">
          <span className="font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
            <FileCode2 className="w-3.5 h-3.5 text-[#08D9F2]" />
            <span>Dataset &amp; Software Attribution</span>
          </span>
          <span className="text-[#08D9F2]">ADNI Consortium</span>
        </div>
        <p className="text-xs font-sans leading-relaxed text-slate-400">
          Data used in preparation of this system were obtained from the Alzheimer’s Disease Neuroimaging Initiative (ADNI) database (<a href="https://adni.loni.usc.edu" target="_blank" rel="noreferrer" className="text-[#08D9F2] hover:underline inline-flex items-center gap-0.5">adni.loni.usc.edu <ExternalLink className="w-3 h-3" /></a>). The ADNI was launched in 2003 as a public-private partnership led by Principal Investigator Michael W. Weiner, MD.
        </p>
      </div>
    </div>
  );
}
