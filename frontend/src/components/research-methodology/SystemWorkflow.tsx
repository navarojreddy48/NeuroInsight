import {WORKFLOW} from '../../data/platform';

// The internal workflow in compact form.
export default function SystemWorkflow() {
  return (
    <section className="rounded-2xl border border-[#CBDDF5] bg-white p-6 sm:p-8 space-y-5">
      <div className="space-y-1">
        <span className="text-xs font-bold uppercase tracking-wider text-[#078BFF]">System workflow</span>
        <h2 className="text-xl font-extrabold text-[#0B2B55]">From sign-in to a reviewable result</h2>
        <p className="text-sm text-slate-600 max-w-3xl">The eight stages of an analysis. Each result is stored with its inputs and explanations so it can be checked, not treated as a substitute for clinical judgement.</p>
      </div>
      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {WORKFLOW.map((w, i) => (
          <li key={w.key} className="rounded-xl bg-[#F3F8FF] border border-[#CBDDF5] p-4">
            <div className="text-xs font-mono font-bold text-[#078BFF]">{String(i + 1).padStart(2, '0')}</div>
            <div className="text-sm font-bold text-[#0B2B55] mt-1">{w.title}</div>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">{w.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
