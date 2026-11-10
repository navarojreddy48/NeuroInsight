import {Activity} from 'lucide-react';

export default function DashboardFooter() {
  return (
    <footer className="pt-6 pb-2 border-t border-[#DFE9F5] text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <Activity size={14} className="text-[#078BFF]" />
        <span className="font-bold text-[#142B4E]">NeuroInsight</span>
        <span className="text-slate-300">·</span>
        <span>Multimodal AI for Alzheimer's Research</span>
      </div>

      <div className="text-[11px] text-slate-400 text-center sm:text-right max-w-xl leading-relaxed">
        <strong>Investigational Medical AI:</strong> For neuroscience and clinical research use only. Results are not a substitute for professional medical diagnosis.
      </div>
    </footer>
  );
}

