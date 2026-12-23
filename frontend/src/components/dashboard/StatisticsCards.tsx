import results from '../../data/modelResults.json';

const CARDS = [
  {title: 'CN vs MCI vs AD accuracy', value: `${results.main[1].accuracy.toFixed(1)}%`, note: `On ${results.main[1].n} held-out participants`},
  {title: 'CN vs AD accuracy', value: `${results.main[0].accuracy.toFixed(1)}%`, note: `On ${results.main[0].n} new participants`},
  {title: 'Brain regions', value: '17', note: 'Measured on both MRI and PET'},
  {title: 'Kinds of data', value: '3', note: 'MRI, PET and clinical scores'},
];

export default function StatisticsCards() {
  return (
    <dl className="glass grid grid-cols-2 xl:grid-cols-4 gap-x-6 gap-y-8 p-7">
      {CARDS.map((c) => (
        <div key={c.title} className="flex flex-col">
          <dt className="order-2 font-medium mt-2 leading-snug">{c.title}</dt>
          <dd className="order-1 display text-4xl sm:text-5xl">{c.value}</dd>
          <dd className="order-3 text-sm text-ink-3 mt-0.5">{c.note}</dd>
        </div>
      ))}
    </dl>
  );
}
