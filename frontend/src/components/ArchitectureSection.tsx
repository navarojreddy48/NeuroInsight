import {Scan, Crosshair, ClipboardList} from 'lucide-react';
import {SectionHead} from './Shell';

const INPUTS = [
  {title: '3D T1 MRI', desc: 'Brain structure', icon: Scan},
  {title: '3D 18F-AV45 PET', desc: 'Amyloid uptake', icon: Crosshair},
  {title: 'Clinical data', desc: 'Age, sex, education, APOE4, MMSE, ADAS-Cog 13, CDR', icon: ClipboardList},
];
const STAGES = [
  {title: 'Preprocessing', points: ['Quality assessment', 'Spatial standardisation', 'Dimensional consistency checks', 'Intensity normalisation']},
  {title: 'Feature extraction', points: ['3D networks read the MRI and the PET', 'Brain divided into 17 regions', 'Size and amyloid uptake of each region']},
  {title: 'Multimodal feature fusion', points: ['Scan features adjusted for age and sex', 'Joined with the clinical data', 'A learned weight for each kind of data']},
  {title: 'Classification', points: ['Hybrid deep-learning network', 'A probability for each group', 'Predicted group = highest probability']},
];
const OUTPUTS = [
  {code: 'CN', name: 'Cognitively Normal', color: 'text-cn'},
  {code: 'MCI', name: 'Mild Cognitive Impairment', color: 'text-mci'},
  {code: 'AD', name: 'Alzheimer’s Disease', color: 'text-ad'},
];
const EXPLAIN = [
  {title: 'MRI explanation', text: 'Regional brain map on the person’s own MRI: which region sizes moved the CN vs AD result.'},
  {title: 'PET explanation', text: 'Amyloid uptake in each region, compared with healthy people of the same age and sex.'},
  {title: 'Clinical explanation', text: 'Contribution of each clinical input. Effects add up exactly to the model’s score.'},
];

/** Three strands of data running down into one fused result. */
function Strands({flip = false}: {flip?: boolean}) {
  return (
    <svg viewBox="0 0 600 64" preserveAspectRatio="none" className={`hidden md:block w-full h-16 ${flip ? 'rotate-180' : ''}`} aria-hidden="true">
      <g fill="none" strokeWidth="2" vectorEffect="non-scaling-stroke">
        <path d="M100 0C100 44 300 20 300 64" stroke="var(--color-accent)" /><path d="M300 0V64" stroke="var(--color-ad)" /><path d="M500 0C500 44 300 20 300 64" stroke="var(--color-aqua-fill)" />
      </g>
    </svg>
  );
}

export default function ArchitectureSection() {
  return (
    <section id="architecture" className="page py-16 lg:py-24 space-y-12">
      <SectionHead title="How a result is made">
        Three inputs are prepared and measured, fused into one representation, classified into CN, MCI or AD, and explained one by one.
      </SectionHead>
      <div>
        <ul className="grid md:grid-cols-3 gap-4">
          {INPUTS.map((i) => (
            <li key={i.title} className="glass p-6 flex items-center gap-4">
              <i.icon size={26} strokeWidth={1.6} className="text-accent shrink-0" aria-hidden="true" />
              <div><div className="font-semibold">{i.title}</div><div className="text-[0.9375rem] text-ink-3 leading-snug mt-0.5">{i.desc}</div></div>
            </li>
          ))}
        </ul>
        <Strands />
        <ol className="glass max-md:mt-4 p-7 sm:p-9 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {STAGES.map((s, i) => (
            <li key={s.title}>
              <h3 className="font-semibold text-lg leading-snug"><span className="text-ink-3 mr-1.5">{i + 1}.</span>{s.title}</h3>
              <ul className="mt-3 space-y-2 text-[0.9375rem] text-ink-2 leading-snug">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </li>
          ))}
        </ol>
        <Strands flip />
        <div className="grid md:grid-cols-3 gap-4 max-md:mt-4">
          {OUTPUTS.map((o) => (
            <div key={o.code} className="glass p-6 text-center"><div className={`display text-4xl ${o.color}`}>{o.code}</div><div className="text-ink-2 mt-1.5">{o.name}</div></div>
          ))}
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-8 pt-2">
        {EXPLAIN.map((e) => <div key={e.title}><h3 className="font-semibold">{e.title}</h3><p className="text-ink-2 mt-1.5 leading-relaxed">{e.text}</p></div>)}
      </div>
      <p className="text-[0.9375rem] text-ink-3 max-w-2xl leading-relaxed">
        3D Grad-CAM maps come from the network’s own MRI and PET parts. They are coarse and show what supported each part’s answer.
      </p>
    </section>
  );
}
