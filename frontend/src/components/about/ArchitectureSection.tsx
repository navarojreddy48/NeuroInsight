import {Layers, Activity, FileText, ArrowRight, GitMerge, Cpu, CheckCircle2} from 'lucide-react';

export default function ArchitectureSection() {
  const inputCards = [
    {
      title: 'MRI (T1)',
      subtitle: 'Structural Brain Imaging',
      desc: 'High-resolution voxel-based morphometry capturing hippocampal volume and ventricular enlargement.',
      icon: Layers,
      color: '#078BFF',
      bgGlow: 'bg-[#078BFF]/10',
      border: 'border-[#078BFF]/40',
      badge: '3D Anatomical Volume'
    },
    {
      title: 'PET (18F-AV45)',
      subtitle: 'Amyloid Imaging',
      desc: 'Radiotracer distribution mapping cortical beta-amyloid plaque burden across precuneus and temporal regions.',
      icon: Activity,
      color: '#8B5CF6',
      bgGlow: 'bg-[#8B5CF6]/10',
      border: 'border-[#8B5CF6]/40',
      badge: 'Molecular Tracer SUVR'
    },
    {
      title: 'Clinical Data',
      subtitle: 'Demographic, Cognitive, Genetic',
      desc: 'Multivariate profile synthesizing patient age, MMSE, ADAS-Cog, CDR-SB, and APOE-ε4 carrier status.',
      icon: FileText,
      color: '#08D9F2',
      bgGlow: 'bg-[#08D9F2]/10',
      border: 'border-[#08D9F2]/40',
      badge: 'Cognitive Battery & Risk'
    }
  ];

  const outputCards = [
    {
      code: 'CN',
      title: 'Cognitively Normal',
      desc: 'Preserved cognition with intact cortical volume and baseline tracer retention.',
      color: '#078BFF',
      border: 'border-[#078BFF]/50',
      bg: 'bg-[#078BFF]/10'
    },
    {
      code: 'MCI',
      title: 'Mild Cognitive Impairment',
      desc: 'Intermediate cognitive decline with subtle entorhinal thinning and localized tracer uptake.',
      color: '#08D9F2',
      border: 'border-[#08D9F2]/50',
      bg: 'bg-[#08D9F2]/10'
    },
    {
      code: 'AD',
      title: "Alzheimer's Disease",
      desc: 'Severe cortical neurodegeneration, widespread amyloid burden, and clinical impairment.',
      color: '#8B5CF6',
      border: 'border-[#8B5CF6]/50',
      bg: 'bg-[#8B5CF6]/10'
    }
  ];

  return (
    <section id="architecture" className="py-24 px-6 lg:px-12 bg-[#06152F] text-white relative overflow-hidden border-y border-[#0B2B55]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 w-[600px] h-[400px] bg-[#078BFF]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[350px] bg-[#08D9F2]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto space-y-16 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B2B55]/80 border border-[#08D9F2]/30 text-xs font-semibold text-[#08D9F2] uppercase tracking-wider">
            System Workflow &amp; Mechanics
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            How Our Multimodal AI System Works
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            A late-fusion deep learning architecture that isolates modality representations before synthesizing cross-domain features into transparent categorical outputs.
          </p>
        </div>

        {/* SCIENTIFIC ARCHITECTURE DIAGRAM CONTAINER */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[#030914]/80 border border-[#0B2B55] shadow-2xl backdrop-blur-sm space-y-12">
          
          {/* 1. INPUT LAYER */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#08D9F2] px-3 py-1 rounded-md bg-[#0B2B55]">
                Layer 1: Input Modalities
              </span>
              <span className="text-xs text-slate-400">Synchronized tri-modal feature vectors</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {inputCards.map((input) => {
                const Icon = input.icon;
                return (
                  <div
                    key={input.title}
                    className={`p-6 rounded-2xl bg-[#06152F] border ${input.border} relative hover:border-[#08D9F2] transition-colors group`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 rounded-xl ${input.bgGlow} flex items-center justify-center text-[${input.color}]`}>
                        <Icon size={24} strokeWidth={2.2} style={{color: input.color}} />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2 py-0.5 rounded bg-[#0B2B55]">
                        {input.badge}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-0.5">{input.title}</h3>
                    <div className="text-xs font-semibold text-[#08D9F2] mb-3">{input.subtitle}</div>
                    <p className="text-xs text-slate-300 leading-relaxed">{input.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CONNECTING FLOW ARROWS */}
          <div className="flex items-center justify-center gap-4 py-2 text-[#08D9F2]">
            <div className="h-0.5 flex-1 bg-gradient-to-r from-transparent via-[#078BFF]/40 to-[#08D9F2]" />
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0B2B55] border border-[#08D9F2]/30 text-xs font-bold">
              <span>Representation Extraction &amp; Alignment</span>
              <ArrowRight size={14} />
            </div>
            <div className="h-0.5 flex-1 bg-gradient-to-l from-transparent via-[#078BFF]/40 to-[#08D9F2]" />
          </div>

          {/* 2. PROCESSING LAYER */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#078BFF] px-3 py-1 rounded-md bg-[#0B2B55]">
                Layer 2: Multimodal Processing
              </span>
              <span className="text-xs text-slate-400">Feature integration &amp; neural inference</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Feature Integration Card */}
              <div className="p-7 rounded-2xl bg-[#06152F] border border-[#078BFF]/40 relative flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#078BFF]/15 border border-[#078BFF]/40 flex items-center justify-center text-[#078BFF] shrink-0">
                  <GitMerge size={28} strokeWidth={2.2} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white">
                    Multimodal Feature Integration
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Combines latent representations from the volumetric MRI subnetwork, PET radiotracer distribution mappings, and normalized clinical risk indices into an ensemble calibration layer.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-2 text-[10px] text-slate-400 font-medium">
                    <span className="px-2 py-0.5 rounded bg-[#0B2B55]">Joint Embedding</span>
                    <span className="px-2 py-0.5 rounded bg-[#0B2B55]">Weighted Modality Fusion</span>
                    <span className="px-2 py-0.5 rounded bg-[#0B2B55]">Missing Value Resilient</span>
                  </div>
                </div>
              </div>

              {/* Deep Learning Engine Card */}
              <div className="p-7 rounded-2xl bg-[#06152F] border border-[#08D9F2]/40 relative flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#08D9F2]/15 border border-[#08D9F2]/40 flex items-center justify-center text-[#08D9F2] shrink-0">
                  <Cpu size={28} strokeWidth={2.2} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white">
                    Deep Learning Prediction Engine
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Evaluates multi-domain embeddings through fully connected classification heads with softmax normalization, computing confidence distribution vectors across diagnostic stages.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-2 text-[10px] text-slate-400 font-medium">
                    <span className="px-2 py-0.5 rounded bg-[#0B2B55]">Softmax Probability</span>
                    <span className="px-2 py-0.5 rounded bg-[#0B2B55]">Tri-class Classification</span>
                    <span className="px-2 py-0.5 rounded bg-[#0B2B55]">Grad-CAM/SHAP Hooks</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CONNECTING FLOW ARROWS */}
          <div className="flex items-center justify-center gap-4 py-2 text-[#08D9F2]">
            <div className="h-0.5 flex-1 bg-gradient-to-r from-transparent via-[#078BFF]/40 to-[#08D9F2]" />
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0B2B55] border border-[#08D9F2]/30 text-xs font-bold">
              <span>Categorical Output Generation</span>
              <ArrowRight size={14} />
            </div>
            <div className="h-0.5 flex-1 bg-gradient-to-l from-transparent via-[#078BFF]/40 to-[#08D9F2]" />
          </div>

          {/* 3. OUTPUT LAYER */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#8B5CF6] px-3 py-1 rounded-md bg-[#0B2B55]">
                Layer 3: Diagnostic Categories
              </span>
              <span className="text-xs text-slate-400">Class predictions mapped across the Alzheimer's spectrum</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {outputCards.map((out) => (
                <div
                  key={out.code}
                  className={`p-6 rounded-2xl bg-[#06152F] border ${out.border} relative`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="text-2xl font-black px-3 py-1 rounded-xl"
                      style={{color: out.color, backgroundColor: `${out.color}15`}}
                    >
                      {out.code}
                    </span>
                    <CheckCircle2 size={20} style={{color: out.color}} />
                  </div>
                  <h4 className="text-base font-bold text-white mb-1">{out.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{out.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

