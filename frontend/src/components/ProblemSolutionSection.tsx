import {PROBLEMS, SOLUTIONS} from '../data/platform';
import {SectionHead} from './Shell';

export default function ProblemSolutionSection() {
  return (
    <section id="about" className="page py-16 lg:py-24 space-y-12">
      <SectionHead title="The problem, and how NeuroInsight addresses it">
        MRI shows the size of brain regions. Amyloid PET shows uptake of a tracer that binds to amyloid plaques. Clinical scores describe memory
        and thinking. NeuroInsight uses all three and shows how each one affected the result.
      </SectionHead>
      <div className="grid lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-16 items-start">
        <div className="lg:pt-9">
          <h3 className="text-xl font-semibold mb-6">The problem</h3>
          <dl className="space-y-7">
            {PROBLEMS.map((p) => <div key={p.title}><dt className="font-semibold">{p.title}</dt><dd className="text-ink-2 mt-1.5 leading-relaxed">{p.text}</dd></div>)}
          </dl>
        </div>
        <div className="glass p-7 sm:p-9">
          <h3 className="text-xl font-semibold mb-6">How NeuroInsight helps</h3>
          <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-7">
            {SOLUTIONS.map((s) => <div key={s.title}><dt className="font-semibold">{s.title}</dt><dd className="text-ink-2 mt-1.5 leading-relaxed">{s.text}</dd></div>)}
          </dl>
        </div>
      </div>
    </section>
  );
}
