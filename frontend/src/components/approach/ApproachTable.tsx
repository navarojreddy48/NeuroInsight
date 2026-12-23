import {FileText} from 'lucide-react';
import {APPROACH} from '../../data/platform';

// The approach, stage by stage, next to how the running system carries out each stage.
export default function ApproachTable({title = 'The NeuroInsight approach'}: {title?: string}) {
  return (
    <section aria-labelledby="approach-title" className="glass p-6 sm:p-8 space-y-5 text-ink">
      <div className="max-w-3xl space-y-1">
        <span className="inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-accent"><FileText size={13} /> Approach</span>
        <h2 id="approach-title" className="text-xl font-semibold tracking-tight">{title}</h2>
        <p className="text-sm text-ink-2 leading-relaxed">
          Every analysis passes through these stages. The right-hand column says exactly how each stage runs in this version, so the
          results on these pages can be traced to it.
        </p>
      </div>
      <div className="overflow-x-auto rounded-xl border border-line">
        <table className="w-full text-sm">
          <thead className="bg-white/45 text-[0.8125rem] text-ink-3">
            <tr>
              <th className="text-left px-4 py-3 font-semibold w-[22%]">Stage</th>
              <th className="text-left px-4 py-3 font-semibold w-[28%]">What the stage does</th>
              <th className="text-left px-4 py-3 font-semibold">How NeuroInsight does it now</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {APPROACH.map((a, i) => (
              <tr key={a.stage}>
                <td className="px-4 py-3 align-top font-semibold"><span className="font-mono text-accent mr-2">{String(i + 1).padStart(2, '0')}</span>{a.stage}</td>
                <td className="px-4 py-3 align-top text-ink-2">{a.does}</td>
                <td className="px-4 py-3 align-top text-ink-2 leading-relaxed">{a.how}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
