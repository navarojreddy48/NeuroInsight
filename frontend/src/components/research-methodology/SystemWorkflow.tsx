import {WORKFLOW} from '../../data/platform';

// The internal workflow in compact form.
export default function SystemWorkflow() {
  return (
    <section className="glass p-6 sm:p-8 space-y-5">
      <div className="space-y-1">
        <span className="text-[0.8125rem] font-semibold text-accent">System workflow</span>
        <h2 className="text-xl font-semibold text-ink">From sign-in to a reviewable result</h2>
        <p className="text-sm text-ink-2 max-w-3xl">The eight stages of an analysis. Each result is stored with its inputs and explanations so it can be checked, not treated as a substitute for clinical judgement.</p>
      </div>
      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {WORKFLOW.map((w, i) => (
          <li key={w.key} className="rounded-2xl bg-white/45 border border-line p-4">
            <div className="text-[0.8125rem] font-mono font-semibold text-accent">{String(i + 1).padStart(2, '0')}</div>
            <div className="text-sm font-semibold text-ink mt-1">{w.title}</div>
            <p className="text-[0.8125rem] text-ink-2 mt-1 leading-relaxed">{w.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
