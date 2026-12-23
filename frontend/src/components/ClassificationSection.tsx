import results from '../data/modelResults.json';
import {SectionHead} from './Shell';

const three = results.main[1];
const CLASSES = [
  {code: 'CN', title: 'Cognitively Normal', color: 'text-cn', bar: 'bg-cn', desc: 'People whose thinking and memory are normal for their age.', signs: ['Normal age-adjusted cognitive performance (MMSE 28-30)', 'Intact medial temporal lobe volume on T1 MRI', 'Minimal cortical beta-amyloid retention on PET']},
  {code: 'MCI', title: 'Mild Cognitive Impairment', color: 'text-mci', bar: 'bg-mci', desc: 'Measurable memory or thinking problems, while daily life is mostly unaffected.', signs: ['Objective memory impairment with preserved daily function', 'Subtle hippocampal/entorhinal volume shrinkage', 'Intermediate or localized amyloid tracer deposition']},
  {code: 'AD', title: 'Alzheimer’s Disease', color: 'text-ad', bar: 'bg-ad', desc: 'Dementia with a clinical diagnosis of Alzheimer’s disease.', signs: ['Significant cognitive decline affecting multiple domains', 'Pronounced cerebral cortical atrophy & ventricular enlargement', 'Extensive diffuse neocortical amyloid plaque accumulation']},
];

export default function ClassificationSection({signs = false}: {signs?: boolean}) {
  return (
    <section className="page py-16 lg:py-24 space-y-12">
      <SectionHead title="The three groups">
        The groups follow the clinical diagnoses recorded in the ADNI study. They overlap, and MCI is the hardest to recognise from scans alone.
      </SectionHead>
      <div className="grid lg:grid-cols-3 gap-5">
        {CLASSES.map((c, i) => {
          const total = three.confusion[i].reduce((a, b) => a + b, 0), right = three.confusion[i][i];
          return (
            <article key={c.code} className="glass p-7 sm:p-8 flex flex-col">
              <div className={`display text-6xl ${c.color}`}>{c.code}</div>
              <h3 className="text-xl font-semibold mt-5">{c.title}</h3>
              <p className="text-ink-2 mt-2 leading-relaxed">{c.desc}</p>
              {signs && (
                <div className="mt-6">
                  <h4 className="font-semibold text-[0.9375rem]">Typical signs</h4>
                  <ul className="mt-2 space-y-2 text-[0.9375rem] text-ink-2 leading-snug list-disc pl-4 marker:text-ink-3">{c.signs.map((s) => <li key={s}>{s}</li>)}</ul>
                </div>
              )}
              <div className="mt-auto pt-8">
                <div className="h-2 rounded-full bg-ink/8"><div className={`h-full rounded-full ${c.bar}`} style={{width: `${(100 * right) / total}%`}} /></div>
                <p className="text-[0.9375rem] text-ink-2 mt-3">{right} of {total} recognised in the held-out test</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
