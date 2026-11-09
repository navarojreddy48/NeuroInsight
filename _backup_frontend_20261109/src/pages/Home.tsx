import {useState} from 'react';
import {Link} from 'react-router-dom';
import {
  ArrowRight,
  Play,
  Cpu,
  Network,
  BarChart3,
  Users,
  Scan,
  Layers3,
  Boxes,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  Sparkles,
  Zap,
  FileText
} from 'lucide-react';
import BrainVisual from '../components/BrainVisual';

export default function Home() {
  const [activePlane, setActivePlane] = useState<'axial' | 'coronal' | 'sagittal'>('axial');

  return (
    <div className="bg-[#06152F] text-white selection:bg-[#08D9F2] selection:text-[#06152F]">
      
      {/* 1. HERO SECTION (DARK MIDNIGHT NAVY #06152F) */}
      <section id="home" className="relative px-8 lg:px-16 pt-12 pb-32 overflow-hidden border-b border-[#0B2B55]">
        {/* Subtle Ambient Backdrops */}
        <div className="absolute top-0 right-1/4 w-[650px] h-[650px] rounded-full bg-gradient-to-br from-[#078BFF]/15 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-[500px] h-[500px] rounded-full bg-[#08D9F2]/10 blur-3xl pointer-events-none" />

        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Column Content */}
          <div className="lg:col-span-6 space-y-7">
            {/* Outlined Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#08D9F2]/40 bg-[#0B2B55]/50 backdrop-blur-sm text-xs font-semibold tracking-wide text-[#08D9F2] uppercase shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#08D9F2] animate-pulse" />
              <span>AI-Powered Neuroscience Platform</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-white tracking-tight leading-[1.12]">
                Neuro<span className="text-[#08D9F2]">Insight</span>
              </h1>
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-slate-100 tracking-tight leading-[1.18]">
                AI-Powered Brain Analysis &amp;{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#08D9F2] to-[#078BFF]">
                  Disease Prediction
                </span>
              </h2>
            </div>

            {/* Description */}
            <p className="text-lg text-slate-300 leading-relaxed max-w-xl font-normal">
              A deep learning-driven platform for analyzing brain MRI and PET scans to assist in the early detection and prediction of{' '}
              <strong className="text-white font-medium">Alzheimer's Disease (AD)</strong>,{' '}
              <strong className="text-white font-medium">Mild Cognitive Impairment (MCI)</strong>, and{' '}
              <strong className="text-white font-medium">Cognitively Normal (CN)</strong>.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/predict"
                className="inline-flex items-center gap-2.5 bg-[#08D9F2] hover:bg-[#078BFF] text-[#06152F] hover:text-white font-bold text-base px-8 py-3.5 rounded-xl shadow-xl shadow-[#08D9F2]/25 hover:shadow-[#078BFF]/40 transition-all duration-200 transform hover:-translate-y-0.5"
              >
                <span>Get Started</span>
                <ArrowRight size={18} strokeWidth={2.5} />
              </Link>

              <a
                href="#about"
                className="inline-flex items-center gap-2.5 bg-transparent hover:bg-[#0B2B55]/60 text-white font-semibold text-base px-7 py-3.5 rounded-xl border border-[#078BFF]/60 hover:border-[#08D9F2] backdrop-blur-sm transition-all duration-200"
              >
                <div className="w-6 h-6 rounded-full bg-[#078BFF]/20 flex items-center justify-center text-[#08D9F2]">
                  <Play size={13} fill="currentColor" className="ml-0.5" />
                </div>
                <span>Explore Platform</span>
              </a>
            </div>

            {/* Micro Feature Indicators */}
            <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-slate-400 font-medium">
              <div className="flex items-center gap-2">
                <span className="text-[#08D9F2]">✓</span>
                <span>Full 3D Volumetric Tensors</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#08D9F2]">✓</span>
                <span>Explainable 3D Grad-CAM</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#08D9F2]">✓</span>
                <span>Grouped Clinical Shapley</span>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Brain & Floating Glass Cards */}
          <div className="lg:col-span-6 relative flex items-center justify-center min-h-[520px]">
            <BrainVisual />
          </div>

        </div>
      </section>

      {/* 2. STATISTICS SECTION (LIGHT-BLUE OVERLAPPING PANEL) */}
      <section className="relative z-30 px-8 lg:px-16 -mt-16 sm:-mt-20">
        <div className="max-w-[1400px] mx-auto">
          <div className="bg-[#F3F8FF] rounded-2xl sm:rounded-3xl border border-[#CBDDF5] shadow-2xl shadow-[#06152F]/25 p-8 lg:p-10 text-[#10264A]">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-[#CBDDF5]">
              
              {/* Stat 1 */}
              <div className="flex items-center gap-5 px-2 md:px-6 pt-4 md:pt-0">
                <div className="w-14 h-14 rounded-2xl bg-[#E2EEFE] border border-[#BFD9FC] flex items-center justify-center text-[#078BFF] shrink-0 shadow-sm">
                  <Users size={28} strokeWidth={1.8} />
                </div>
                <div>
                  <div className="text-3xl lg:text-4xl font-extrabold text-[#0B2B55] tracking-tight">300</div>
                  <div className="text-xs font-bold text-[#078BFF] uppercase tracking-wider mt-0.5">Subjects</div>
                  <div className="text-xs text-[#64748B] font-medium">Balanced Cohort</div>
                </div>
              </div>

              {/* Stat 2 */}
              <div className="flex items-center gap-5 px-2 md:px-6 pt-4 md:pt-0">
                <div className="w-14 h-14 rounded-2xl bg-[#E2EEFE] border border-[#BFD9FC] flex items-center justify-center text-[#078BFF] shrink-0 shadow-sm">
                  <Scan size={28} strokeWidth={1.8} />
                </div>
                <div>
                  <div className="text-3xl lg:text-4xl font-extrabold text-[#0B2B55] tracking-tight">300</div>
                  <div className="text-xs font-bold text-[#078BFF] uppercase tracking-wider mt-0.5">T1 MRI Scans</div>
                  <div className="text-xs text-[#64748B] font-medium">Full 3D Volumes</div>
                </div>
              </div>

              {/* Stat 3 */}
              <div className="flex items-center gap-5 px-2 md:px-6 pt-4 md:pt-0">
                <div className="w-14 h-14 rounded-2xl bg-[#E2EEFE] border border-[#BFD9FC] flex items-center justify-center text-[#078BFF] shrink-0 shadow-sm">
                  <Layers3 size={28} strokeWidth={1.8} />
                </div>
                <div>
                  <div className="text-3xl lg:text-4xl font-extrabold text-[#0B2B55] tracking-tight">300</div>
                  <div className="text-xs font-bold text-[#078BFF] uppercase tracking-wider mt-0.5">18F-AV45 PET Scans</div>
                  <div className="text-xs text-[#64748B] font-medium">Reference-Normalized</div>
                </div>
              </div>

              {/* Stat 4 */}
              <div className="flex items-center gap-5 px-2 md:px-6 pt-4 md:pt-0">
                <div className="w-14 h-14 rounded-2xl bg-[#E2EEFE] border border-[#BFD9FC] flex items-center justify-center text-[#078BFF] shrink-0 shadow-sm">
                  <Boxes size={28} strokeWidth={1.8} />
                </div>
                <div>
                  <div className="text-3xl lg:text-4xl font-extrabold text-[#0B2B55] tracking-tight">3 Classes</div>
                  <div className="text-xs font-bold text-[#078BFF] uppercase tracking-wider mt-0.5">Classification</div>
                  <div className="text-xs text-[#64748B] font-semibold">CN &nbsp;|&nbsp; MCI &nbsp;|&nbsp; AD</div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT NEUROINSIGHT SECTION (CLEAN WHITE #FFFFFF) */}
      <section id="about" className="bg-white py-24 sm:py-32 px-8 lg:px-16 text-[#10264A]">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Side */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-[#078BFF]" />
                <span>Multimodal Intelligence</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#10264A] tracking-tight leading-[1.2]">
                About <span className="text-[#0B2B55]">Neuro</span><span className="text-[#078BFF]">Insight</span>
              </h2>

              <p className="text-lg text-[#64748B] leading-relaxed font-normal">
                NeuroInsight is an intelligent, explainable, and multimodal AI system that integrates brain imaging and clinical data to support early and accurate detection of Alzheimer's Disease.
              </p>

              <p className="text-sm text-[#64748B] leading-relaxed">
                By fusing structural 3D T1 MRI, molecular 18F-AV45 Amyloid PET, and longitudinal clinical assessments into a calibrated neural ensemble, the platform bridges computational neurology with reproducible research standards.
              </p>

              <div className="pt-2 flex items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-3 bg-[#0B2B55] hover:bg-[#06152F] text-white font-semibold text-base px-8 py-3.5 rounded-xl shadow-lg shadow-[#0B2B55]/15 transition-all duration-200 transform hover:-translate-y-0.5"
                >
                  <span>Learn More</span>
                  <ArrowRight size={17} className="text-[#08D9F2]" strokeWidth={2.5} />
                </Link>
                <Link
                  to="/predict"
                  className="inline-flex items-center gap-2 text-[#078BFF] font-bold text-sm hover:underline"
                >
                  <span>Start Analysis</span>
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>

            {/* Right Side: Three Feature Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
              
              {/* Card 1: AI & Deep Learning */}
              <div className="bg-[#F3F8FF] rounded-2xl p-7 border border-[#D9E8F9] hover:border-[#078BFF]/40 hover:shadow-xl hover:shadow-[#078BFF]/10 transition-all duration-300 flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#E2EEFE] border border-[#BFD9FC] flex items-center justify-center text-[#078BFF] group-hover:bg-[#078BFF] group-hover:text-white transition-colors mb-6 shadow-sm">
                    <Cpu size={24} strokeWidth={1.8} />
                  </div>
                  <h3 className="text-lg font-bold text-[#10264A] mb-2.5 group-hover:text-[#0B2B55]">
                    AI &amp; Deep Learning
                  </h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">
                    State-of-the-art 3D convolutional models for whole-brain volumetric analysis.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#D9E8F9] text-xs font-semibold text-[#078BFF] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Deep Ensembles</span>
                  <ArrowUpRight size={14} />
                </div>
              </div>

              {/* Card 2: Multimodal Analysis */}
              <div className="bg-[#F3F8FF] rounded-2xl p-7 border border-[#D9E8F9] hover:border-[#078BFF]/40 hover:shadow-xl hover:shadow-[#078BFF]/10 transition-all duration-300 flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#E2EEFE] border border-[#BFD9FC] flex items-center justify-center text-[#078BFF] group-hover:bg-[#078BFF] group-hover:text-white transition-colors mb-6 shadow-sm">
                    <Network size={24} strokeWidth={1.8} />
                  </div>
                  <h3 className="text-lg font-bold text-[#10264A] mb-2.5 group-hover:text-[#0B2B55]">
                    Multimodal Analysis
                  </h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">
                    Combines structural MRI, molecular PET, and cognitive data for maximum accuracy.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#D9E8F9] text-xs font-semibold text-[#078BFF] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Late Fusion Engine</span>
                  <ArrowUpRight size={14} />
                </div>
              </div>

              {/* Card 3: Explainable Results */}
              <div className="bg-[#F3F8FF] rounded-2xl p-7 border border-[#D9E8F9] hover:border-[#078BFF]/40 hover:shadow-xl hover:shadow-[#078BFF]/10 transition-all duration-300 flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#E2EEFE] border border-[#BFD9FC] flex items-center justify-center text-[#078BFF] group-hover:bg-[#078BFF] group-hover:text-white transition-colors mb-6 shadow-sm">
                    <BarChart3 size={24} strokeWidth={1.8} />
                  </div>
                  <h3 className="text-lg font-bold text-[#10264A] mb-2.5 group-hover:text-[#0B2B55]">
                    Explainable Results
                  </h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">
                    Transparent and interpretable AI insights for clinical trust and understanding.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#D9E8F9] text-xs font-semibold text-[#078BFF] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>3D Grad-CAM &amp; Shapley</span>
                  <ArrowUpRight size={14} />
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 4. PLATFORM FEATURES SECTION (LIGHT BACKGROUND #F3F8FF) */}
      <section id="features" className="bg-[#F3F8FF] py-24 sm:py-32 px-8 lg:px-16 text-[#10264A] border-t border-[#CBDDF5]">
        <div className="max-w-[1400px] mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-extrabold text-[#078BFF] uppercase tracking-widest">Platform Capabilities</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B2B55]">
              Advanced Technology Built for Neuroscience
            </h2>
            <p className="text-sm text-[#64748B] font-normal">
              High-throughput multimodal algorithms validated against multi-center longitudinal research cohorts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Feature 1 */}
            <div className="bg-white rounded-2xl p-7 border border-[#CBDDF5] shadow-sm hover:shadow-lg transition-all group">
              <div className="w-12 h-12 rounded-xl bg-[#E2EEFE] border border-[#BFD9FC] flex items-center justify-center text-[#078BFF] group-hover:scale-110 transition-transform mb-5">
                <Cpu size={24} strokeWidth={1.8} />
              </div>
              <h3 className="text-base font-extrabold text-[#0B2B55] mb-2">Deep Learning Engine</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                3D convolutional neural networks trained directly on 128³ physical voxel grids to capture microstructural tissue alterations.
              </p>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2 text-[11px] font-bold text-[#078BFF]">
                <span>14.7M Parameters</span>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-2xl p-7 border border-[#CBDDF5] shadow-sm hover:shadow-lg transition-all group">
              <div className="w-12 h-12 rounded-xl bg-[#E2EEFE] border border-[#BFD9FC] flex items-center justify-center text-[#078BFF] group-hover:scale-110 transition-transform mb-5">
                <Scan size={24} strokeWidth={1.8} />
              </div>
              <h3 className="text-base font-extrabold text-[#0B2B55] mb-2">High-Resolution MRI Analysis</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Automated brain-mask registration, intensity non-uniformity correction, and z-score intensity normalization.
              </p>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2 text-[11px] font-bold text-[#078BFF]">
                <span>2 mm Isotropic Grids</span>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-2xl p-7 border border-[#CBDDF5] shadow-sm hover:shadow-lg transition-all group">
              <div className="w-12 h-12 rounded-xl bg-[#F3E8FF] border border-[#DDD6FE] flex items-center justify-center text-[#8B5CF6] group-hover:scale-110 transition-transform mb-5">
                <Zap size={24} strokeWidth={1.8} />
              </div>
              <h3 className="text-base font-extrabold text-[#0B2B55] mb-2">Amyloid PET Detection</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Precision quantification of 18F-AV45 radiotracer binding normalized against accepted cerebellar reference regions.
              </p>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2 text-[11px] font-bold text-[#8B5CF6]">
                <span>SUVr Quantification</span>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="bg-white rounded-2xl p-7 border border-[#CBDDF5] shadow-sm hover:shadow-lg transition-all group">
              <div className="w-12 h-12 rounded-xl bg-[#E2EEFE] border border-[#BFD9FC] flex items-center justify-center text-[#078BFF] group-hover:scale-110 transition-transform mb-5">
                <FileText size={24} strokeWidth={1.8} />
              </div>
              <h3 className="text-base font-extrabold text-[#0B2B55] mb-2">Cognitive &amp; Genetic Profiling</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Seamless encoding of MMSE, ADAS-Cog, CDR, age, sex, and APOE ε4 allele status into structured clinical embeddings.
              </p>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2 text-[11px] font-bold text-[#078BFF]">
                <span>15-Value Vector Space</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. MULTIMODAL ARCHITECTURE SECTION (DARK NAVY #06152F) */}
      <section id="architecture" className="bg-[#06152F] py-28 px-8 lg:px-16 border-t border-[#0B2B55] text-white relative">
        <div className="max-w-[1400px] mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-[#08D9F2] uppercase tracking-widest">Ensemble Architecture</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Multimodal AI Pipeline
            </h2>
            <p className="text-sm text-slate-300 font-normal">
              Tri-modal late-fusion ensemble uniting structural imaging, molecular radiotracer distribution, and clinical psychometrics.
            </p>
          </div>

          {/* Architecture Visual Diagram */}
          <div className="bg-[#0B2B55]/60 rounded-3xl border border-[#08D9F2]/25 p-8 lg:p-12 backdrop-blur-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Inputs (3 Cols) */}
              <div className="lg:col-span-4 space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-[#08D9F2] mb-2">Input Modalities</div>
                
                {/* MRI Input */}
                <div className="bg-[#06152F] rounded-xl p-4 border border-[#08D9F2]/20 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#078BFF]/20 flex items-center justify-center text-[#08D9F2]">
                    <Scan size={20} />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Structural MRI (T1)</div>
                    <div className="text-xs text-slate-400">128³ voxel tensor · Atrophy mapping</div>
                  </div>
                </div>

                {/* PET Input */}
                <div className="bg-[#06152F] rounded-xl p-4 border border-[#8B5CF6]/30 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#8B5CF6]/20 flex items-center justify-center text-[#A855F7]">
                    <Layers3 size={20} />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">18F-AV45 Amyloid PET</div>
                    <div className="text-xs text-slate-400">Plaque tracer · Cerebellar ratio</div>
                  </div>
                </div>

                {/* Clinical Input */}
                <div className="bg-[#06152F] rounded-xl p-4 border border-emerald-500/20 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <FileText size={20} />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Clinical &amp; Genetics</div>
                    <div className="text-xs text-slate-400">MMSE, ADAS-Cog, CDR, APOE4</div>
                  </div>
                </div>
              </div>

              {/* Fusion & Processing Core (5 Cols) */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center px-4 py-6 border-y lg:border-y-0 lg:border-x border-[#08D9F2]/20 space-y-5 text-center">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-[#078BFF] to-[#08D9F2] flex items-center justify-center text-white shadow-[0_0_30px_rgba(8,217,242,0.4)]">
                  <Cpu size={40} />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-white">Multimodal Fusion Engine</h3>
                  <p className="text-xs text-slate-300 mt-1 max-w-sm">
                    Calibrated ensemble synthesizing probability distributions across high-dimensional feature spaces.
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-2 pt-1 text-[11px] font-mono text-[#08D9F2]">
                  <span className="bg-[#06152F] px-2.5 py-1 rounded-md border border-[#08D9F2]/30">tf.GradientTape</span>
                  <span className="bg-[#06152F] px-2.5 py-1 rounded-md border border-[#08D9F2]/30">3D ResNet Core</span>
                  <span className="bg-[#06152F] px-2.5 py-1 rounded-md border border-[#08D9F2]/30">Softmax Calibrated</span>
                </div>
              </div>

              {/* Outputs (3 Cols) */}
              <div className="lg:col-span-3 space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-[#08D9F2] mb-2">Diagnostic Output</div>
                
                {/* CN */}
                <div className="bg-[#06152F] rounded-xl p-3.5 border border-emerald-500/40 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-3 h-3 rounded-full bg-emerald-400"></span>
                    <span className="text-xs font-bold text-white">CN</span>
                  </div>
                  <span className="text-[11px] text-slate-400">Cognitively Normal</span>
                </div>

                {/* MCI */}
                <div className="bg-[#06152F] rounded-xl p-3.5 border border-[#078BFF]/40 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-3 h-3 rounded-full bg-[#078BFF]"></span>
                    <span className="text-xs font-bold text-white">MCI</span>
                  </div>
                  <span className="text-[11px] text-slate-400">Mild Cognitive Impairment</span>
                </div>

                {/* AD */}
                <div className="bg-[#06152F] rounded-xl p-3.5 border border-[#8B5CF6]/40 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-3 h-3 rounded-full bg-[#8B5CF6]"></span>
                    <span className="text-xs font-bold text-white">AD</span>
                  </div>
                  <span className="text-[11px] text-slate-400">Alzheimer's Disease</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 6. EXPLAINABLE AI (XAI) SECTION (WHITE BACKGROUND #FFFFFF) */}
      <section id="explainability" className="bg-white py-28 px-8 lg:px-16 text-[#10264A]">
        <div className="max-w-[1400px] mx-auto">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-widest mb-2">
                <span className="w-2 h-2 rounded-full bg-[#078BFF]" />
                <span>Interpretable Medical AI</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B2B55]">
                Transparent Model Explanations
              </h2>
            </div>
            <p className="text-sm text-[#64748B] max-w-md">
              Target-specific 3D Grad-CAM cortical activation overlays paired with exact coalition Shapley contributions for cognitive assessments.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left: Multi-Plane 3D Grad-CAM Viewer (7 Cols) */}
            <div className="lg:col-span-7 bg-[#F3F8FF] rounded-2xl border border-[#CBDDF5] p-7 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#078BFF]">Multi-Plane Anatomical Overlays</span>
                    <h3 className="text-lg font-bold text-[#0B2B55] mt-0.5">3D Grad-CAM Activation Slices</h3>
                  </div>

                  {/* Plane Switcher */}
                  <div className="flex bg-white rounded-xl p-1 border border-[#CBDDF5] text-xs font-bold shadow-sm">
                    {(['axial', 'coronal', 'sagittal'] as const).map(p => (
                      <button
                        key={p}
                        onClick={() => setActivePlane(p)}
                        className={`px-3 py-1.5 rounded-lg capitalize transition-all ${
                          activePlane === p
                            ? 'bg-[#078BFF] text-white shadow-sm'
                            : 'text-[#64748B] hover:text-[#0B2B55]'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Dual Scans */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* MRI Grad-CAM */}
                  <div className="bg-black rounded-xl p-3 border border-slate-800 relative">
                    <div className="flex justify-between text-[11px] text-slate-300 mb-2 font-mono">
                      <span>MRI (T1) · Grad-CAM</span>
                      <span className="text-[#08D9F2] uppercase">{activePlane} Plane</span>
                    </div>
                    <div className="w-full h-48 bg-[#090d16] rounded-lg overflow-hidden relative flex items-center justify-center">
                      <svg viewBox="0 0 160 160" className="w-full h-full object-contain">
                        <rect width="160" height="160" fill="#04060b" />
                        <ellipse cx="80" cy="80" rx="58" ry="68" fill="#1e293b" />
                        <ellipse cx="80" cy="80" rx="46" ry="56" fill="#334155" />
                        <path d="M74 65 C68 75, 68 95, 72 105 C75 95, 78 75, 74 65 Z" fill="#090d16" />
                        <path d="M86 65 C92 75, 92 95, 88 105 C85 95, 82 75, 86 65 Z" fill="#090d16" />
                        {/* Grad-CAM Heat Overlay */}
                        <circle cx="56" cy="90" r="16" fill="#f43f5e" opacity="0.8" />
                        <circle cx="104" cy="90" r="16" fill="#f43f5e" opacity="0.8" />
                      </svg>
                      <span className="absolute bottom-2 right-2 text-[10px] text-slate-300 bg-black/80 px-2 py-0.5 rounded border border-white/10">
                        Temporal Horns
                      </span>
                    </div>
                  </div>

                  {/* PET Grad-CAM */}
                  <div className="bg-black rounded-xl p-3 border border-slate-800 relative">
                    <div className="flex justify-between text-[11px] text-slate-300 mb-2 font-mono">
                      <span>PET (AV45) · Amyloid</span>
                      <span className="text-[#8B5CF6] uppercase">{activePlane} Plane</span>
                    </div>
                    <div className="w-full h-48 bg-[#090d16] rounded-lg overflow-hidden relative flex items-center justify-center">
                      <svg viewBox="0 0 160 160" className="w-full h-full object-contain">
                        <rect width="160" height="160" fill="#020408" />
                        <ellipse cx="80" cy="80" rx="56" ry="66" fill="#0c4a6e" opacity="0.7" />
                        <circle cx="80" cy="55" r="20" fill="#ef4444" opacity="0.85" />
                        <circle cx="56" cy="86" r="16" fill="#f59e0b" opacity="0.85" />
                        <circle cx="104" cy="86" r="16" fill="#f59e0b" opacity="0.85" />
                        <circle cx="80" cy="55" r="12" fill="#facc15" opacity="0.9" />
                      </svg>
                      <span className="absolute bottom-2 right-2 text-[10px] text-[#08D9F2] bg-black/80 px-2 py-0.5 rounded border border-white/10">
                        Frontal Binding
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#CBDDF5] flex items-center justify-between text-xs text-[#64748B]">
                <span>Peak Sensitivity: <strong className="text-[#0B2B55]">Bilateral Medial Temporal &amp; Cingulate</strong></span>
                <span className="text-emerald-600 font-bold">✓ Calibrated Range</span>
              </div>
            </div>

            {/* Right: Grouped Clinical Shapley (5 Cols) */}
            <div className="lg:col-span-5 bg-[#F3F8FF] rounded-2xl border border-[#CBDDF5] p-7 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#078BFF]">Cognitive Assessment Impact</span>
                    <h3 className="text-lg font-bold text-[#0B2B55] mt-0.5">Grouped Clinical Shapley</h3>
                  </div>
                  <span className="text-[10px] font-bold text-[#078BFF] bg-white border border-[#CBDDF5] px-2.5 py-1 rounded-md">
                    64 Coalitions
                  </span>
                </div>

                <p className="text-xs text-[#64748B] mb-5">
                  Exact marginal contribution of patient features to the predicted disease probability units.
                </p>

                {/* Shapley Bars */}
                <div className="space-y-3 text-xs">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-[#10264A]">CDR Global (0.5)</span>
                      <span className="font-mono font-extrabold text-[#078BFF]">+0.1018</span>
                    </div>
                    <div className="w-full bg-white h-2 rounded-full overflow-hidden border border-[#CBDDF5]">
                      <div className="bg-gradient-to-r from-[#078BFF] to-[#08D9F2] h-full rounded-full" style={{width: '82%'}}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-[#10264A]">MMSE (Score 26)</span>
                      <span className="font-mono font-extrabold text-emerald-600">-0.0661</span>
                    </div>
                    <div className="w-full bg-white h-2 rounded-full overflow-hidden border border-[#CBDDF5]">
                      <div className="bg-emerald-500 h-full rounded-full" style={{width: '58%'}}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-[#10264A]">ADAS-Cog 13 (Score 11.5)</span>
                      <span className="font-mono font-extrabold text-[#078BFF]">+0.0593</span>
                    </div>
                    <div className="w-full bg-white h-2 rounded-full overflow-hidden border border-[#CBDDF5]">
                      <div className="bg-gradient-to-r from-[#078BFF] to-[#08D9F2] h-full rounded-full" style={{width: '52%'}}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-[#10264A]">APOE ε4 (Carrier)</span>
                      <span className="font-mono font-extrabold text-rose-500">+0.0085</span>
                    </div>
                    <div className="w-full bg-white h-2 rounded-full overflow-hidden border border-[#CBDDF5]">
                      <div className="bg-rose-500 h-full rounded-full" style={{width: '24%'}}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#CBDDF5] text-[11px] text-[#64748B] flex justify-between">
                <span>32 Training Baselines</span>
                <span>Sum Completeness: <strong className="text-[#0B2B55]">0.0 Residual</strong></span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. DISEASE CLASSIFICATION CARDS (LIGHT-BLUE #F3F8FF) */}
      <section className="bg-[#F3F8FF] py-24 sm:py-32 px-8 lg:px-16 text-[#10264A] border-t border-[#CBDDF5]">
        <div className="max-w-[1400px] mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-extrabold text-[#078BFF] uppercase tracking-widest">Diagnostic Targets</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B2B55]">
              Three Clinical Disease Classifications
            </h2>
            <p className="text-sm text-[#64748B]">
              NeuroInsight is trained to classify patients into three distinct, research-validated clinical stages.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* CN */}
            <div className="bg-white rounded-3xl p-8 border border-emerald-200 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-extrabold mb-4">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span>Cognitively Normal (CN)</span>
                </div>
                <h3 className="text-xl font-extrabold text-[#0B2B55] mb-3">Healthy Aging Baseline</h3>
                <p className="text-xs text-[#64748B] leading-relaxed mb-6">
                  Intact memory and executive functioning, normal hippocampal volume without accelerated atrophy, and non-elevated amyloid tracer retention.
                </p>
                <div className="space-y-2 text-xs font-semibold text-[#10264A]">
                  <div className="flex items-center gap-2 text-slate-700">
                    <CheckCircle2 size={15} className="text-emerald-500 shrink-0" />
                    <span>MMSE Range: 27 – 30</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <CheckCircle2 size={15} className="text-emerald-500 shrink-0" />
                    <span>CDR Score: 0</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <CheckCircle2 size={15} className="text-emerald-500 shrink-0" />
                    <span>Baseline SUVr &lt; 1.11</span>
                  </div>
                </div>
              </div>
              <div className="mt-8 pt-4 border-t border-slate-100 text-xs font-bold text-emerald-600">
                Negative Amyloid Risk
              </div>
            </div>

            {/* MCI */}
            <div className="bg-white rounded-3xl p-8 border border-[#078BFF]/40 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#078BFF] text-xs font-extrabold mb-4">
                  <span className="w-2 h-2 rounded-full bg-[#078BFF]"></span>
                  <span>Mild Cognitive Impairment (MCI)</span>
                </div>
                <h3 className="text-xl font-extrabold text-[#0B2B55] mb-3">Early Prodromal Stage</h3>
                <p className="text-xs text-[#64748B] leading-relaxed mb-6">
                  Measurable objective cognitive decline beyond expected age-related change, but daily life functions remain largely intact. Critical intervention window.
                </p>
                <div className="space-y-2 text-xs font-semibold text-[#10264A]">
                  <div className="flex items-center gap-2 text-slate-700">
                    <CheckCircle2 size={15} className="text-[#078BFF] shrink-0" />
                    <span>MMSE Range: 24 – 28</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <CheckCircle2 size={15} className="text-[#078BFF] shrink-0" />
                    <span>CDR Score: 0.5</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <CheckCircle2 size={15} className="text-[#078BFF] shrink-0" />
                    <span>Subtle Medial Temporal Atrophy</span>
                  </div>
                </div>
              </div>
              <div className="mt-8 pt-4 border-t border-slate-100 text-xs font-bold text-[#078BFF]">
                Target for Disease-Modifying Therapies
              </div>
            </div>

            {/* AD */}
            <div className="bg-white rounded-3xl p-8 border border-[#8B5CF6]/40 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 text-[#8B5CF6] text-xs font-extrabold mb-4">
                  <span className="w-2 h-2 rounded-full bg-[#8B5CF6]"></span>
                  <span>Alzheimer's Disease (AD)</span>
                </div>
                <h3 className="text-xl font-extrabold text-[#0B2B55] mb-3">Established Neurodegeneration</h3>
                <p className="text-xs text-[#64748B] leading-relaxed mb-6">
                  Significant progressive impairment across multiple cognitive domains, prominent hippocampal volume loss, and heavy cortical amyloid tracer binding.
                </p>
                <div className="space-y-2 text-xs font-semibold text-[#10264A]">
                  <div className="flex items-center gap-2 text-slate-700">
                    <CheckCircle2 size={15} className="text-[#8B5CF6] shrink-0" />
                    <span>MMSE Range: &lt; 24</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <CheckCircle2 size={15} className="text-[#8B5CF6] shrink-0" />
                    <span>CDR Score: ≥ 1.0</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <CheckCircle2 size={15} className="text-[#8B5CF6] shrink-0" />
                    <span>Elevated Cortical SUVr &gt; 1.11</span>
                  </div>
                </div>
              </div>
              <div className="mt-8 pt-4 border-t border-slate-100 text-xs font-bold text-[#8B5CF6]">
                Advanced Plaque Pathology
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 8. 5-STEP CLINICAL WORKFLOW (CLEAN WHITE #FFFFFF) */}
      <section className="bg-white py-24 sm:py-32 px-8 lg:px-16 text-[#10264A]">
        <div className="max-w-[1400px] mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-extrabold text-[#078BFF] uppercase tracking-widest">End-to-End Workflow</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B2B55]">
              How NeuroInsight Works
            </h2>
            <p className="text-sm text-[#64748B]">
              A reproducible five-stage protocol translating raw neuroimaging into clinical-grade explainable predictions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            
            {[
              {
                num: '01',
                title: 'Data Ingestion',
                desc: 'Upload paired T1 MRI and 18F-AV45 PET volumes with optional clinical profile.',
                icon: Scan
              },
              {
                num: '02',
                title: 'Preprocessing',
                desc: 'Resampling to 128³ physical voxel grids, brain extraction, and intensity normalization.',
                icon: Layers
              },
              {
                num: '03',
                title: 'Multimodal Fusion',
                desc: 'Ensemble fusion combining high-dimensional spatial tensors with clinical vectors.',
                icon: Network
              },
              {
                num: '04',
                title: 'AI Prediction',
                desc: 'Generation of calibrated Softmax probabilities across CN, MCI, and AD classes.',
                icon: Cpu
              },
              {
                num: '05',
                title: 'Explainable XAI',
                desc: '3D Grad-CAM cortical activation maps and exact grouped Shapley score distributions.',
                icon: BarChart3
              }
            ].map(step => {
              const Icon = step.icon;
              return (
                <div key={step.num} className="bg-[#F3F8FF] rounded-2xl p-6 border border-[#CBDDF5] flex flex-col justify-between group hover:border-[#078BFF]/50 hover:shadow-md transition-all">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-mono font-extrabold text-[#078BFF] bg-[#E2EEFE] px-2.5 py-1 rounded-lg">
                        {step.num}
                      </span>
                      <Icon size={20} className="text-[#078BFF] group-hover:scale-110 transition-transform" />
                    </div>
                    <h3 className="text-sm font-bold text-[#0B2B55] mb-2">{step.title}</h3>
                    <p className="text-xs text-[#64748B] leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* 9. CALL TO ACTION SECTION (DARK NAVY #06152F) */}
      <section className="bg-gradient-to-b from-[#06152F] to-[#040C1A] py-24 px-8 lg:px-16 text-center text-white border-t border-[#0B2B55] relative">
        <div className="max-w-[800px] mx-auto space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#08D9F2]/30 bg-[#0B2B55]/50 text-xs font-semibold text-[#08D9F2] uppercase">
            <Sparkles size={14} />
            <span>Ready for Research Clinical Inference</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Accelerate Your Neuroscience Research Today
          </h2>

          <p className="text-base text-slate-300 max-w-xl mx-auto font-normal">
            Analyze paired brain volumes, inspect calibrated multimodal ensembles, and examine authentic 3D Grad-CAM attributions in seconds.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              to="/predict"
              className="inline-flex items-center gap-2.5 bg-[#08D9F2] hover:bg-[#078BFF] text-[#06152F] hover:text-white font-extrabold text-base px-8 py-4 rounded-xl shadow-xl shadow-[#08D9F2]/25 hover:shadow-[#078BFF]/40 transition-all transform hover:-translate-y-0.5"
            >
              <span>Launch Brain Analysis</span>
              <ArrowRight size={18} strokeWidth={2.5} />
            </Link>

            <Link
              to="/settings"
              className="inline-flex items-center gap-2 bg-transparent hover:bg-[#0B2B55]/60 text-white font-semibold text-base px-7 py-4 rounded-xl border border-slate-600 hover:border-[#08D9F2] transition-all"
            >
              <span>Connect Service</span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
