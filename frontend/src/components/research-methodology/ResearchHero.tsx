import {BookOpen, Sparkles, Layers, Cpu, ShieldCheck} from 'lucide-react';

export default function ResearchHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#06152F] via-[#071A36] to-[#0B2B55] rounded-3xl border border-[#0B2B55] p-8 md:p-12 text-white shadow-xl">
      {/* Decorative background grid and gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(8,217,242,0.12),transparent_55%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(7,139,255,0.10),transparent_50%)] pointer-events-none" />

      <div className="relative z-10 max-w-4xl space-y-5">
        {/* Top Badges */}
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#078BFF]/20 text-[#08D9F2] border border-[#08D9F2]/30 backdrop-blur-xs">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Scientific Documentation &amp; Methodology</span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-slate-300 border border-white/10">
            <Cpu className="w-3.5 h-3.5 text-[#078BFF]" />
            <span>14.8M Audited Parameters</span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Frozen Model Checkpoint</span>
          </span>
        </div>

        {/* Title & Research Thesis */}
        <div className="space-y-3">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Research &amp; Methodology: <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#08D9F2] via-[#078BFF] to-blue-400">
              Explainable Multimodal AI for Alzheimer’s Disease
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal max-w-3xl">
            A comprehensive architectural breakdown of the trilateral classification pipeline uniting 3D structural T1-weighted MRI, 18F-AV45 amyloid PET molecular imaging, and standardized clinical assessments with rigorous dual-layer explainability (3D Grad-CAM and Grouped Shapley).
          </p>
        </div>

        {/* Pillar Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-4 border-t border-slate-700/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#078BFF]/20 border border-[#078BFF]/30 flex items-center justify-center text-[#08D9F2] shrink-0">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-white">Three Modalities</div>
              <div className="text-[11px] text-slate-400">Structural, molecular &amp; cognitive</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#08D9F2]/20 border border-[#08D9F2]/30 flex items-center justify-center text-[#08D9F2] shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-white">Probability Late Fusion</div>
              <div className="text-[11px] text-slate-400">Equal distribution ensemble</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#8B5CF6]/20 border border-[#8B5CF6]/30 flex items-center justify-center text-purple-300 shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-white">Dual-Layer XAI</div>
              <div className="text-[11px] text-slate-400">Grad-CAM + exact Shapley</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
