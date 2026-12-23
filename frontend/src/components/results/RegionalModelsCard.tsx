import {HYBRID, modelName} from '../../data/modelName';
import type {PredictionResult, RegionalAnswer, TargetClass} from '../../types';

const NAMES: Record<TargetClass, string> = {
  CN: 'Cognitively normal (CN)',
  MCI: 'Mild cognitive impairment (MCI)',
  AD: 'Alzheimer’s disease (AD)',
};

const FIELDS: Record<string, string> = {
  education: 'years of education',
  apoe4: 'APOE4',
};

const percent = (v: number) => `${(v * 100).toFixed(1)}%`;
const list = (keys: string[]) => keys.map((k) => FIELDS[k] || k).join(' and ');

function Accuracy({answer}: {answer: RegionalAnswer}) {
  const t = answer.tested_on;
  return (
    <p className="text-xs text-slate-600 leading-relaxed">
      On {t.n} held-out ADNI participants, this model was right {t.correct} times ({percent(t.accuracy)}, 95% interval{' '}
      {(t.accuracy95[0] * 100).toFixed(0)}–{percent(t.accuracy95[1])}).
    </p>
  );
}

function Answer({title, question, answer}: {title: string; question: string; answer: RegionalAnswer}) {
  return (
    <section className="space-y-3">
      <div>
        <h3 className="text-sm font-bold">{title}</h3>
        <p className="text-xs text-slate-600 mt-0.5">{question}</p>
      </div>
      <dl className="space-y-2">
        {(['CN', 'MCI', 'AD'] as const).map((key) => {
          const value = answer.probabilities[key];
          if (value === undefined) return null;
          const chosen = key === answer.predicted_class;
          return (
            <div key={key}>
              <div className={`flex justify-between gap-3 text-sm ${chosen ? 'font-bold' : 'text-slate-600'}`}>
                <dt>{NAMES[key]}</dt>
                <dd className="tabular-nums">{value > 0.999 ? 'over 99.9%' : value < 0.001 ? 'under 0.1%' : percent(value)}</dd>
              </div>
              <div className="mt-1 h-2 rounded-sm bg-[#EEF4FB]" aria-hidden="true">
                <div className={`h-full rounded-sm ${chosen ? 'bg-[#0874D1]' : 'bg-slate-400'}`} style={{width: percent(value)}} />
              </div>
            </div>
          );
        })}
      </dl>
      <p className="text-xs text-slate-600">Used: {answer.inputs}.</p>
      <Accuracy answer={answer} />
    </section>
  );
}

export default function RegionalModelsCard({result}: {result: PredictionResult}) {
  const r = result.regional_models;
  if (r?.status !== 'completed') return null;   // only results from a previous version have none
  const name = modelName(result);

  return (
    <section aria-labelledby="regional-title" className="bg-white rounded-2xl border border-[#DFE9F5] p-6 space-y-6 text-[#142B4E]">
      <h2 id="regional-title" className="text-lg font-bold">{name}</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Answer title="CN vs MCI vs AD" question="Which of the three groups is the closest match?" answer={r.three_class} />
            <Answer
              title="CN vs AD"
              question="If MCI is left out, is the pattern closer to CN or AD? This model cannot answer MCI."
              answer={r.cn_vs_ad}
            />
          </div>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600 leading-relaxed">
            <li>CDR was used in the three-group result. It is closely tied to how the diagnosis is made, so it raises accuracy.</li>
            {r.estimated_fields.length > 0 && <li>No value was entered for {list(r.estimated_fields)}, so a typical value was used.</li>}
            {name === HYBRID && <li>CN vs AD comes from a separate model that uses no cognitive tests, so the two answers can differ.</li>}
          </ul>
    </section>
  );
}
