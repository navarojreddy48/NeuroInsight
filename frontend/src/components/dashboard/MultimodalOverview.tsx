import {Scan, Crosshair, ClipboardList} from 'lucide-react';

const INPUTS = [
  {title: 'T1-weighted MRI', icon: Scan, text: 'Shows the size of brain regions, such as the hippocampus and the fluid spaces.', note: '18 measurements'},
  {title: '18F-AV45 Amyloid PET', icon: Crosshair, text: 'Shows how much tracer each region takes up. The tracer binds to amyloid plaques.', note: '18 measurements'},
  {title: 'Clinical Information', icon: ClipboardList, text: 'Age, sex, MMSE, ADAS-Cog 13 and CDR are required. Education and APOE4 are optional.', note: 'Use the visit closest to the scans'},
];

export default function MultimodalOverview() {
  return (
    <section className="glass p-7">
      <h3 className="text-xl font-semibold">What goes into an analysis</h3>
      <p className="text-ink-3 mt-1">Imaging features and clinical data are fused into one result: CN, MCI or AD.</p>
      <div className="grid md:grid-cols-3 gap-8 mt-7">
        {INPUTS.map((i) => (
          <div key={i.title}>
            <i.icon size={26} strokeWidth={1.7} className="text-accent" aria-hidden="true" />
            <h4 className="font-semibold mt-4">{i.title}</h4>
            <p className="text-[0.9375rem] text-ink-2 mt-1.5 leading-relaxed">{i.text}</p>
            <p className="text-sm text-ink-3 mt-2">{i.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
