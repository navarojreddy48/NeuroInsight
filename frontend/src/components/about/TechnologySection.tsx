import {Scan, Crosshair, ClipboardList, BrainCircuit} from 'lucide-react';
import {SectionHead} from '../Shell';

const PARTS = [
  {title: 'MRI analysis', icon: Scan, text: 'SynthStrip outlines the brain and SynthSeg marks its regions on the MRI.', details: ['T1-weighted high-resolution structural MRI', 'Region sizes compared with healthy people of the same age and sex']},
  {title: 'Amyloid PET analysis', icon: Crosshair, text: 'Each PET is lined up with the person’s own MRI, and uptake is compared with the cerebellum.', details: ['18F-AV45 amyloid tracer', 'Uptake measured in the same regions as the MRI']},
  {title: 'Clinical data', icon: ClipboardList, text: 'Uses age, sex, education, MMSE, ADAS-Cog, CDR and APOE4.', details: ['Cognitive tests: MMSE and ADAS-Cog', 'Global Clinical Dementia Rating', 'Number of APOE4 copies']},
  {title: 'Prediction', icon: BrainCircuit, text: 'A deep-learning network, trained on participants of known diagnosis, fuses each person’s scans and clinical data into one answer.', details: ['A probability for each group', 'The closest of three groups: CN, MCI or AD']},
];

export default function TechnologySection() {
  return (
    <section id="technology" className="page py-16 lg:py-24 space-y-12">
      <SectionHead title="The technology inside">Imaging, clinical data and prediction work together in every analysis.</SectionHead>
      <div className="glass px-7 sm:px-10 divide-y divide-line">
        {PARTS.map((p) => (
          <article key={p.title} className="py-9 grid md:grid-cols-[15rem_1fr_1fr] gap-x-10 gap-y-4">
            <h3 className="text-xl font-semibold flex items-start gap-3"><p.icon size={24} strokeWidth={1.7} className="text-accent shrink-0 mt-0.5" aria-hidden="true" />{p.title}</h3>
            <p className="leading-relaxed">{p.text}</p>
            <ul className="space-y-1.5 text-ink-2 leading-relaxed list-disc pl-4 marker:text-ink-3">{p.details.map((d) => <li key={d}>{d}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}
