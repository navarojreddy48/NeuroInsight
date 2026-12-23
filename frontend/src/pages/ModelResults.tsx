import {useState} from 'react';
import AppLayout from '../layouts/AppLayout';
import AblationChart from '../components/model-results/AblationChart';
import ConfusionMatrix from '../components/model-results/ConfusionMatrix';
import results from '../data/modelResults.json';
import {Link} from 'react-router-dom';
import {ArrowRight, BadgeCheck, FileText} from 'lucide-react';

type Task = keyof typeof results.ablation;

const TASKS: {id: Task; label: string; chance: number; withData: string}[] = [
  {id: 'cn-ad', label: 'CN vs AD', chance: 50, withData: 'With age, sex, education and APOE4'},
  {id: 'cn-mci-ad', label: 'CN vs MCI vs AD', chance: 33.3, withData: 'With clinical data, including CDR'},
];

const FINDINGS: Record<Task, string> = {
  'cn-ad':
    'MRI and PET together did better than either scan alone. Adding age, sex, education and APOE4 did not raise accuracy further. Background means those four.',
  'cn-mci-ad':
    'The same network with some data hidden. MCI is hard to recognise from scans alone. Clinical data makes the largest difference, mostly through CDR, which is closely tied to how the diagnosis itself is made.',
};

export default function ModelResults() {
  const [task, setTask] = useState<Task>('cn-ad');
  const total = results.participants.reduce((a, b) => a + b, 0);
  const active = TASKS.find((t) => t.id === task)!;
  const matrices = results.main.filter((m) => (m.classes.length === 2) === (task === 'cn-ad'));

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto space-y-8 text-[#142B4E]">
        <header className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Model results</h1>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
            Accuracy on ADNI participants who were never used in training. The deep-learning network was tested on{' '}
            {results.main[1].n} people: {results.heldOut.groups[0]} cognitively normal (CN), {results.heldOut.groups[1]} with mild
            cognitive impairment (MCI) and {results.heldOut.groups[2]} with Alzheimer’s disease (AD). The CN vs AD model was tested on the {results.main[0].n}{' '}
            people with CN or AD among the newest {total} of them. Both models were frozen before their tests.
          </p>
        </header>

        <section aria-label="Approach" className="rounded-2xl border border-[#CBDDF5] bg-white p-5 sm:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-6 items-center">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#078BFF]"><FileText size={14} /> How these results were produced</div>
              <p className="text-sm text-slate-700 leading-relaxed">
                NeuroInsight’s multimodal fusion pipeline: MRI and amyloid PET are preprocessed, deep-learning feature extraction takes their
                features, they are fused with the clinical data and a hybrid deep-learning network assigns CN, MCI or AD.
              </p>
              <Link to="/research-methodology" className="inline-flex items-center gap-1 text-xs font-bold text-[#0069C9] hover:underline">How each stage runs <ArrowRight size={13} /></Link>
            </div>
            <ol className="grid grid-cols-2 sm:grid-cols-3 2xl:grid-cols-5 gap-2">
              {['Preprocessing', 'Feature extraction', 'Multimodal fusion', 'Classification', 'Explainability'].map((x, i) => (
                <li key={x} className="relative rounded-xl bg-[#F3F7FD] border border-[#DFE9F5] px-3 py-3 text-center">
                  <span className="mx-auto mb-1.5 w-6 h-6 rounded-full bg-[#078BFF] text-white text-xs font-mono font-bold flex items-center justify-center">{i + 1}</span>
                  <span className="block text-xs font-semibold leading-snug">{x}</span>
                </li>
              ))}
            </ol>
          </div>
          <p className="mt-5 pt-4 border-t border-[#EEF3FA] flex items-start gap-2 text-xs text-slate-600">
            <BadgeCheck size={15} className="text-emerald-600 shrink-0" />
            <span>Every accuracy on this page was measured on held-out people, except where cross-validation is stated.</span>
          </p>
        </section>

        <section aria-label="Main results" className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {results.main.map((m) => (
            <article key={m.id} className="bg-white rounded-2xl border border-[#DFE9F5] p-6">
              <h2 className="text-sm font-bold">{m.task}</h2>
              <p className="text-xs text-slate-600 mt-1 min-h-8">{m.inputs}</p>
              <p className="text-4xl font-extrabold tracking-tight mt-4">{m.accuracy.toFixed(1)}%</p>
              <p className="text-xs text-slate-600 mt-2">
                {m.correct} of {m.n} correct
              </p>
              <p className="text-xs text-slate-600 mt-0.5">
                95% interval {m.low.toFixed(1)}–{m.high.toFixed(1)}%
              </p>
              <p className="text-xs text-slate-600 mt-0.5">{m.crossValidation.toFixed(1)}% in cross-validation</p>
            </article>
          ))}
        </section>

        <section className="bg-white rounded-2xl border border-[#DFE9F5] p-5 sm:p-7 space-y-6" aria-labelledby="ablation-title">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div>
              <h2 id="ablation-title" className="text-lg font-bold">Ablation: what each kind of data adds</h2>
              <p className="text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">{FINDINGS[task]}</p>
            </div>
            <div role="group" aria-label="Classification task" className="inline-flex self-start shrink-0 rounded-xl bg-[#EAF2FC] p-1">
              {TASKS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={task === t.id}
                  onClick={() => setTask(t.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0069C9] ${
                    task === t.id ? 'bg-white text-[#142B4E] shadow-sm' : 'text-slate-600 hover:text-[#142B4E]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <AblationChart rows={results.ablation[task]} chance={active.chance} withData={active.withData} />

          <div className="border-t border-slate-200 pt-6">
            <h3 className="text-base font-bold">Where the model was right and wrong</h3>
            <p className="text-sm text-slate-600 mt-1">This is the main result above for this task. Rows are the actual diagnosis. Columns are the prediction.</p>
            <div className="mt-5 max-w-xl">
              {matrices.map((m) => (
                <ConfusionMatrix key={m.id} title={m.inputs} classes={m.classes} counts={m.confusion} />
              ))}
            </div>
          </div>
        </section>

        <section className="space-y-3" aria-labelledby="limits-title">
          <h2 id="limits-title" className="text-lg font-bold">Read these results with care</h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600 leading-relaxed max-w-3xl">
            <li>Differences of a few points between rows can be chance.</li>
            <li>
              The scans add little to the three-group result: a separate model that used only the clinical data scored{' '}
              {results.heldOut.clinicalOnly.toFixed(1)}% on the same {results.main[1].n} people.
            </li>
            <li>The {results.main[1].n} people were held out from training, but they had been used in other tests during this project.</li>
            <li>
              CDR and the cognitive tests overlap with how the diagnosis is made, so they raise accuracy. The three-group model
              is less accurate when CDR is not available.
            </li>
            <li>
              Everyone came from ADNI, so this does not show how the models perform elsewhere. {results.excluded} of{' '}
              {total + results.excluded} selected people were left out because their PET did not cover the reference region.
            </li>
            <li>This is research software and must not be used to diagnose anyone.</li>
          </ul>
        </section>
      </div>
    </AppLayout>
  );
}
