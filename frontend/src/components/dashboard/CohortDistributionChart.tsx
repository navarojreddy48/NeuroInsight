const STEPS = [
  {title: 'Upload', time: 'You', desc: 'You provide an MRI, an AV45 PET and clinical scores.'},
  {title: 'Measure', time: 'Longest step', desc: 'The brain is divided into regions, and the PET is lined up with the MRI.'},
  {title: 'Predict', time: 'Seconds', desc: 'The deep-learning network estimates the closest group.'},
  {title: 'Explain', time: 'Seconds', desc: 'Brain maps and charts show what moved the result.'},
];

export default function CohortDistributionChart() {
  return (
    <section className="glass p-7">
      <h3 className="text-xl font-semibold">How an analysis works</h3>
      <p className="text-ink-3 mt-1">Several minutes in total. It runs on this computer only.</p>
      <ol className="mt-5 divide-y divide-line">
        {STEPS.map((s, i) => (
          <li key={s.title} className="py-4 last:pb-0 grid grid-cols-[1.75rem_1fr_auto] gap-x-2">
            <span className="font-semibold text-accent tabular-nums">{i + 1}</span>
            <div><div className="font-semibold">{s.title}</div><p className="text-[0.9375rem] text-ink-2 mt-0.5 leading-relaxed">{s.desc}</p></div>
            <span className="text-sm text-ink-3">{s.time}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
