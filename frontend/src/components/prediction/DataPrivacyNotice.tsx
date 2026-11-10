import {ShieldCheck} from 'lucide-react';

export default function DataPrivacyNotice() {
  return (
    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3.5 text-xs text-slate-500">
      <ShieldCheck size={18} className="text-[#078BFF] shrink-0 mt-0.5" />
      <div className="space-y-1">
        <h4 className="font-bold text-[#142B4E]">Research Data Handling</h4>
        <p className="text-[11px] leading-relaxed text-slate-500">
          Submitted imaging and clinical information is processed according to the configured NeuroInsight research workflow. Temporary volumes are strictly sandboxed during inference and purged according to service retention policies.
        </p>
      </div>
    </div>
  );
}

