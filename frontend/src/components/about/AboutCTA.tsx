import {ArrowRight} from 'lucide-react';
import SectionLink from '../SectionLink';
import {Link} from 'react-router-dom';

export default function AboutCTA() {
  return (
    <section id="cta" className="py-24 px-6 lg:px-12 bg-[#06152F] text-white relative overflow-hidden border-t border-[#0B2B55]">
      {/* Background Volumetric Radiance */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#078BFF]/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-0 right-10 w-[300px] h-[300px] bg-[#08D9F2]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto relative z-10">
        <div className="p-10 sm:p-16 rounded-3xl bg-gradient-to-br from-[#0B2B55]/70 to-[#06152F]/90 border border-[#08D9F2]/30 shadow-2xl backdrop-blur-md grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* LEFT: TEXT & ACTION */}
          <div className="lg:col-span-8 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B2B55] border border-[#08D9F2]/30 text-xs font-semibold text-[#08D9F2] uppercase tracking-wider">
              <span>Next Generation Neuroscience</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Discover Intelligent Brain Analysis
            </h2>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal max-w-xl">
              Explore how multimodal artificial intelligence can support neuroscience research and Alzheimer's disease analysis.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to="/"
                className="inline-flex items-center gap-2.5 bg-[#08D9F2] hover:bg-[#078BFF] text-[#06152F] hover:text-white font-extrabold text-base px-8 py-3.5 rounded-xl shadow-lg shadow-[#08D9F2]/25 hover:shadow-[#078BFF]/40 transition-all duration-200 transform hover:-translate-y-0.5"
              >
                <span>Get Started</span>
                <ArrowRight size={18} strokeWidth={2.5} />
              </Link>

              <SectionLink
                to="technology"
                className="inline-flex items-center gap-2 bg-[#06152F]/80 hover:bg-[#06152F] text-slate-300 hover:text-white border border-[#0B2B55] hover:border-[#08D9F2]/40 font-semibold text-base px-7 py-3.5 rounded-xl transition-all duration-200"
              >
                <span>Review Technology</span>
              </SectionLink>
            </div>
          </div>

          {/* RIGHT: SUBTLE NEURAL BRAIN ILLUSTRATION */}
          <div className="lg:col-span-4 flex items-center justify-center">
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 flex items-center justify-center">
              <svg viewBox="0 0 200 180" className="w-full h-full drop-shadow-[0_0_20px_rgba(8,217,242,0.4)]" fill="none">
                <defs>
                  <radialGradient id="ctaBrainGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#08D9F2" stopOpacity="0.8" />
                    <stop offset="50%" stopColor="#078BFF" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#06152F" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Outer Orbitals */}
                <ellipse cx="100" cy="90" rx="90" ry="45" stroke="#078BFF" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.4" transform="rotate(-15 100 90)" />
                <circle cx="100" cy="90" r="70" stroke="#08D9F2" strokeWidth="0.8" opacity="0.3" strokeDasharray="4 4" />

                {/* Central Soft Glow */}
                <circle cx="100" cy="90" r="45" fill="url(#ctaBrainGlow)" />

                {/* Anatomical Brain Contours */}
                <path
                  d="M100 30 
                     C70 30, 40 50, 35 80 
                     C30 105, 45 125, 65 138 
                     C75 144, 90 148, 100 148 
                     C110 148, 125 144, 135 138 
                     C155 125, 170 105, 165 80 
                     C160 50, 130 30, 100 30 Z"
                  stroke="#08D9F2"
                  strokeWidth="2"
                  fill="#0B2B55"
                  fillOpacity="0.6"
                />

                {/* Longitudinal Fissure */}
                <path d="M100 30 Q98 90 100 146" stroke="#078BFF" strokeWidth="1.8" />

                {/* Synaptic Network Curves */}
                <path d="M60 65 L85 85 L65 110 L95 130" stroke="#08D9F2" strokeWidth="1.2" opacity="0.8" />
                <path d="M140 65 L115 85 L135 110 L105 130" stroke="#08D9F2" strokeWidth="1.2" opacity="0.8" />
                <path d="M70 90 Q100 80 130 90" stroke="#8B5CF6" strokeWidth="1.5" opacity="0.85" />

                {/* Glowing Nodes */}
                <circle cx="100" cy="45" r="3.5" fill="#FFFFFF" />
                <circle cx="70" cy="65" r="3" fill="#08D9F2" />
                <circle cx="130" cy="65" r="3" fill="#08D9F2" />
                <circle cx="85" cy="85" r="3.5" fill="#FFFFFF" />
                <circle cx="115" cy="85" r="3.5" fill="#FFFFFF" />
                <circle cx="100" cy="110" r="4" fill="#078BFF" />
                <circle cx="65" cy="110" r="3" fill="#8B5CF6" />
                <circle cx="135" cy="110" r="3" fill="#8B5CF6" />
                <circle cx="100" cy="140" r="3.5" fill="#08D9F2" />
              </svg>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

