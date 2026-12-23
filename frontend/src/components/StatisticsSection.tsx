import results from '../data/modelResults.json';
import {PeopleDots, SectionHead} from './Shell';

const TASKS = [
  {r: results.main[1], title: 'CN, MCI or AD', note: 'people held out from training were placed in the right group, using scans and clinical data.'},
  {r: results.main[0], title: 'CN or AD', note: 'new participants were placed in the right group, using scans and background data only.'},
];

export default function StatisticsSection() {
  return (
    <section className="page py-16 lg:py-24 space-y-12">
      <SectionHead title="Tested on people the models had never seen">Each dot is one person. Filled dots were placed in the right group.</SectionHead>
      <div className="grid lg:grid-cols-[1.7fr_1fr] gap-5">
        {TASKS.map(({r, title, note}) => (
          <article key={r.id} className="glass p-7 sm:p-9 flex flex-col gap-7">
            <div>
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="display text-6xl sm:text-7xl mt-3">{r.accuracy.toFixed(1)}%</p>
              <p className="text-ink-2 mt-3 max-w-md leading-relaxed">{r.correct} of {r.n} {note}</p>
            </div>
            <div className="mt-auto"><PeopleDots correct={r.correct} n={r.n} /></div>
          </article>
        ))}
      </div>
    </section>
  );
}
