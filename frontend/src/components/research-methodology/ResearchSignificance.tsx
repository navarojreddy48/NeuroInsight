import {ShieldAlert, Award, FileCode2, ExternalLink} from 'lucide-react';

export default function ResearchSignificance() {
  const significancePoints = [
    {
      title: 'Tri-Modality Complementarity',
      desc: 'Alzheimer’s disease manifests on molecular (amyloid PET), macroscopic structural (MRI), and functional/behavioral (clinical evaluations) axes. Combining these three perspectives overcomes the individual blindness of any single modality.',
    },
    {
      title: 'Audited Model Integrity',
      desc: 'All 14.8M parameters, tensor preparation scripts, and feature encoders are SHA-256 pinned. Inference cannot proceed without authentic reference fixture reproduction, preventing arbitrary or fabricated outputs.',
    },
    {
      title: 'Dual-Layer Interpretability',
      desc: 'Pairing 3D spatial Grad-CAM with exact clinical grouped Shapley ensures that both neuroimaging activations and psychometric contributions are inspectable by researchers, replacing opaque black-box inference.',
    },
  ];

  const limitations = [
    'Cognitive assessments (MMSE, ADAS-Cog13, CDR) overlap diagnostically with clinical disease definitions, creating diagnostic dependence.',
    'Late probability fusion synthesizes decoupled subnetwork outputs to preserve independent modal inductive biases while preventing tabular signal drowning.',
    'Grad-CAM heatmaps and patch occlusion maps indicate regional model response, not microscopic cellular pathology or definitive biological boundary segmentations.',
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
          Critical assessment of the investigational system’s academic contributions, translational capabilities, and documented technical boundaries.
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
        <div className="flex items-center justify-between text-slate-400 text-[11px] pb-1 border-b border-slate-800">
          <span className="font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
            <FileCode2 className="w-3.5 h-3.5 text-[#08D9F2]" />
            <span>Dataset &amp; Software Attribution</span>
          </span>
          <span className="text-[#08D9F2]">ADNI Consortium</span>
        </div>
        <p className="text-[11px] font-sans leading-relaxed text-slate-400">
          Data used in preparation of this system were obtained from the Alzheimer’s Disease Neuroimaging Initiative (ADNI) database (<a href="https://adni.loni.usc.edu" target="_blank" rel="noreferrer" className="text-[#08D9F2] hover:underline inline-flex items-center gap-0.5">adni.loni.usc.edu <ExternalLink className="w-3 h-3" /></a>). The ADNI was launched in 2003 as a public-private partnership led by Principal Investigator Michael W. Weiner, MD.
        </p>
      </div>
    </div>
  );
}
