import {SectionHead} from '../Shell';

const AIMS = [
  {title: 'Research', text: 'Testing what MRI and amyloid PET add to clinical assessment.'},
  {title: 'Three kinds of data', text: 'Using MRI, amyloid PET and clinical scores together, in every analysis.'},
  {title: 'Explained predictions', text: 'Showing which brain regions and scores moved each result.'},
];
const FACTS = [
  {value: '17', label: 'brain regions measured'},
  {value: '3', label: 'groups: CN, MCI and AD'},
  {value: '7', label: 'clinical values'},
  {value: '541', label: 'ADNI participants in development'},
];

export default function MissionSection() {
  return (
    <section className="page py-16 lg:py-24 space-y-14">
      <dl className="glass grid grid-cols-2 lg:grid-cols-4 gap-y-8 p-7 sm:p-10">
        {FACTS.map((f) => <div key={f.label} className="flex flex-col-reverse justify-end gap-2 px-2"><dt className="text-ink-2 leading-snug">{f.label}</dt><dd className="display text-5xl sm:text-6xl">{f.value}</dd></div>)}
      </dl>
      <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-20 pt-6">
        <SectionHead title="Our mission">
          To explore the potential of artificial intelligence in neuroscience by combining advanced medical imaging, clinical information, and
          machine learning to support Alzheimer's disease research.
        </SectionHead>
        <dl className="space-y-6">{AIMS.map((a) => <div key={a.title}><dt className="font-semibold text-lg">{a.title}</dt><dd className="text-ink-2 mt-1 leading-relaxed">{a.text}</dd></div>)}</dl>
      </div>
    </section>
  );
}
