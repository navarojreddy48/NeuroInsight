import {Link} from 'react-router-dom';
import {Filter, Layers, GitMerge, Cpu, Sparkles, ChevronRight, ScanLine} from 'lucide-react';

// Compact view of the analysis pipeline for the dashboard.
const STEPS = [
  {name: 'Inputs', sub: 'MRI · PET · clinical', icon: ScanLine},
  {name: 'Preprocessing', sub: 'QC, alignment, normalisation', icon: Filter},
  {name: 'Feature extraction', sub: 'Deep-learning segmentation', icon: Layers},
  {name: 'Multimodal fusion', sub: 'Age/sex-adjusted + clinical', icon: GitMerge},
  {name: 'Classification', sub: 'Deep learning → CN / MCI / AD', icon: Cpu},
  {name: 'Explainability', sub: 'SHAP · brain maps · Grad-CAM', icon: Sparkles},
];

export default function ApproachStrip() {
  return (
    <section aria-labelledby="approach-strip" className="p-6 rounded-2xl bg-white border border-[#DFE9F5] shadow-xs space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 id="approach-strip" className="text-base font-extrabold text-[#142B4E]">Analysis pipeline</h3>
          <p className="text-xs text-slate-500 mt-0.5">Every analysis runs these stages, from the scans to an explained result.</p>
        </div>
        <div className="flex gap-2 self-start sm:self-auto">
          <Link to="/about-platform" className="text-xs font-bold text-[#078BFF] bg-[#F3F7FD] px-3 py-1.5 rounded-lg border border-[#DFE9F5] hover:border-[#078BFF]">About</Link>
          <Link to="/research-methodology" className="text-xs font-bold text-[#078BFF] bg-[#F3F7FD] px-3 py-1.5 rounded-lg border border-[#DFE9F5] hover:border-[#078BFF]">Methodology</Link>
        </div>
      </div>
      <ol className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        {STEPS.map((s, i) => {
          const Icon = s.icon;
          return (
            <li key={s.name} className="relative p-3.5 rounded-xl bg-[#F8FAFC] border border-[#DFE9F5]">
              <div className="flex items-center gap-2 text-[#078BFF]"><Icon size={16} /><span className="text-xs font-mono font-bold">{String(i + 1).padStart(2, '0')}</span></div>
              <div className="text-xs font-bold text-[#142B4E] mt-2">{s.name}</div>
              <div className="text-xs text-slate-500 mt-0.5 leading-snug">{s.sub}</div>
              {i < STEPS.length - 1 && <ChevronRight size={14} className="hidden xl:block absolute -right-2.5 top-1/2 -translate-y-1/2 text-slate-300" />}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
