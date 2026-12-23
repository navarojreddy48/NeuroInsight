import {WORKFLOW} from '../data/platform';
import {SectionHead} from './Shell';

export default function WorkflowSection() {
  return (
    <section className="page py-16 lg:py-24 grid lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-16 items-start">
      <div className="lg:sticky lg:top-32">
        <SectionHead title="From sign-in to a stored result">Eight stages, ending in a result that can be reviewed later. Each analysis takes several minutes on this computer.</SectionHead>
      </div>
      <ol className="glass px-7 sm:px-9 divide-y divide-line">
        {WORKFLOW.map((s, i) => (
          <li key={s.key} className="py-6 grid grid-cols-[2rem_1fr] gap-3">
            <span className="text-lg font-semibold text-accent tabular-nums">{i + 1}</span>
            <div><h3 className="font-semibold text-lg leading-7">{s.title}</h3><p className="text-ink-2 mt-1 leading-relaxed">{s.text}</p></div>
          </li>
        ))}
      </ol>
    </section>
  );
}
