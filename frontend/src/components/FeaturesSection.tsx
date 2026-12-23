import {Scan, Crosshair, ClipboardList, BarChart3} from 'lucide-react';
import {SectionHead} from './Shell';

const FEATURES = [
  {title: 'MRI analysis', icon: Scan, wide: true, text: 'Measures the size of 17 brain regions on a T1-weighted MRI.', more: 'The regions include the hippocampus, which often shrinks in Alzheimer’s disease.'},
  {title: 'Amyloid PET analysis', icon: Crosshair, wide: false, text: 'Measures tracer uptake in the same regions on an AV45 PET.', more: 'Uptake is compared with the cerebellum, which is the reference region.'},
  {title: 'Clinical data', icon: ClipboardList, wide: false, text: 'Uses age, sex, MMSE, ADAS-Cog, CDR, education and APOE4.', more: 'Scores should come from the visit closest to the scans.'},
  {title: 'Explanations', icon: BarChart3, wide: true, text: 'Shows what moved each result, on the person’s own scan.', more: 'Effects add up exactly to the model’s score.'},
];

export default function FeaturesSection() {
  return (
    <section id="features" className="page py-16 lg:py-24 space-y-12">
      <SectionHead title="What NeuroInsight does">It measures, predicts and explains, all on your own computer.</SectionHead>
      <div className="grid md:grid-cols-5 gap-5">
        {FEATURES.map((f) => (
          <article key={f.title} className={`glass p-7 sm:p-8 flex flex-col gap-14 ${f.wide ? 'md:col-span-3' : 'md:col-span-2'}`}>
            <f.icon size={30} strokeWidth={1.6} className="text-accent" aria-hidden="true" />
            <div className="mt-auto">
              <h3 className="text-2xl font-semibold tracking-tight">{f.title}</h3>
              <p className="text-ink mt-3 leading-relaxed">{f.text}</p>
              <p className="text-ink-3 mt-1.5 leading-relaxed">{f.more}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
