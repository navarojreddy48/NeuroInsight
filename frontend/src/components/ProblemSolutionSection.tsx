import {AlertTriangle, CheckCircle2} from 'lucide-react';
import {PROBLEMS, SOLUTIONS} from '../data/platform';

// The problem NeuroInsight addresses, and how.
export default function ProblemSolutionSection() {
  return (
    <section id="problem" className="bg-[#F3F8FF] py-24 px-6 lg:px-12 border-t border-[#CBDDF5]">
      <div className="max-w-[1400px] mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-[#078BFF]" />
            <span>Why NeuroInsight</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2B55] tracking-tight">The problem, and how NeuroInsight addresses it</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl border border-[#CBDDF5] p-6 sm:p-8">
            <h3 className="text-sm font-bold uppercase tracking-wider text-rose-600 mb-5">The problem</h3>
            <ul className="space-y-5">
              {PROBLEMS.map((p) => (
                <li key={p.title} className="flex gap-3">
                  <AlertTriangle size={18} className="text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#0B2B55] text-sm">{p.title}</div>
                    <p className="text-sm text-[#64748B] leading-relaxed">{p.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white rounded-2xl border border-[#CBDDF5] p-6 sm:p-8">
            <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-600 mb-5">The solution</h3>
            <ul className="space-y-5">
              {SOLUTIONS.map((s) => (
                <li key={s.title} className="flex gap-3">
                  <CheckCircle2 size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#0B2B55] text-sm">{s.title}</div>
                    <p className="text-sm text-[#64748B] leading-relaxed">{s.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
