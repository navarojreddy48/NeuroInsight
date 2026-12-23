import {Library} from 'lucide-react';
import {RELATED_WORK} from '../../data/platform';

// Earlier work and how it relates to NeuroInsight.
export default function RelatedWorkSection() {
  return (
    <section id="related-work" className="bg-[#F3F8FF] py-24 px-6 lg:px-12 border-t border-[#CBDDF5]">
      <div className="max-w-[1400px] mx-auto space-y-8">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-widest">
            <Library size={14} />
            <span>Literature Survey</span>
          </div>
          <h2 className="text-3xl font-extrabold text-[#0B2B55] tracking-tight">What earlier work showed</h2>
          <p className="text-sm text-[#64748B] leading-relaxed">
            Studies we reviewed and what each one contributes to NeuroInsight. Accuracies reported by other studies are not listed here:
            they come from different data and set-ups and cannot be compared directly with NeuroInsight.
          </p>
        </div>
        <div className="overflow-x-auto rounded-2xl border border-[#CBDDF5] bg-white">
          <table className="w-full text-sm">
            <thead className="bg-[#0B2B55] text-white text-xs uppercase tracking-wider">
              <tr>
                <th className="text-left px-4 py-3 font-bold">Study</th>
                <th className="text-left px-4 py-3 font-bold">Model</th>
                <th className="text-left px-4 py-3 font-bold">Data</th>
                <th className="text-left px-4 py-3 font-bold">Relevance to NeuroInsight</th>
              </tr>
            </thead>
            <tbody>
              {RELATED_WORK.map((r, i) => (
                <tr key={r.study} className={i % 2 ? 'bg-[#F8FBFF]' : 'bg-white'}>
                  <td className="px-4 py-3 font-semibold text-[#0B2B55] align-top">{r.study}</td>
                  <td className="px-4 py-3 text-[#334155] align-top">{r.model}</td>
                  <td className="px-4 py-3 text-[#64748B] align-top">{r.data}</td>
                  <td className="px-4 py-3 text-[#334155] align-top">{r.relevance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
