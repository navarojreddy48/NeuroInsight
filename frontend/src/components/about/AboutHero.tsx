import {ArrowRight, Layers, Sparkles} from 'lucide-react';

export default function AboutHero() {
  return (
    <section id="about-hero" className="relative bg-[#06152F] py-20 lg:py-28 px-6 lg:px-12 overflow-hidden border-b border-[#0B2B55]">
      {/* Background Ambient Glow */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#078BFF]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[400px] h-[400px] bg-[#08D9F2]/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-[350px] h-[350px] bg-[#8B5CF6]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* LEFT COLUMN: HERO NARRATIVE */}
        <div className="lg:col-span-7 space-y-6 z-10">
          {/* Small Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B2B55]/80 border border-[#08D9F2]/30 text-xs font-semibold text-[#08D9F2] uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-[#08D9F2] animate-pulse" />
            <span>ABOUT NEUROINSIGHT</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
            Transforming Brain Research Through{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#08D9F2] to-[#078BFF]">
              Intelligent AI
            </span>
          </h1>

          {/* Description */}
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal max-w-2xl">
            NeuroInsight is an explainable multimodal artificial intelligence platform that combines advanced brain imaging and clinical information to explore Alzheimer's disease detection and neuroscience research.
          </p>

          {/* Dual Action Buttons */}
          <div className="pt-4 flex flex-wrap items-center gap-4">
            <a
              href="#technology"
              className="inline-flex items-center gap-2.5 bg-[#078BFF] hover:bg-[#08D9F2] text-white hover:text-[#06152F] font-bold text-base px-7 py-3.5 rounded-xl shadow-lg shadow-[#078BFF]/25 hover:shadow-[#08D9F2]/40 transition-all duration-200 transform hover:-translate-y-0.5"
            >
              <span>Explore Our Technology</span>
              <ArrowRight size={18} strokeWidth={2.5} />
            </a>

            <a
              href="#cta"
              className="inline-flex items-center gap-2 bg-[#0B2B55]/80 hover:bg-[#0B2B55] text-white border border-slate-700 hover:border-[#08D9F2]/40 font-semibold text-base px-7 py-3.5 rounded-xl transition-all duration-200"
            >
              <span>Get Started</span>
            </a>
          </div>

          {/* Sub-features list */}
          <div className="pt-6 border-t border-[#0B2B55]/70 grid grid-cols-3 gap-4 text-slate-400 text-xs">
            <div>
              <div className="font-bold text-white text-sm">3 Modalities</div>
              <div>Cross-Domain Fusion</div>
            </div>
            <div>
              <div className="font-bold text-white text-sm">Multimodal</div>
              <div>MRI + PET + Clinical</div>
            </div>
            <div>
              <div className="font-bold text-white text-sm">Explainable</div>
              <div>Grad-CAM &amp; SHAP</div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: REALISTIC 3D HUMAN BRAIN ILLUSTRATION */}
        <div className="lg:col-span-5 flex items-center justify-center relative">
          <div className="relative w-full max-w-[500px] aspect-square flex items-center justify-center select-none">
            
            {/* Background Volumetric Radiance */}
            <div className="absolute w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-[#078BFF]/20 via-[#08D9F2]/10 to-transparent blur-3xl pointer-events-none" />
            <div className="absolute w-[280px] h-[280px] rounded-full bg-[#8B5CF6]/15 blur-2xl pointer-events-none" />

            {/* Outer Orbital Grid Rings */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <svg viewBox="0 0 500 500" className="w-full h-full opacity-40">
                <circle cx="250" cy="250" r="230" fill="none" stroke="#0B2B55" strokeWidth="1" strokeDasharray="4 6" />
                <circle cx="250" cy="250" r="195" fill="none" stroke="#078BFF" strokeWidth="1" strokeDasharray="2 8" opacity="0.5" />
                <ellipse cx="250" cy="250" rx="240" ry="120" fill="none" stroke="#08D9F2" strokeWidth="0.8" opacity="0.3" transform="rotate(-25 250 250)" />
              </svg>
            </div>

            {/* Main 3D Anatomical Brain Graphic */}
            <div className="relative z-10 w-[92%] h-[92%] flex items-center justify-center">
              <svg
                viewBox="0 0 400 360"
                className="w-full h-full drop-shadow-[0_0_30px_rgba(8,217,242,0.35)]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <radialGradient id="aboutCorticalDeep" cx="45%" cy="40%" r="60%">
                    <stop offset="0%" stopColor="#0B2B55" stopOpacity="0.95" />
                    <stop offset="45%" stopColor="#081E40" stopOpacity="0.98" />
                    <stop offset="85%" stopColor="#06152F" stopOpacity="1" />
                  </radialGradient>

                  <linearGradient id="aboutNeuralCyanBlue" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#08D9F2" />
                    <stop offset="60%" stopColor="#078BFF" />
                    <stop offset="100%" stopColor="#8B5CF6" />
                  </linearGradient>

                  <linearGradient id="aboutPurpleGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#08D9F2" stopOpacity="0.4" />
                  </linearGradient>
                </defs>

                {/* 1. ANATOMICAL CEREBRAL CORTEX CONTOURS */}
                <path
                  d="M200 45 
                     C140 45, 80 80, 65 140
                     C50 195, 70 240, 105 270
                     C120 282, 145 290, 165 300
                     C175 305, 185 325, 200 325
                     C215 325, 225 305, 235 300
                     C255 290, 280 282, 295 270
                     C330 240, 350 195, 335 140
                     C320 80, 260 45, 200 45 Z"
                  fill="url(#aboutCorticalDeep)"
                  stroke="#0B2B55"
                  strokeWidth="2.5"
                />

                {/* Left Hemisphere Silhouette Outer Accent */}
                <path
                  d="M200 48 
                     C145 48, 90 82, 75 140 
                     C60 192, 80 235, 112 265 
                     C135 285, 170 300, 195 308"
                  stroke="#078BFF"
                  strokeWidth="1.8"
                  opacity="0.85"
                  strokeDasharray="6 3"
                />

                {/* Right Hemisphere Silhouette Outer Accent */}
                <path
                  d="M200 48 
                     C255 48, 310 82, 325 140 
                     C340 192, 320 235, 288 265 
                     C265 285, 230 300, 205 308"
                  stroke="#08D9F2"
                  strokeWidth="1.8"
                  opacity="0.85"
                  strokeDasharray="6 3"
                />

                {/* Longitudinal Fissure */}
                <path
                  d="M200 45 Q196 110 200 175 Q204 240 200 315"
                  stroke="#0B2B55"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  d="M200 50 Q196 110 200 175 Q204 240 200 310"
                  stroke="#08D9F2"
                  strokeWidth="1.2"
                  opacity="0.75"
                />

                {/* 2. CORTICAL SULCI & GYRI */}
                <path d="M140 85 C125 105, 140 130, 120 150 C110 160, 95 165, 85 160" stroke="#0B2B55" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M260 85 C275 105, 260 130, 280 150 C290 160, 305 165, 315 160" stroke="#0B2B55" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M165 70 C155 95, 175 120, 155 145" stroke="#078BFF" strokeWidth="1.5" opacity="0.6" strokeLinecap="round" />
                <path d="M235 70 C245 95, 225 120, 245 145" stroke="#078BFF" strokeWidth="1.5" opacity="0.6" strokeLinecap="round" />

                <path d="M120 120 C145 135, 160 165, 140 190 C125 210, 105 215, 95 230" stroke="#0B2B55" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M280 120 C255 135, 240 165, 260 190 C275 210, 295 215, 305 230" stroke="#0B2B55" strokeWidth="2.2" strokeLinecap="round" />

                <path d="M85 185 C110 180, 135 205, 150 225 C145 245, 120 255, 110 265" stroke="#078BFF" strokeWidth="1.8" opacity="0.75" strokeLinecap="round" />
                <path d="M315 185 C290 180, 265 205, 250 225 C255 245, 280 255, 290 265" stroke="#078BFF" strokeWidth="1.8" opacity="0.75" strokeLinecap="round" />

                <path d="M165 210 C185 225, 180 265, 160 285" stroke="#8B5CF6" strokeWidth="1.6" opacity="0.8" strokeLinecap="round" />
                <path d="M235 210 C215 225, 220 265, 240 285" stroke="#8B5CF6" strokeWidth="1.6" opacity="0.8" strokeLinecap="round" />

                {/* 3. NEURAL NETWORK FIBERS */}
                <path d="M130 90 L170 135 L145 190 L185 230 L160 280" stroke="url(#aboutNeuralCyanBlue)" strokeWidth="1.6" opacity="0.9" strokeLinecap="round" />
                <path d="M270 90 L230 135 L255 190 L215 230 L240 280" stroke="url(#aboutNeuralCyanBlue)" strokeWidth="1.6" opacity="0.9" strokeLinecap="round" />

                <path d="M140 145 Q200 130 260 145" stroke="#08D9F2" strokeWidth="2" opacity="0.85" />
                <path d="M135 180 Q200 165 265 180" stroke="#08D9F2" strokeWidth="2.2" opacity="0.9" />
                <path d="M150 215 Q200 200 250 215" stroke="#078BFF" strokeWidth="1.8" opacity="0.85" />
                <path d="M160 250 Q200 240 240 250" stroke="#8B5CF6" strokeWidth="1.5" opacity="0.8" />

                {/* Amyloid Metabolic Glow Area */}
                <circle cx="200" cy="195" r="32" fill="url(#aboutPurpleGlow)" opacity="0.45" filter="blur(10px)" />

                {/* 4. GLOWING SYNAPTIC NODES */}
                <circle cx="200" cy="70" r="4.5" fill="#FFFFFF" className="glow-cyan" />
                <circle cx="155" cy="75" r="3.5" fill="#08D9F2" />
                <circle cx="245" cy="75" r="3.5" fill="#08D9F2" />
                <circle cx="130" cy="90" r="4" fill="#078BFF" />
                <circle cx="270" cy="90" r="4" fill="#078BFF" />

                <circle cx="170" cy="135" r="4" fill="#FFFFFF" className="glow-cyan" />
                <circle cx="230" cy="135" r="4" fill="#FFFFFF" className="glow-cyan" />
                <circle cx="200" cy="165" r="5" fill="#08D9F2" className="glow-cyan" />
                <circle cx="185" cy="195" r="3.5" fill="#8B5CF6" />
                <circle cx="215" cy="195" r="3.5" fill="#8B5CF6" />

                <circle cx="115" cy="225" r="3" fill="#08D9F2" />
                <circle cx="285" cy="225" r="3" fill="#08D9F2" />
                <circle cx="185" cy="230" r="4" fill="#8B5CF6" />
                <circle cx="215" cy="230" r="4" fill="#8B5CF6" />
                <circle cx="200" cy="305" r="4.5" fill="#FFFFFF" className="glow-cyan" />
              </svg>
            </div>

            {/* MINIMAL FLOATING LABEL 1: MRI + PET Integration */}
            <div className="absolute top-4 -left-4 sm:left-2 z-20 glass-navy rounded-2xl p-3 sm:p-3.5 shadow-xl shadow-[#06152F]/70 flex items-center gap-3 border border-[#0B2B55] hover:border-[#08D9F2]/50 transition-transform duration-300 hover:scale-105">
              <div className="w-9 h-9 rounded-xl bg-[#078BFF]/20 border border-[#078BFF]/50 flex items-center justify-center text-[#08D9F2]">
                <Layers size={18} strokeWidth={2} />
              </div>
              <div>
                <div className="text-[10px] font-bold text-[#08D9F2] uppercase tracking-wider">
                  Multimodal
                </div>
                <div className="text-xs font-bold text-white tracking-tight">
                  MRI + PET Integration
                </div>
              </div>
            </div>

            {/* MINIMAL FLOATING LABEL 2: Explainable AI */}
            <div className="absolute bottom-6 -right-4 sm:right-2 z-20 glass-navy rounded-2xl p-3 sm:p-3.5 shadow-xl shadow-[#06152F]/70 flex items-center gap-3 border border-[#0B2B55] hover:border-[#8B5CF6]/50 transition-transform duration-300 hover:scale-105">
              <div className="w-9 h-9 rounded-xl bg-[#8B5CF6]/20 border border-[#8B5CF6]/50 flex items-center justify-center text-[#A855F7]">
                <Sparkles size={18} strokeWidth={2} />
              </div>
              <div>
                <div className="text-[10px] font-bold text-[#A855F7] uppercase tracking-wider">
                  Transparent
                </div>
                <div className="text-xs font-bold text-white tracking-tight">
                  Explainable AI
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

