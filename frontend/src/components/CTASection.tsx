import {ArrowRight, Sparkles} from 'lucide-react';
import SectionLink from './SectionLink';
import {Link} from 'react-router-dom';

export default function CTASection() {
  return (
    <section className="bg-gradient-to-b from-[#06152F] to-[#030B18] py-24 sm:py-28 px-6 lg:px-12 text-white border-t border-[#0B2B55] relative overflow-hidden">
      
      {/* Background Radiance */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[350px] bg-[#078BFF]/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column: CTA Content (8 Cols) */}
        <div className="lg:col-span-8 space-y-6 text-left">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#08D9F2]/30 bg-[#0B2B55]/50 text-xs font-semibold text-[#08D9F2] uppercase tracking-wider">
            <Sparkles size={14} />
            <span>AI for Neuroscience Research</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Explore the Future of AI-Powered Brain Analysis
          </h2>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl font-normal leading-relaxed">
            Discover multimodal artificial intelligence for neuroscience research and Alzheimer's disease analysis.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <Link
              to="/register"
              className="inline-flex items-center gap-2.5 bg-[#08D9F2] hover:bg-[#078BFF] text-[#06152F] hover:text-white font-extrabold text-sm sm:text-base px-8 py-4 rounded-xl shadow-xl shadow-[#08D9F2]/25 hover:shadow-[#078BFF]/40 transition-all duration-200 transform hover:-translate-y-0.5"
            >
              <span>Get Started</span>
              <ArrowRight size={18} strokeWidth={2.5} />
            </Link>

            <SectionLink
              to="architecture"
              className="inline-flex items-center gap-2 bg-transparent hover:bg-white/5 text-slate-300 hover:text-white font-semibold text-sm sm:text-base px-7 py-4 rounded-xl border border-slate-600 hover:border-[#08D9F2] transition-all"
            >
              <span>View System Architecture</span>
            </SectionLink>
          </div>

        </div>

        {/* Right Column: Subtle Glowing Brain Illustration (4 Cols) */}
        <div className="lg:col-span-4 flex items-center justify-center">
          <div className="relative w-64 h-64 flex items-center justify-center">
            {/* Ambient Radial Halo */}
            <div className="absolute inset-0 rounded-full bg-[#08D9F2]/10 blur-xl pointer-events-none" />

            <svg
              viewBox="0 0 160 160"
              className="w-full h-full drop-shadow-[0_0_20px_rgba(8,217,242,0.4)]"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Outer Brain Contour */}
              <path
                d="M80 20 
                   C52 20, 32 38, 28 65 
                   C22 92, 36 115, 52 130 
                   C62 138, 72 142, 80 142 
                   C88 142, 98 138, 108 130 
                   C124 115, 138 92, 132 65 
                   C128 38, 108 20, 80 20 Z"
                fill="#0B2B55"
                stroke="#08D9F2"
                strokeWidth="1.8"
                opacity="0.85"
              />

              {/* Medial Sulcus */}
              <path d="M80 22 Q78 80 80 138" stroke="#08D9F2" strokeWidth="1.6" opacity="0.8" />

              {/* Neural Synaptic Connections */}
              <path d="M48 50 L68 70 L52 98 L72 118" stroke="#078BFF" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M112 50 L92 70 L108 98 L88 118" stroke="#078BFF" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M52 68 Q80 60 108 68" stroke="#08D9F2" strokeWidth="1.5" />
              <path d="M50 95 Q80 88 110 95" stroke="#8B5CF6" strokeWidth="1.5" />

              {/* Synaptic Nodes */}
              <circle cx="80" cy="30" r="3.5" fill="#FFFFFF" />
              <circle cx="48" cy="50" r="3" fill="#08D9F2" />
              <circle cx="112" cy="50" r="3" fill="#08D9F2" />
              <circle cx="68" cy="70" r="3.5" fill="#078BFF" />
              <circle cx="92" cy="70" r="3.5" fill="#078BFF" />
              <circle cx="52" cy="98" r="3" fill="#8B5CF6" />
              <circle cx="108" cy="98" r="3" fill="#8B5CF6" />
              <circle cx="80" cy="132" r="3.5" fill="#FFFFFF" />
            </svg>
          </div>
        </div>

      </div>

    </section>
  );
}

