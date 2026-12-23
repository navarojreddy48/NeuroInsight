import results from '../data/modelResults.json';

function Bars({rows}: {rows: {name: string; value: number}[]}) {
  const max = Math.max(...rows.map((r) => r.value));
  return (
    <dl className="space-y-3">
      {rows.map((r) => (
        <div key={r.name}>
          <div className="flex justify-between gap-3 text-sm">
            <dt className="font-semibold">{r.name}</dt>
            <dd className="tabular-nums text-slate-600">{r.value.toFixed(2)}</dd>
          </div>
          <div className="mt-1 h-2.5 rounded-sm bg-[#DCE9F8]" aria-hidden="true">
            <div className="h-full rounded-sm bg-[#0874D1]" style={{width: `${(r.value / max) * 100}%`}} />
          </div>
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
    <section id="explainability" className="bg-white py-24 px-6 lg:px-12 text-[#10264A]">
      <div className="max-w-[1200px] mx-auto space-y-10">
        <div className="max-w-2xl space-y-3">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2B55] tracking-tight">See what moved a result</h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Every analysis shows which brain regions and scores moved its result, drawn on the person’s own scan. These charts
            show the average effect across participants held out from training.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {panels.map((p) => (
            <div key={p.title} className="rounded-2xl bg-[#F3F8FF] border border-[#CBDDF5] p-7 space-y-5">
              <div>
                <h3 className="text-lg font-bold text-[#0B2B55]">{p.title}</h3>
                <p className="text-sm text-slate-600 mt-1">{p.text}</p>
              </div>
              <Bars rows={p.rows} />
            </div>
          ))}
        </div>
        <p className="text-sm text-slate-600 max-w-2xl">
          Longer bars moved the score more, in either direction. They show what the models used, not what causes Alzheimer’s disease.
        </p>
      </div>
    </section>
  );
}
