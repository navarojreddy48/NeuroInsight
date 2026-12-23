import results from '../data/modelResults.json';
import {SectionHead} from './Shell';

function Bars({rows}: {rows: {name: string; value: number}[]}) {
  const max = Math.max(...rows.map((r) => r.value));
  return (
    <dl className="space-y-4">
      {rows.map((r) => (
        <div key={r.name} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1.5 text-[0.9375rem]">
          <dt>{r.name}</dt>
          <dd className="tabular-nums text-ink-2">{r.value.toFixed(2)}</dd>
          <div className="col-span-2 h-2 rounded-full bg-ink/8"><div className="h-full rounded-full bg-accent" style={{width: `${(100 * r.value) / max}%`}} /></div>
        </div>
      ))}
    </dl>
  );
}

/** Measured averages from the study, not illustrations. Produced by export_model_results.py. */
export default function ImportancePanels() {
  const {mriRegions, threeGroupInputs} = results.importance;
  const panels = [
    {title: 'CN vs AD: MRI regions', text: 'The regions whose size moved the score most.', rows: mriRegions},
    {title: 'CN vs MCI vs AD: inputs', text: 'CDR counts most. It is closely tied to how the diagnosis is made.', rows: threeGroupInputs},
  ];
  return (
    <section id="explainability" className="page py-16 lg:py-24 space-y-12">
      <SectionHead title="See what moved a result">
        Every analysis shows which brain regions and scores moved its result, drawn on the person’s own scan. These charts show the average
        effect across participants held out from training.
      </SectionHead>
      <div className="grid lg:grid-cols-2 gap-5">
        {panels.map((p) => (
          <article key={p.title} className="glass p-7 sm:p-9 space-y-7">
            <div><h3 className="text-xl font-semibold">{p.title}</h3><p className="text-ink-2 mt-1.5">{p.text}</p></div>
            <Bars rows={p.rows} />
          </article>
        ))}
      </div>
      <p className="text-[0.9375rem] text-ink-3 max-w-2xl leading-relaxed">
        Longer bars moved the score more, in either direction. They show what the models used, not what causes Alzheimer’s disease.
      </p>
    </section>
  );
}
