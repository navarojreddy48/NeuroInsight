import {ShieldCheck} from 'lucide-react';

export default function DataPrivacyNotice() {
  return (
    <div className="p-4 rounded-2xl bg-white/45 border border-line flex items-start gap-3.5 text-[0.8125rem] text-ink-3">
      <ShieldCheck size={18} className="text-accent shrink-0 mt-0.5" />
      <div className="space-y-1">
        <h4 className="font-semibold text-ink">Research Data Handling</h4>
        <p className="text-[0.8125rem] leading-relaxed text-ink-3">
          Submitted imaging and clinical information is processed according to the configured NeuroInsight research workflow. Temporary volumes are strictly sandboxed during inference and purged according to service retention policies.
        </p>
      </div>
    </div>
  );
}

