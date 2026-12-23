import {Link} from 'react-router-dom';
import {ClipboardCheck, Move, Grid3x3, SlidersHorizontal, Brain, Layers, GitMerge, Cpu, Sparkles, Scan, Crosshair, ArrowRight} from 'lucide-react';
import type {LucideIcon} from 'lucide-react';

// How a result is made, stage by stage: preprocessing, feature extraction and fusion, classification, explainability.
type Item = {title: string; text: string; icon: LucideIcon};
const STAGES: {title: string; lead: string; cols: string; items: Item[]}[] = [
  {
    title: 'Preprocessing', lead: 'Makes every scan safe and comparable before any feature is taken.', cols: 'sm:grid-cols-2 2xl:grid-cols-4',
    items: [
      {title: 'Quality assessment', text: 'Format, completeness and scan geometry are checked. Alignment pictures are kept for review.', icon: ClipboardCheck},
      {title: 'Spatial standardisation', text: 'SynthStrip extracts the brain; the PET is aligned to the person’s own MRI.', icon: Move},
      {title: 'Dimensional consistency', text: 'MRI, PET and brain structures are checked to share one grid.', icon: Grid3x3},
      {title: 'Intensity normalisation', text: 'PET is smoothed to 8 mm and normalised to cerebellar-cortex uptake.', icon: SlidersHorizontal},
    ],
  },
  {
    title: 'Feature extraction & fusion', lead: 'Turns the scans into structural and amyloid features and joins them with the clinical data.', cols: 'sm:grid-cols-2 2xl:grid-cols-4',
    items: [
      {title: 'Deep-learning extraction', text: 'SynthSeg, a deep-learning segmentation network, delineates the brain structures.', icon: Brain},
      {title: '3D scan networks', text: 'Three small 3D networks per scan type read the whole MRI and PET and give a score for each group.', icon: Cpu},
      {title: 'Structural & amyloid features', text: 'MRI: relative size of each structure. PET: uptake in the same structures. 18 features per scan.', icon: Layers},
      {title: 'Multimodal fusion', text: 'Features are normalised for age and sex against cognitively normal people, then joined with the scan networks’ scores and the clinical data.', icon: GitMerge},
    ],
  },
  {
    title: 'Classification', lead: 'Gives a probability for each group.', cols: 'sm:grid-cols-2',
    items: [
      {title: 'CN vs AD', text: 'Fused MRI and PET features with age, sex, education and APOE4. No cognitive tests are used.', icon: Cpu},
      {title: 'CN vs MCI vs AD', text: 'A gated fusion network learns how much weight to give MRI, PET and clinical data for each person. Five such networks are averaged.', icon: Cpu},
    ],
  },
  {
    title: 'Explainability', lead: 'Shows what moved each result. It describes what the model used, not what caused a person’s condition.', cols: 'sm:grid-cols-2 2xl:grid-cols-4',
    items: [
      {title: 'SHAP values', text: 'How much each input pushed the result towards or away from a group. They add up exactly to the model’s score.', icon: Sparkles},
      {title: '3D Grad-CAM', text: 'Coarse maps of what supported the MRI and PET networks’ own answers.', icon: Crosshair},
      {title: 'MRI map', text: 'Each structure’s contribution to CN vs AD, coloured on the person’s own MRI.', icon: Scan},
      {title: 'PET summary', text: 'Shown against healthy people of the same age and sex. Neighbouring structures are so alike that PET is given as one total.', icon: Crosshair},
    ],
  },
];

export default function RegionalExplanation() {
  return (
    <section aria-labelledby="regional-method" className="bg-white rounded-2xl border border-[#DFE9F5] p-6 sm:p-8 space-y-8 text-[#142B4E]">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="max-w-3xl">
          <h2 id="regional-method" className="text-xl font-bold tracking-tight">How the main results are made</h2>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            Developed with 541 ADNI participants (379 training, 82 validation, 80 held out), then fixed and tested on held-out participants. The deep-learning network was trained on the first 461; its test used the 80 held out and 123 others.
          </p>
        </div>
        <Link to="/model-results" className="inline-flex items-center gap-1.5 self-start lg:self-auto text-xs font-bold text-[#078BFF] bg-[#F3F7FD] px-3 py-2 rounded-lg border border-[#DFE9F5] hover:border-[#078BFF] whitespace-nowrap">
          See the results <ArrowRight size={14} />
        </Link>
      </div>

      <ol className="space-y-6">
        {STAGES.map((stage, i) => (
          <li key={stage.title} className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-4 lg:gap-6">
            <div className="flex lg:flex-col items-start gap-3 lg:pt-1">
              <span className="w-9 h-9 shrink-0 rounded-full bg-[#078BFF] text-white font-mono font-bold text-sm flex items-center justify-center">{i + 1}</span>
              <div>
                <h3 className="text-base font-bold">{stage.title}</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">{stage.lead}</p>
              </div>
            </div>
            <ul className={`grid grid-cols-1 ${stage.cols} gap-3`}>
              {stage.items.map((it) => {
                const Icon = it.icon;
                return (
                  <li key={it.title} className="rounded-xl border border-[#DFE9F5] bg-[#F8FAFC] p-4 h-full">
                    <div className="flex items-center gap-2">
                      <span className="w-7 h-7 rounded-lg bg-[#078BFF]/10 text-[#078BFF] flex items-center justify-center shrink-0"><Icon size={15} /></span>
                      <span className="text-sm font-bold">{it.title}</span>
                    </div>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">{it.text}</p>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
