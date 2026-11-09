import {Link} from 'react-router-dom';
import {
  BrainCircuit,
  Scan,
  Crosshair,
  Database,
  Cpu,
  Layers,
  ArrowRight
} from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white text-[#10264A] font-['Plus_Jakarta_Sans',sans-serif]">
      {/* 1. HERO SECTION – ABOUT NEUROINSIGHT (DARK MIDNIGHT NAVY) */}
      <section className="relative bg-[#06152F] text-white pt-20 pb-28 px-8 lg:px-12 overflow-hidden border-b border-[#0B2B55]">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#078BFF]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#08D9F2]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column Content (7 Cols) */}
          <div className="lg:col-span-7 space-y-6 z-10">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0B2B55]/70 border border-[#08D9F2]/30 text-xs font-bold text-[#08D9F2] tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-[#08D9F2] animate-pulse" />
              <span>About NeuroInsight</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12]">
              Advancing Brain Health Through{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#08D9F2] via-[#078BFF] to-[#38BDF8]">
                Artificial Intelligence
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal max-w-2xl">
              NeuroInsight is an explainable multimodal AI platform designed to analyze brain MRI, amyloid PET imaging,
              and clinical information to support Alzheimer's disease detection and research.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#features"
                className="inline-flex items-center gap-2.5 bg-[#08D9F2] hover:bg-[#078BFF] text-[#06152F] hover:text-white font-extrabold text-sm px-7 py-3.5 rounded-xl shadow-lg shadow-[#08D9F2]/25 transition-all transform hover:-translate-y-0.5"
              >
                <span>Explore Our Technology</span>
                <ArrowRight size={16} />
              </a>
              <Link
                to="/predict"
                className="inline-flex items-center gap-2 bg-transparent hover:bg-white/5 border border-slate-600 hover:border-[#08D9F2] text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-all"
              >
                <span>Get Started</span>
              </Link>
            </div>

            <div className="pt-8 border-t border-[#0B2B55] grid grid-cols-3 gap-6 max-w-lg">
              <div>
                <div className="text-2xl font-extrabold text-white font-mono">300</div>
                <div className="text-xs text-slate-400 font-medium">Research Cohort</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-[#08D9F2] font-mono">3D CAM</div>
                <div className="text-xs text-slate-400 font-medium">Explainable XAI</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-white font-mono">3 Classes</div>
                <div className="text-xs text-slate-400 font-medium">CN | MCI | AD</div>
              </div>
            </div>
          </div>

          {/* Right Column Visual (5 Cols): 3D Brain Illustration */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-[340px] h-[340px] sm:w-[400px] sm:h-[400px] rounded-full bg-gradient-to-tr from-[#0B2B55] to-[#06152F] border border-[#08D9F2]/30 flex items-center justify-center shadow-[0_0_35px_rgba(8,217,242,0.25)]">
              <svg className="absolute inset-0 w-full h-full -rotate-45" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="46" fill="none" stroke="#078BFF" strokeWidth="1" strokeDasharray="4 6" opacity="0.6" />
                <circle cx="50" cy="50" r="42" fill="none" stroke="#08D9F2" strokeWidth="0.8" opacity="0.4" />
              </svg>

              <div className="w-72 h-72 sm:w-80 sm:h-80 relative flex items-center justify-center">
                <svg viewBox="0 0 160 160" className="w-full h-full drop-shadow-[0_0_25px_rgba(8,217,242,0.5)]">
                  <defs>
                    <radialGradient id="corticalGlow" cx="45%" cy="40%" r="55%">
                      <stop offset="0%" stopColor="#FFAA00" stopOpacity="0.95" />
                      <stop offset="30%" stopColor="#FF3366" stopOpacity="0.85" />
                      <stop offset="65%" stopColor="#8B5CF6" stopOpacity="0.7" />
                      <stop offset="100%" stopColor="#078BFF" stopOpacity="0.2" />
                    </radialGradient>
                  </defs>

                  <path
                    d="M80 25 C45 25 30 45 30 75 C30 95 42 110 55 120 C62 130 70 135 80 135 C90 135 98 130 105 120 C118 110 130 95 130 75 C130 45 115 25 80 25 Z"
                    fill="#0B2B55"
                    opacity="0.85"
                    stroke="#078BFF"
                    strokeWidth="1.8"
                  />
                  <path d="M50 50 C40 60 45 80 55 90 C70 95 85 90 95 75 C100 65 95 50 80 45 C65 42 55 45 50 50 Z" fill="url(#corticalGlow)" opacity="0.75" />
                  <path d="M80 28 Q74 55 80 80 Q86 105 80 132" fill="none" stroke="#08D9F2" strokeWidth="2.5" strokeLinecap="round" />

                  <line x1="50" y1="45" x2="80" y2="45" stroke="#08D9F2" strokeWidth="1.8" opacity="0.9" />
                  <line x1="80" y1="45" x2="110" y2="45" stroke="#08D9F2" strokeWidth="1.8" opacity="0.9" />
                  <line x1="42" y1="65" x2="70" y2="72" stroke="#08D9F2" strokeWidth="1.6" opacity="0.85" />
                  <line x1="118" y1="65" x2="90" y2="72" stroke="#08D9F2" strokeWidth="1.6" opacity="0.85" />
                  <line x1="70" y1="72" x2="80" y2="95" stroke="#8B5CF6" strokeWidth="1.8" opacity="0.9" />
                  <line x1="90" y1="72" x2="80" y2="95" stroke="#8B5CF6" strokeWidth="1.8" opacity="0.9" />

                  <circle cx="80" cy="28" r="4.5" fill="#FFFFFF" />
                  <circle cx="50" cy="45" r="3.5" fill="#08D9F2" />
                  <circle cx="110" cy="45" r="3.5" fill="#08D9F2" />
                  <circle cx="42" cy="65" r="3.2" fill="#078BFF" />
                  <circle cx="118" cy="65" r="3.2" fill="#078BFF" />
                  <circle cx="70" cy="72" r="4" fill="#FFAA00" />
                  <circle cx="90" cy="72" r="4" fill="#FF3366" />
                  <circle cx="80" cy="95" r="4.5" fill="#08D9F2" />
                  <circle cx="55" cy="95" r="3" fill="#8B5CF6" />
                  <circle cx="105" cy="95" r="3" fill="#8B5CF6" />
                  <circle cx="80" cy="130" r="4" fill="#FFFFFF" />
                </svg>
              </div>

              <div className="absolute -top-3 -right-3 bg-[#06152F]/90 border border-[#08D9F2]/50 rounded-xl px-3 py-2 shadow-lg backdrop-blur-md">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Trimodal Softmax</span>
                <span className="text-xs font-extrabold text-[#08D9F2] font-mono">CN | MCI | AD</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR MISSION SECTION */}
      <section className="py-24 px-8 lg:px-12 bg-[#F3F8FF] border-b border-[#CBDDF5]">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#078BFF]" />
              <span>Purpose &amp; Scientific Vision</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B2B55] tracking-tight leading-tight">
              Our Mission
            </h2>
            <p className="text-lg sm:text-xl text-[#10264A] font-medium leading-relaxed">
              "To explore the potential of artificial intelligence in neuroscience by combining advanced medical imaging,
              clinical information, and deep learning techniques to support research into Alzheimer's disease."
            </p>
            <p className="text-sm text-[#64748B] leading-relaxed">
              Alzheimer's pathology develops decades before clinical symptoms emerge. Through algorithmic multimodal synthesis,
              NeuroInsight bridges macroscopic anatomical degradation from structural MRI with microscopic amyloid beta
              radiotracer kinetics from PET, anchored by neuropsychological cognitive measurements.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4">
              <div className="bg-white p-5 rounded-2xl border border-[#CBDDF5] shadow-sm">
                <div className="w-8 h-8 rounded-lg bg-[#E2EEFE] text-[#078BFF] flex items-center justify-center font-bold text-sm mb-3">
                  01
                </div>
                <h3 className="text-sm font-bold text-[#0B2B55]">AI-Driven Research</h3>
                <p className="text-xs text-[#64748B] mt-1">Deep representations extracted directly from paired 3D volumes.</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#CBDDF5] shadow-sm">
                <div className="w-8 h-8 rounded-lg bg-[#E2EEFE] text-[#078BFF] flex items-center justify-center font-bold text-sm mb-3">
                  02
                </div>
                <h3 className="text-sm font-bold text-[#0B2B55]">Multimodal Intelligence</h3>
                <p className="text-xs text-[#64748B] mt-1">Simultaneous integration of MRI, amyloid PET, and cognitive profiles.</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#CBDDF5] shadow-sm">
                <div className="w-8 h-8 rounded-lg bg-[#E2EEFE] text-[#078BFF] flex items-center justify-center font-bold text-sm mb-3">
                  03
                </div>
                <h3 className="text-sm font-bold text-[#0B2B55]">Explainable Predictions</h3>
                <p className="text-xs text-[#64748B] mt-1">3D sensitivity heatmaps and exact grouped Shapley attributions.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md bg-white rounded-3xl p-8 border border-[#CBDDF5] shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <span className="text-xs font-bold text-[#0B2B55] uppercase tracking-wider">Research Framework</span>
                <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  Balanced 1:1:1 Cohort
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-[#E2EEFE] text-[#078BFF] flex items-center justify-center shrink-0">
                    <Scan size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#0B2B55]">T1 Structural Volumetry</h4>
                    <p className="text-[11px] text-[#64748B]">Hippocampal and entorhinal cortex atrophy profiling</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-3.5 rounded-xl bg-[#FAF5FF] border border-purple-100">
                  <div className="w-10 h-10 rounded-xl bg-[#F3E8FF] text-[#8B5CF6] flex items-center justify-center shrink-0">
                    <Crosshair size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#0B2B55]">18F-AV45 Radiotracer Kinetics</h4>
                    <p className="text-[11px] text-[#64748B]">Cortical amyloid beta plaque deposition indexing</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-3.5 rounded-xl bg-[#F0FDF4] border border-emerald-100">
                  <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] text-emerald-600 flex items-center justify-center shrink-0">
                    <Database size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#0B2B55]">Standardized Cognitive Batteries</h4>
                    <p className="text-[11px] text-[#64748B]">MMSE, CDR global, ADAS-Cog &amp; APOE4 genetic status</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PLATFORM TECHNOLOGY SECTION */}
      <section id="features" className="py-24 px-8 lg:px-12 bg-white border-b border-[#CBDDF5]">
        <div className="max-w-[1400px] mx-auto space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-wider">
              <span>Core Capabilities</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B2B55] tracking-tight">
              Powered by Advanced AI Technologies
            </h2>
            <p className="text-sm sm:text-base text-[#64748B]">
              Engineered with specialized deep convolutional networks, spatial alignment pipelines, and interpretable multimodal fusion.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-[#F8FAFC] hover:bg-white rounded-3xl p-8 border border-[#CBDDF5] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#078BFF]/40 group flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-[#E2EEFE] border border-[#BFD9FC] text-[#078BFF] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Cpu size={28} strokeWidth={1.8} />
                </div>
                <h3 className="text-lg font-extrabold text-[#0B2B55]">Deep Learning</h3>
                <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                  Advanced deep learning models for extracting meaningful patterns from brain imaging data.
                </p>
              </div>
              <div className="pt-6 border-t border-slate-100 mt-6 text-[11px] font-semibold text-[#078BFF]">
                14.7M Parameters · 3D CNN Core
              </div>
            </div>

            <div className="bg-[#F8FAFC] hover:bg-white rounded-3xl p-8 border border-[#CBDDF5] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#078BFF]/40 group flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-[#E2EEFE] border border-[#BFD9FC] text-[#078BFF] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Scan size={28} strokeWidth={1.8} />
                </div>
                <h3 className="text-lg font-extrabold text-[#0B2B55]">MRI Analysis</h3>
                <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                  Analysis of T1-weighted MRI images to explore structural brain characteristics.
                </p>
              </div>
              <div className="pt-6 border-t border-slate-100 mt-6 text-[11px] font-semibold text-[#078BFF]">
                T1-Weighted · 1.0mm Isotropic
              </div>
            </div>

            <div className="bg-[#F8FAFC] hover:bg-white rounded-3xl p-8 border border-[#CBDDF5] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#8B5CF6]/40 group flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-[#F3E8FF] border border-[#DDD6FE] text-[#8B5CF6] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Crosshair size={28} strokeWidth={1.8} />
                </div>
                <h3 className="text-lg font-extrabold text-[#0B2B55]">Amyloid PET Analysis</h3>
                <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                  Analysis of 18F-AV45 PET scans to study amyloid deposition patterns.
                </p>
              </div>
              <div className="pt-6 border-t border-slate-100 mt-6 text-[11px] font-semibold text-[#8B5CF6]">
                18F-AV45 Tracer · SUVR Normalized
              </div>
            </div>

            <div className="bg-[#F8FAFC] hover:bg-white rounded-3xl p-8 border border-[#CBDDF5] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#078BFF]/40 group flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-[#E2EEFE] border border-[#BFD9FC] text-[#078BFF] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Database size={28} strokeWidth={1.8} />
                </div>
                <h3 className="text-lg font-extrabold text-[#0B2B55]">Clinical Data Integration</h3>
                <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                  Integration of clinical variables such as age, MMSE, ADAS-Cog, CDR, education, sex, and APOE4 status.
                </p>
              </div>
              <div className="pt-6 border-t border-slate-100 mt-6 text-[11px] font-semibold text-[#078BFF]">
                Grouped Shapley · Cognitive Batteries
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MULTIMODAL AI ARCHITECTURE SECTION */}
      <section id="architecture" className="py-24 px-8 lg:px-12 bg-[#F3F8FF] border-b border-[#CBDDF5]">
        <div className="max-w-[1400px] mx-auto space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-wider">
              <span>End-to-End Pipeline</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B2B55] tracking-tight">
              One Platform. Multiple Sources of Intelligence.
            </h2>
            <p className="text-sm sm:text-base text-[#64748B]">
              A unified multimodal late-fusion architecture orchestrating structural imaging, amyloid tracer binding, and neuropsychological assessments.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 lg:p-12 border border-[#CBDDF5] shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Inputs */}
              <div className="lg:col-span-4 space-y-4">
                <span className="text-xs font-extrabold text-[#64748B] uppercase tracking-wider block mb-2">Input Modalities</span>
                <div className="p-4 rounded-2xl bg-[#F0F7FF] border border-[#CBDDF5] flex items-center gap-3.5 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-[#078BFF] text-white flex items-center justify-center shrink-0 font-bold">
                    <Scan size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-[#0B2B55]">1. MRI (T1)</h4>
                    <p className="text-xs text-[#64748B]">3D Structural Volumetric Tensor (128³)</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF5FF] border border-purple-200 flex items-center gap-3.5 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-[#8B5CF6] text-white flex items-center justify-center shrink-0 font-bold">
                    <Crosshair size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-[#0B2B55]">2. PET (18F-AV45)</h4>
                    <p className="text-xs text-[#64748B]">Amyloid Tracer SUVR Tensor (128³)</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#F0FDF4] border border-emerald-200 flex items-center gap-3.5 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 font-bold">
                    <Database size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-[#0B2B55]">3. Clinical Data</h4>
                    <p className="text-xs text-[#64748B]">Demographics, MMSE, ADAS-Cog, CDR, APOE4</p>
                  </div>
                </div>
              </div>

              {/* Fusion Nodes */}
              <div className="lg:col-span-4 flex flex-col items-center justify-center gap-6">
                <div className="w-full bg-gradient-to-r from-[#0B2B55] to-[#06152F] rounded-2xl p-6 text-white text-center shadow-lg border border-[#08D9F2]/40">
                  <div className="w-12 h-12 rounded-xl bg-[#08D9F2]/20 border border-[#08D9F2] text-[#08D9F2] flex items-center justify-center mx-auto mb-3 shadow-md">
                    <Layers size={24} />
                  </div>
                  <h4 className="text-base font-extrabold text-white">Multimodal AI Fusion</h4>
                  <p className="text-xs text-slate-300 mt-1">Cross-attention alignment &amp; calibrated probability blending</p>
                </div>

                <div className="text-[#078BFF] flex items-center justify-center">
                  <ArrowRight size={24} className="rotate-90 lg:rotate-0" />
                </div>

                <div className="w-full bg-[#E2EEFE] rounded-2xl p-6 border-2 border-[#078BFF] text-center shadow-md">
                  <div className="w-12 h-12 rounded-xl bg-[#078BFF] text-white flex items-center justify-center mx-auto mb-3 shadow-md shadow-[#078BFF]/30">
                    <Cpu size={24} />
                  </div>
                  <h4 className="text-base font-extrabold text-[#0B2B55]">Deep Learning Prediction Engine</h4>
                  <p className="text-xs text-[#64748B] mt-1">Trimodal Softmax Probability Distribution Generator</p>
                </div>
              </div>

              {/* Outputs */}
              <div className="lg:col-span-4 space-y-4">
                <span className="text-xs font-extrabold text-[#64748B] uppercase tracking-wider block mb-2">Classified Output Target</span>
                <div className="p-4 rounded-2xl bg-white border-2 border-emerald-500/40 flex items-center gap-3.5 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm shrink-0">
                    CN
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-[#0B2B55]">Cognitively Normal (CN)</h4>
                    <p className="text-xs text-slate-500">Intact cognitive scores and baseline amyloid load</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white border-2 border-amber-500/40 flex items-center gap-3.5 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-sm shrink-0">
                    MCI
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-[#0B2B55]">Mild Cognitive Impairment (MCI)</h4>
                    <p className="text-xs text-slate-500">Measurable memory loss with intact activities</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white border-2 border-rose-500/40 flex items-center gap-3.5 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold text-sm shrink-0">
                    AD
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-[#0B2B55]">Alzheimer's Disease (AD)</h4>
                    <p className="text-xs text-slate-500">Cortical volume loss and pervasive amyloid accumulation</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. EXPLAINABLE AI SECTION */}
      <section id="explainability" className="py-24 px-8 lg:px-12 bg-white border-b border-[#CBDDF5]">
        <div className="max-w-[1400px] mx-auto space-y-16">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-wider">
              <span>Interpretability &amp; Transparency</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B2B55] tracking-tight">
              Beyond Predictions. Understand the Insights.
            </h2>
            <p className="text-base text-[#64748B] leading-relaxed">
              "NeuroInsight aims to make AI-based brain analysis more transparent by presenting interpretable visualizations and feature-level contributions."
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Grad-CAM Heatmap */}
            <div className="bg-[#F8FAFC] rounded-3xl p-8 border border-[#CBDDF5] shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-extrabold text-[#078BFF] uppercase tracking-wider">Visual Interpretability</span>
                  <span className="text-[11px] font-mono bg-white px-2.5 py-1 rounded-md border border-slate-200 text-slate-600">3D Gradient-Weighted CAM</span>
                </div>
                <h3 className="text-xl font-extrabold text-[#0B2B55] mb-2">Grad-CAM Heatmap Localization</h3>
                <p className="text-xs sm:text-sm text-[#64748B] mb-6 leading-relaxed">
                  Targeted sensitivity activations projected across axial, coronal, and sagittal planes to inspect model focus regions during classification.
                </p>

                <div className="relative bg-black rounded-2xl p-4 overflow-hidden flex items-center justify-center border border-slate-800 aspect-video shadow-inner">
                  <svg viewBox="0 0 100 100" className="w-56 h-56">
                    <ellipse cx="50" cy="50" rx="38" ry="42" fill="#1F2937" stroke="#4B5563" strokeWidth="1.5" />
                    <path d="M50 20 C32 20 25 35 25 50 C25 65 34 76 50 76 C66 76 75 65 75 50 C75 35 68 20 50 20 Z" fill="#4B5563" opacity="0.8" />
                    <path d="M48 38 C48 34 45 32 43 35 C41 38 41 46 45 49 C47 50 48 46 48 38 Z" fill="#030712" />
                    <path d="M52 38 C52 34 55 32 57 35 C59 38 59 46 55 49 C53 50 52 46 52 38 Z" fill="#030712" />
                    <ellipse cx="36" cy="46" rx="14" ry="12" fill="#EF4444" opacity="0.65" />
                    <ellipse cx="36" cy="46" rx="8" ry="7" fill="#F59E0B" opacity="0.85" />
                    <ellipse cx="64" cy="46" rx="14" ry="12" fill="#EF4444" opacity="0.65" />
                    <ellipse cx="64" cy="46" rx="8" ry="7" fill="#F59E0B" opacity="0.85" />
                  </svg>
                  <div className="absolute bottom-3 right-3 bg-black/80 border border-slate-700 px-3 py-1.5 rounded-lg flex items-center gap-2 text-[10px] text-white font-mono">
                    <span>Low</span>
                    <div className="w-16 h-2 rounded bg-gradient-to-r from-blue-500 via-yellow-400 to-red-500" />
                    <span>High Attention</span>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs text-[#64748B]">
                <span className="font-semibold text-[#10264A]">Region Sensitivity:</span>
                <span>Medial Temporal Lobe &amp; Precuneus</span>
              </div>
            </div>

            {/* Shapley Values */}
            <div className="bg-[#F8FAFC] rounded-3xl p-8 border border-[#CBDDF5] shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-extrabold text-[#078BFF] uppercase tracking-wider">Feature Importance</span>
                  <span className="text-[11px] font-mono bg-white px-2.5 py-1 rounded-md border border-slate-200 text-slate-600">Exact Grouped Shapley</span>
                </div>
                <h3 className="text-xl font-extrabold text-[#0B2B55] mb-2">Cognitive &amp; Clinical Attributions</h3>
                <p className="text-xs sm:text-sm text-[#64748B] mb-6 leading-relaxed">
                  Quantifiable mathematical contribution of each clinical score and genetic biomarker toward the final predicted class.
                </p>

                <div className="space-y-3.5 bg-white p-5 rounded-2xl border border-slate-200">
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span className="text-[#10264A]">CDR Global Rating</span>
                      <span className="text-[#078BFF] font-mono">+0.342 Shapley</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-[#078BFF] h-full rounded-full" style={{width: '82%'}} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span className="text-[#10264A]">MMSE Assessment</span>
                      <span className="text-[#08D9F2] font-mono">+0.228 Shapley</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-[#08D9F2] h-full rounded-full" style={{width: '64%'}} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span className="text-[#10264A]">ADAS-Cog 13 Score</span>
                      <span className="text-[#078BFF] font-mono">+0.174 Shapley</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-[#078BFF] h-full rounded-full" style={{width: '48%'}} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span className="text-[#10264A]">APOE ε4 Genetic Carrier</span>
                      <span className="text-purple-600 font-mono">+0.119 Shapley</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-purple-500 h-full rounded-full" style={{width: '32%'}} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs text-[#64748B]">
                <span className="font-semibold text-[#10264A]">Shapley Attribution:</span>
                <span>Mathematical Marginal Contribution</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
            <div className="p-6 rounded-2xl bg-[#F3F8FF] border border-[#CBDDF5] text-center space-y-1.5">
              <h4 className="text-base font-extrabold text-[#0B2B55]">Visual Interpretability</h4>
              <p className="text-xs text-[#64748B]">Voxel-level saliency reveals which structural regions drove the classification.</p>
            </div>
            <div className="p-6 rounded-2xl bg-[#F3F8FF] border border-[#CBDDF5] text-center space-y-1.5">
              <h4 className="text-base font-extrabold text-[#0B2B55]">Feature Importance</h4>
              <p className="text-xs text-[#64748B]">Exact game-theoretic weights decompose complex multimodal interactions.</p>
            </div>
            <div className="p-6 rounded-2xl bg-[#F3F8FF] border border-[#CBDDF5] text-center space-y-1.5">
              <h4 className="text-base font-extrabold text-[#0B2B55]">Transparent Analysis</h4>
              <p className="text-xs text-[#64748B]">No black-box decisions; every prediction includes audit-ready provenance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. DISEASE CLASSIFICATION SECTION */}
      <section className="py-24 px-8 lg:px-12 bg-[#F3F8FF] border-b border-[#CBDDF5]">
        <div className="max-w-[1400px] mx-auto space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-wider">
              <span>Target Categories</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B2B55] tracking-tight">
              Understanding the Three Prediction Classes
            </h2>
            <p className="text-sm sm:text-base text-[#64748B]">
              The multimodal model outputs calibrated probabilistic targets across three clinically recognized diagnostic stages.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-8 border border-[#CBDDF5] shadow-sm flex flex-col items-center text-center space-y-5 hover:border-[#078BFF] transition-all duration-300">
              <div className="w-24 h-24 rounded-2xl bg-[#E2EEFE] border border-[#BFD9FC] flex items-center justify-center text-[#078BFF] shadow-md shadow-[#078BFF]/15">
                <BrainCircuit size={48} strokeWidth={1.8} />
              </div>
              <div>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">Stage 0</span>
                <h3 className="text-xl font-extrabold text-[#0B2B55] mt-2">CN – Cognitively Normal</h3>
                <p className="text-xs sm:text-sm text-[#64748B] mt-2 leading-relaxed">
                  Represents the cognitively normal classification. Intact memory, preserved hippocampal volume, and physiological tracer clearance.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-[#CBDDF5] shadow-sm flex flex-col items-center text-center space-y-5 hover:border-[#08D9F2] transition-all duration-300">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#E2EEFE] to-[#F3E8FF] border border-[#BFD9FC] flex items-center justify-center text-[#08D9F2] shadow-md shadow-[#08D9F2]/15">
                <BrainCircuit size={48} strokeWidth={1.8} />
              </div>
              <div>
                <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">Stage 1</span>
                <h3 className="text-xl font-extrabold text-[#0B2B55] mt-2">MCI – Mild Cognitive Impairment</h3>
                <p className="text-xs sm:text-sm text-[#64748B] mt-2 leading-relaxed">
                  Represents the mild cognitive impairment classification. Detectable memory changes with initial neocortical amyloid accumulation.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-[#CBDDF5] shadow-sm flex flex-col items-center text-center space-y-5 hover:border-purple-500 transition-all duration-300">
              <div className="w-24 h-24 rounded-2xl bg-[#F3E8FF] border border-[#DDD6FE] flex items-center justify-center text-[#8B5CF6] shadow-md shadow-[#8B5CF6]/15">
                <BrainCircuit size={48} strokeWidth={1.8} />
              </div>
              <div>
                <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">Stage 2</span>
                <h3 className="text-xl font-extrabold text-[#0B2B55] mt-2">AD – Alzheimer's Disease</h3>
                <p className="text-xs sm:text-sm text-[#64748B] mt-2 leading-relaxed">
                  Represents the Alzheimer's disease classification. Severe cortical atrophy, extensive temporoparietal amyloid binding, and cognitive decline.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. PLATFORM WORKFLOW SECTION */}
      <section className="py-24 px-8 lg:px-12 bg-white border-b border-[#CBDDF5]">
        <div className="max-w-[1400px] mx-auto space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-wider">
              <span>Simple &amp; Repeatable</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B2B55] tracking-tight">
              How NeuroInsight Works
            </h2>
            <p className="text-sm sm:text-base text-[#64748B]">
              A clean five-step workflow taking raw or preprocessed patient studies from upload to explainable inference.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <div className="bg-[#F8FAFC] rounded-2xl p-6 border border-[#CBDDF5] shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-xl bg-[#078BFF] text-white flex items-center justify-center font-extrabold text-sm shadow-md shadow-[#078BFF]/20">
                1
              </div>
              <h3 className="text-base font-extrabold text-[#0B2B55]">Upload Images</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Drag &amp; drop paired 3D T1 MRI and static 18F-AV45 PET volumes.
              </p>
            </div>

            <div className="bg-[#F8FAFC] rounded-2xl p-6 border border-[#CBDDF5] shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-xl bg-[#08D9F2] text-[#06152F] flex items-center justify-center font-extrabold text-sm shadow-md shadow-[#08D9F2]/20">
                2
              </div>
              <h3 className="text-base font-extrabold text-[#0B2B55]">Enter Clinical Data</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Optionally provide cognitive scores (MMSE, CDR, ADAS-Cog) and demographics.
              </p>
            </div>

            <div className="bg-[#F8FAFC] rounded-2xl p-6 border border-[#CBDDF5] shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-xl bg-[#078BFF] text-white flex items-center justify-center font-extrabold text-sm shadow-md shadow-[#078BFF]/20">
                3
              </div>
              <h3 className="text-base font-extrabold text-[#0B2B55]">Multimodal Fusion</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Spatial normalization, reference cerebellar uptake scaling, and tensor preparation.
              </p>
            </div>

            <div className="bg-[#F8FAFC] rounded-2xl p-6 border border-[#CBDDF5] shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-xl bg-[#8B5CF6] text-white flex items-center justify-center font-extrabold text-sm shadow-md shadow-[#8B5CF6]/20">
                4
              </div>
              <h3 className="text-base font-extrabold text-[#0B2B55]">Disease Prediction</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                14.7M-parameter frozen ensemble evaluates probabilities across CN, MCI, and AD.
              </p>
            </div>

            <div className="bg-[#F8FAFC] rounded-2xl p-6 border border-[#CBDDF5] shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-extrabold text-sm shadow-md shadow-emerald-500/20">
                5
              </div>
              <h3 className="text-base font-extrabold text-[#0B2B55]">Explainable Results</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Inspect 3D Grad-CAM multi-plane overlays and exact grouped clinical Shapley charts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CALL-TO-ACTION SECTION */}
      <section className="py-24 px-8 lg:px-12 bg-[#06152F] text-white relative overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#08D9F2]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-[#078BFF]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[1200px] mx-auto text-center space-y-8 relative z-10">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-[#0B2B55] to-[#06152F] border border-[#08D9F2]/50 flex items-center justify-center text-[#08D9F2] mx-auto shadow-xl shadow-[#08D9F2]/20">
            <BrainCircuit size={40} strokeWidth={1.8} />
          </div>

          <div className="space-y-3 max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Explore the Future of AI-Powered Brain Analysis
            </h2>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Discover how multimodal artificial intelligence can support neuroscience research and Alzheimer's disease analysis.
            </p>
          </div>

          <div>
            <Link
              to="/predict"
              className="inline-flex items-center gap-3 bg-[#08D9F2] hover:bg-[#078BFF] text-[#06152F] hover:text-white font-extrabold text-base px-9 py-4 rounded-xl shadow-xl shadow-[#08D9F2]/25 transition-all transform hover:-translate-y-1"
            >
              <span>Get Started</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
