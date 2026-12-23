import {FileText} from 'lucide-react';
import {APPROACH} from '../../data/platform';

// The approach, stage by stage, next to how the running system carries out each stage.
export default function ApproachTable({title = 'The NeuroInsight approach'}: {title?: string}) {
  return (
    <section aria-labelledby="approach-title" className="bg-white rounded-2xl border border-[#DFE9F5] p-6 sm:p-8 space-y-5 text-[#142B4E]">
      <div className="max-w-3xl space-y-1">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#078BFF]"><FileText size={13} /> Approach</span>
        <h2 id="approach-title" className="text-xl font-bold tracking-tight">{title}</h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Every analysis passes through these stages. The right-hand column says exactly how each stage runs in this version, so the
          results on these pages can be traced to it.
        </p>
      </div>
      <div className="overflow-x-auto rounded-xl border border-[#DFE9F5]">
        <table className="w-full text-sm">
          <thead className="bg-[#F3F7FD] text-xs uppercase tracking-wider text-slate-500">
            <tr>
              <th className="text-left px-4 py-3 font-bold w-[22%]">Stage</th>
              <th className="text-left px-4 py-3 font-bold w-[28%]">What the stage does</th>
              <th className="text-left px-4 py-3 font-bold">How NeuroInsight does it now</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EEF3FA]">
            {APPROACH.map((a, i) => (
              <tr key={a.stage}>
                <td className="px-4 py-3 align-top font-bold"><span className="font-mono text-[#078BFF] mr-2">{String(i + 1).padStart(2, '0')}</span>{a.stage}</td>
                <td className="px-4 py-3 align-top text-slate-700">{a.does}</td>
                <td className="px-4 py-3 align-top text-slate-600 leading-relaxed">{a.how}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
