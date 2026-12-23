import {Link} from 'react-router-dom';

const STEPS = [
  {name: 'Inputs', sub: 'MRI, PET and clinical data'},
  {name: 'Preprocessing', sub: 'Quality checks, alignment, normalisation'},
  {name: 'Feature extraction', sub: 'Deep-learning segmentation'},
  {name: 'Multimodal fusion', sub: 'Adjusted for age and sex, joined with clinical data'},
  {name: 'Classification', sub: 'Deep learning gives CN, MCI or AD'},
  {name: 'Explainability', sub: 'SHAP, brain maps and Grad-CAM'},
];

export default function ApproachStrip() {
  return (
    <section aria-labelledby="approach-strip" className="glass p-7">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div>
          <h3 id="approach-strip" className="text-xl font-semibold">Analysis pipeline</h3>
          <p className="text-ink-3 mt-1">Every analysis runs these stages, from the scans to an explained result.</p>
        </div>
        <Link to="/research-methodology" className="btn btn-glass !py-2 !px-4 !text-sm self-start">Methodology</Link>
      </div>
      <ol className="mt-7 grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-x-5 gap-y-6">
        {STEPS.map((s, i) => (
          <li key={s.name} className="border-t-2 border-accent pt-3">
            <div className="font-semibold"><span className="text-ink-3 mr-1.5">{i + 1}.</span>{s.name}</div>
            <div className="text-sm text-ink-2 mt-1 leading-snug">{s.sub}</div>
          </li>
        ))}
      </ol>
    </section>
  );
}
