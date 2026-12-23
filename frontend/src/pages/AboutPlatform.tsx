import {useEffect} from 'react';
import {Link} from 'react-router-dom';
import {Scan, Crosshair, ClipboardList} from 'lucide-react';
import AppLayout from '../layouts/AppLayout';
import ApproachStrip from '../components/approach/ApproachStrip';
import SystemWorkflow from '../components/research-methodology/SystemWorkflow';
import {PLATFORM, PROBLEMS, SOLUTIONS} from '../data/platform';

// About Platform inside the signed-in workspace, so the sidebar link stays in the dashboard instead of opening the landing site.
const INPUTS = [
  {name: 'T1 MRI', text: 'Brain structure: the size of 17 regions, including the hippocampus.', icon: Scan},
  {name: '18F-AV45 PET', text: 'Amyloid: tracer uptake in the same regions, against the cerebellum.', icon: Crosshair},
  {name: 'Clinical data', text: 'Age, sex, education, APOE4, MMSE, ADAS-Cog 13 and global CDR.', icon: ClipboardList},
];
const GROUPS = [
  {code: 'CN', name: 'Cognitively normal', text: 'Thinking and memory normal for age.', color: 'text-cn bg-cn/8 border-cn/25'},
  {code: 'MCI', name: 'Mild cognitive impairment', text: 'Measurable problems, daily life mostly unaffected.', color: 'text-mci bg-mci/8 border-mci/25'},
  {code: 'AD', name: 'Alzheimer’s disease', text: 'Dementia with a clinical diagnosis of Alzheimer’s disease.', color: 'text-ad bg-ad/8 border-ad/25'},
];

export default function AboutPlatform() {
  useEffect(() => {
    window.scrollTo({top: 0, behavior: 'instant'});
  }, []);

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto space-y-8 text-ink">
        <section className="px-1 pt-4 space-y-4 max-w-4xl">
          <p className="text-ink-3">About the platform</p>
          <h1 className="display text-4xl sm:text-5xl">{PLATFORM.title}</h1>
          <p className="lede">{PLATFORM.summary}</p>
          <p className="text-ink-3 leading-relaxed">Key terms: {PLATFORM.indexTerms.join(', ')}</p>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass p-6 space-y-4">
            <h2 className="text-lg font-semibold">What goes in</h2>
            <ul className="space-y-3">
              {INPUTS.map((x) => {
                const Icon = x.icon;
                return (
                  <li key={x.name} className="flex gap-3">
                    <div className="w-9 h-9 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0"><Icon size={18} /></div>
                    <div><div className="text-sm font-semibold">{x.name}</div><p className="text-[0.8125rem] text-ink-2 leading-relaxed">{x.text}</p></div>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="glass p-6 space-y-4">
            <h2 className="text-lg font-semibold">What comes out</h2>
            <ul className="space-y-3">
              {GROUPS.map((g) => (
                <li key={g.code} className="flex gap-3 items-start">
                  <span className={`font-mono font-semibold text-[0.8125rem] px-2.5 py-1 rounded-lg border ${g.color}`}>{g.code}</span>
                  <div><div className="text-sm font-semibold">{g.name}</div><p className="text-[0.8125rem] text-ink-2">{g.text}</p></div>
                </li>
              ))}
            </ul>
            <p className="text-[0.8125rem] text-ink-3 leading-relaxed">Each result comes with a probability for every group and an explanation of which regions and inputs moved it.</p>
          </div>
        </section>

        <ApproachStrip />

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass p-6">
            <h2 className="text-sm font-semibold text-rose-700 mb-4">The problem</h2>
            <ul className="space-y-4">{PROBLEMS.map((p) => <li key={p.title}><div className="text-sm font-semibold">{p.title}</div><p className="text-sm text-ink-2 leading-relaxed">{p.text}</p></li>)}</ul>
          </div>
          <div className="glass p-6">
            <h2 className="text-sm font-semibold text-cn mb-4">How NeuroInsight addresses it</h2>
            <ul className="space-y-4">{SOLUTIONS.map((s) => <li key={s.title}><div className="text-sm font-semibold">{s.title}</div><p className="text-sm text-ink-2 leading-relaxed">{s.text}</p></li>)}</ul>
          </div>
        </section>

        <SystemWorkflow />

        <p className="text-[0.8125rem] text-ink-3">
          Research use only; not for diagnosis. See <Link to="/model-results" className="text-accent underline">Model Results</Link> for measured accuracy and{' '}
          <Link to="/research-methodology" className="text-accent underline">Research &amp; Methodology</Link> for how each stage runs.
        </p>
      </div>
    </AppLayout>
  );
}
