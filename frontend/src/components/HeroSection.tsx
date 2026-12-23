import {ArrowRight, ChevronRight, Sparkles, LogIn} from 'lucide-react';
import SectionLink from './SectionLink';
import {Link} from 'react-router-dom';
import BrainIllustration from './BrainIllustration';

export default function HeroSection() {
  return (
    <section id="home" className="relative bg-[#06152F] pt-12 pb-24 lg:pt-16 lg:pb-32 px-6 lg:px-12 overflow-hidden">
      
      {/* Background Neural Grid and Subtle Lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(#0B2B55_1px,transparent_1px)] [background-size:24px_24px] opacity-35 pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-[#078BFF]/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-[#08D9F2]/10 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
        
        {/* LEFT COLUMN: HERO CONTENT (7 COLS) */}
        <div className="lg:col-span-7 space-y-6 text-left">
          
          {/* Small Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#08D9F2]/40 bg-[#0B2B55]/50 backdrop-blur-sm text-xs font-bold tracking-wider text-[#08D9F2] uppercase shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#08D9F2] animate-pulse" />
            <span>Explainable Multimodal AI · Research Project</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-[48px] font-extrabold text-white tracking-tight leading-[1.12]">
            An Explainable Multimodal AI System for{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#08D9F2] to-[#078BFF]">
              Alzheimer’s Disease
            </span>
          </h1>

          {/* Supporting Description */}
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-normal">
            Upload a T1 MRI, an amyloid PET and clinical data. NeuroInsight places the person into cognitively normal, mild cognitive impairment or
            Alzheimer’s disease, gives a probability for each, and shows which brain regions and inputs moved the result.
          </p>
          <p className="text-sm text-slate-400 leading-relaxed max-w-2xl">
            A decision-support tool for research: clinical expertise stays at the centre.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            {/* Primary Button */}
            <Link
              to="/register"
              className="inline-flex items-center gap-2.5 bg-[#08D9F2] hover:bg-[#078BFF] text-[#06152F] hover:text-white font-extrabold text-sm sm:text-base px-8 py-4 rounded-xl shadow-xl shadow-[#08D9F2]/25 hover:shadow-[#078BFF]/40 transition-all duration-200 transform hover:-translate-y-0.5"
            >
              <span>Get Started</span>
              <ArrowRight size={18} strokeWidth={2.5} />
            </Link>

            {/* Login Button */}
            <Link
              to="/login"
              className="inline-flex items-center gap-2 bg-[#071A36] hover:bg-[#0B2B55] text-white font-bold text-sm sm:text-base px-6 py-4 rounded-xl border border-[#0B2B55] hover:border-[#08D9F2] backdrop-blur-sm transition-all duration-200"
            >
              <LogIn size={17} className="text-[#08D9F2]" />
              <span>Login</span>
            </Link>

            {/* Explore Platform Link */}
            <SectionLink
              to="features"
              className="inline-flex items-center gap-2 bg-transparent hover:bg-[#0B2B55]/60 text-slate-300 hover:text-white font-semibold text-sm sm:text-base px-6 py-4 rounded-xl border border-slate-700 hover:border-slate-500 backdrop-blur-sm transition-all duration-200"
            >
              <span>Explore Platform</span>
              <ChevronRight size={18} className="text-[#08D9F2]" />
            </SectionLink>
          </div>

          {/* Supporting Multimodal Line */}
          <div className="pt-4 flex items-center gap-2 text-xs text-slate-400 font-medium">
            <Sparkles size={14} className="text-[#08D9F2]" />
            <span>Multimodal AI &nbsp;|&nbsp; Brain MRI &nbsp;|&nbsp; Amyloid PET &nbsp;|&nbsp; Explainable AI</span>
          </div>

        </div>

        {/* RIGHT COLUMN: 3D REALISTIC BRAIN ILLUSTRATION (5 COLS) */}
        <div className="lg:col-span-5 flex items-center justify-center">
          <BrainIllustration />
        </div>

      </div>

    </section>
  );
}

