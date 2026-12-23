import {useEffect} from 'react';
import {Link} from 'react-router-dom';
import {Info, GraduationCap, Users, Scan, Crosshair, ClipboardList} from 'lucide-react';
import AppLayout from '../layouts/AppLayout';
import ApproachStrip from '../components/approach/ApproachStrip';
import SystemWorkflow from '../components/research-methodology/SystemWorkflow';
import {PLATFORM, PROBLEMS, SOLUTIONS, RELATED_WORK} from '../data/platform';

// About Platform inside the signed-in workspace, so the sidebar link stays in the dashboard instead of opening the landing site.
const INPUTS = [
  {name: 'T1 MRI', text: 'Brain structure: the size of 17 regions, including the hippocampus.', icon: Scan},
  {name: '18F-AV45 PET', text: 'Amyloid: tracer uptake in the same regions, against the cerebellum.', icon: Crosshair},
  {name: 'Clinical data', text: 'Age, sex, education, APOE4, MMSE, ADAS-Cog 13 and global CDR.', icon: ClipboardList},
];
const GROUPS = [
  {code: 'CN', name: 'Cognitively normal', text: 'Thinking and memory normal for age.', color: 'text-emerald-600 bg-emerald-50 border-emerald-200'},
  {code: 'MCI', name: 'Mild cognitive impairment', text: 'Measurable problems, daily life mostly unaffected.', color: 'text-[#078BFF] bg-blue-50 border-blue-200'},
  {code: 'AD', name: 'Alzheimer’s disease', text: 'Dementia with a clinical diagnosis of Alzheimer’s disease.', color: 'text-purple-600 bg-purple-50 border-purple-200'},
];

export default function AboutPlatform() {
  useEffect(() => {
    window.scrollTo({top: 0, behavior: 'instant'});
  }, []);

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto space-y-8 text-[#142B4E]">
        <section className="relative overflow-hidden bg-gradient-to-br from-[#06152F] via-[#071A36] to-[#0B2B55] rounded-3xl border border-[#0B2B55] p-8 md:p-12 text-white">
          <div className="max-w-4xl space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#078BFF]/20 text-[#08D9F2] border border-[#08D9F2]/30"><Info size={14} /> About the platform</span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">{PLATFORM.title}</h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{PLATFORM.summary}</p>
            <div className="flex flex-wrap gap-2 pt-2">
              {PLATFORM.indexTerms.map((t) => <span key={t} className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/10 border border-white/10 text-slate-200">{t}</span>)}
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-[#DFE9F5] p-6 space-y-4">
            <h2 className="text-base font-extrabold">What goes in</h2>
            <ul className="space-y-3">
              {INPUTS.map((x) => {
                const Icon = x.icon;
                return (
                  <li key={x.name} className="flex gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#078BFF]/10 text-[#078BFF] flex items-center justify-center shrink-0"><Icon size={18} /></div>
                    <div><div className="text-sm font-bold">{x.name}</div><p className="text-xs text-slate-600 leading-relaxed">{x.text}</p></div>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="bg-white rounded-2xl border border-[#DFE9F5] p-6 space-y-4">
            <h2 className="text-base font-extrabold">What comes out</h2>
            <ul className="space-y-3">
              {GROUPS.map((g) => (
                <li key={g.code} className="flex gap-3 items-start">
                  <span className={`font-mono font-extrabold text-xs px-2.5 py-1 rounded-lg border ${g.color}`}>{g.code}</span>
                  <div><div className="text-sm font-bold">{g.name}</div><p className="text-xs text-slate-600">{g.text}</p></div>
                </li>
              ))}
            </ul>
            <p className="text-xs text-slate-500 leading-relaxed">Each result comes with a probability for every group and an explanation of which regions and inputs moved it.</p>
          </div>
        </section>

        <ApproachStrip />

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-[#DFE9F5] p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-rose-600 mb-4">The problem</h2>
            <ul className="space-y-4">{PROBLEMS.map((p) => <li key={p.title}><div className="text-sm font-bold">{p.title}</div><p className="text-sm text-slate-600 leading-relaxed">{p.text}</p></li>)}</ul>
          </div>
          <div className="bg-white rounded-2xl border border-[#DFE9F5] p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-600 mb-4">How NeuroInsight addresses it</h2>
            <ul className="space-y-4">{SOLUTIONS.map((s) => <li key={s.title}><div className="text-sm font-bold">{s.title}</div><p className="text-sm text-slate-600 leading-relaxed">{s.text}</p></li>)}</ul>
          </div>
        </section>

        <SystemWorkflow />

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 bg-white rounded-2xl border border-[#DFE9F5] p-6">
            <div className="flex items-center gap-2 text-sm font-bold mb-4"><Users size={16} className="text-[#078BFF]" /> Project team</div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PLATFORM.authors.map((a) => <li key={a} className="rounded-xl bg-[#F3F7FD] border border-[#DFE9F5] px-4 py-3 text-sm font-semibold">{a}</li>)}
            </ul>
          </div>
          <div className="lg:col-span-4 bg-white rounded-2xl border border-[#DFE9F5] p-6 flex items-start gap-3">
            <GraduationCap size={20} className="text-[#078BFF] shrink-0 mt-0.5" />
            <div className="text-sm">
              <div className="font-bold">{PLATFORM.institution}</div>
              <div className="text-slate-500">{PLATFORM.department}</div>
              <div className="text-slate-500">{PLATFORM.city}</div>
            </div>
          </div>
        </section>

        <section aria-labelledby="related" className="bg-white rounded-2xl border border-[#DFE9F5] p-6 sm:p-8 space-y-4">
          <div>
            <h2 id="related" className="text-xl font-bold">Related work</h2>
            <p className="text-sm text-slate-600 mt-1 max-w-3xl">Studies we reviewed and what each contributes. Their accuracies are left out: they use different data and set-ups and cannot be compared with NeuroInsight.</p>
          </div>
          <div className="overflow-x-auto rounded-xl border border-[#DFE9F5]">
            <table className="w-full text-sm">
              <thead className="bg-[#F3F7FD] text-xs uppercase tracking-wider text-slate-500">
                <tr><th className="text-left px-4 py-3">Study</th><th className="text-left px-4 py-3">Model</th><th className="text-left px-4 py-3">Data</th><th className="text-left px-4 py-3">Relevance</th></tr>
              </thead>
              <tbody className="divide-y divide-[#EEF3FA]">
                {RELATED_WORK.map((r) => (
                  <tr key={r.study}><td className="px-4 py-3 font-semibold align-top">{r.study}</td><td className="px-4 py-3 text-slate-700 align-top">{r.model}</td><td className="px-4 py-3 text-slate-500 align-top">{r.data}</td><td className="px-4 py-3 text-slate-700 align-top">{r.relevance}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <p className="text-xs text-slate-500">
          Research use only; not for diagnosis. See <Link to="/model-results" className="text-[#0069C9] underline">Model Results</Link> for measured accuracy and{' '}
          <Link to="/research-methodology" className="text-[#0069C9] underline">Research &amp; Methodology</Link> for how each stage runs.
        </p>
      </div>
    </AppLayout>
  );
}
