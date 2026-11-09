import {Layers, Sparkles} from 'lucide-react';

export default function BrainIllustration() {
  return (
    <div className="relative w-full max-w-[560px] aspect-square flex items-center justify-center select-none">
      
      {/* Background Volumetric Radiance */}
      <div className="absolute w-[440px] h-[440px] rounded-full bg-gradient-to-tr from-[#078BFF]/20 via-[#08D9F2]/10 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute w-[320px] h-[320px] rounded-full bg-[#8B5CF6]/15 blur-2xl pointer-events-none" />

      {/* Outer Orbital Grid Rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <svg viewBox="0 0 500 500" className="w-full h-full opacity-40">
          <circle cx="250" cy="250" r="230" fill="none" stroke="#0B2B55" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="250" cy="250" r="195" fill="none" stroke="#078BFF" strokeWidth="1" strokeDasharray="2 8" opacity="0.5" />
          <ellipse cx="250" cy="250" rx="240" ry="120" fill="none" stroke="#08D9F2" strokeWidth="0.8" opacity="0.3" transform="rotate(-25 250 250)" />
        </svg>
      </div>

      {/* Main 3D Anatomical Brain Graphic */}
      <div className="relative z-10 w-[90%] h-[90%] flex items-center justify-center">
        <svg
          viewBox="0 0 400 360"
          className="w-full h-full drop-shadow-[0_0_30px_rgba(8,217,242,0.35)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Volumetric Cortical Gradients */}
            <radialGradient id="corticalDeep" cx="45%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#0B2B55" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#081E40" stopOpacity="0.98" />
              <stop offset="85%" stopColor="#06152F" stopOpacity="1" />
            </radialGradient>

            <linearGradient id="neuralCyanBlue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#08D9F2" />
              <stop offset="60%" stopColor="#078BFF" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>

            <linearGradient id="purpleGlow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#08D9F2" stopOpacity="0.4" />
            </linearGradient>

            <radialGradient id="synapseNodeGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="40%" stopColor="#08D9F2" />
              <stop offset="100%" stopColor="#08D9F2" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* 1. ANATOMICAL CEREBRAL CORTEX CONTOURS (VOLUMETRIC BASE) */}
          {/* Frontal, Parietal, Occipital, Temporal Lobes Base Mask */}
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
            fill="url(#corticalDeep)"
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

          {/* Longitudinal Cerebral Fissure (Medial Dividing Sulcus) */}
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

          {/* 2. CORTICAL SULCI & GYRI CONVOLUTIONS (DETAILED ANATOMICAL FOLDS) */}
          {/* Frontal Sulci (Superior & Inferior) */}
          <path d="M140 85 C125 105, 140 130, 120 150 C110 160, 95 165, 85 160" stroke="#0B2B55" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M260 85 C275 105, 260 130, 280 150 C290 160, 305 165, 315 160" stroke="#0B2B55" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M165 70 C155 95, 175 120, 155 145" stroke="#078BFF" strokeWidth="1.5" opacity="0.6" strokeLinecap="round" />
          <path d="M235 70 C245 95, 225 120, 245 145" stroke="#078BFF" strokeWidth="1.5" opacity="0.6" strokeLinecap="round" />

          {/* Central & Precentral Sulci */}
          <path d="M120 120 C145 135, 160 165, 140 190 C125 210, 105 215, 95 230" stroke="#0B2B55" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M280 120 C255 135, 240 165, 260 190 C275 210, 295 215, 305 230" stroke="#0B2B55" strokeWidth="2.2" strokeLinecap="round" />

          {/* Lateral Sulcus (Sylvian Fissure) & Temporal Convolutions */}
          <path d="M85 185 C110 180, 135 205, 150 225 C145 245, 120 255, 110 265" stroke="#078BFF" strokeWidth="1.8" opacity="0.75" strokeLinecap="round" />
          <path d="M315 185 C290 180, 265 205, 250 225 C255 245, 280 255, 290 265" stroke="#078BFF" strokeWidth="1.8" opacity="0.75" strokeLinecap="round" />

          {/* Parieto-Occipital & Cingulate Sulcus Waves */}
          <path d="M165 210 C185 225, 180 265, 160 285" stroke="#8B5CF6" strokeWidth="1.6" opacity="0.8" strokeLinecap="round" />
          <path d="M235 210 C215 225, 220 265, 240 285" stroke="#8B5CF6" strokeWidth="1.6" opacity="0.8" strokeLinecap="round" />

          {/* Subtle Cerebellar Foliations at base */}
          <path d="M145 275 C165 278, 180 285, 190 295" stroke="#0B2B55" strokeWidth="2" strokeLinecap="round" />
          <path d="M255 275 C235 278, 220 285, 210 295" stroke="#0B2B55" strokeWidth="2" strokeLinecap="round" />

          {/* 3. NEURAL NETWORK FIBERS & SYNAPTIC CONNECTIONS (TRACTOGRAPHY) */}
          {/* Main Association Neural Tracts */}
          <path d="M130 90 L170 135 L145 190 L185 230 L160 280" stroke="url(#neuralCyanBlue)" strokeWidth="1.6" opacity="0.9" strokeLinecap="round" />
          <path d="M270 90 L230 135 L255 190 L215 230 L240 280" stroke="url(#neuralCyanBlue)" strokeWidth="1.6" opacity="0.9" strokeLinecap="round" />

          {/* Commissural Trans-Hemispheric Fibers (Corpus Callosum Simulation) */}
          <path d="M140 145 Q200 130 260 145" stroke="#08D9F2" strokeWidth="2" opacity="0.85" />
          <path d="M135 180 Q200 165 265 180" stroke="#08D9F2" strokeWidth="2.2" opacity="0.9" />
          <path d="M150 215 Q200 200 250 215" stroke="#078BFF" strokeWidth="1.8" opacity="0.85" />
          <path d="M160 250 Q200 240 240 250" stroke="#8B5CF6" strokeWidth="1.5" opacity="0.8" />

          {/* Frontal Radiation Synaptic Strands */}
          <path d="M155 75 L180 110 L200 70 L220 110 L245 75" stroke="#08D9F2" strokeWidth="1.2" opacity="0.75" />
          <path d="M110 130 L140 145 L105 175 L145 190 L115 225" stroke="#078BFF" strokeWidth="1.2" opacity="0.7" />
          <path d="M290 130 L260 145 L295 175 L255 190 L285 225" stroke="#078BFF" strokeWidth="1.2" opacity="0.7" />

          {/* Amyloid Tracer Metabolic Highlight Region (Precuneus/Posterior Cingulate) */}
          <circle cx="200" cy="195" r="32" fill="url(#purpleGlow)" opacity="0.45" filter="blur(10px)" />
          <circle cx="165" cy="225" r="24" fill="#8B5CF6" opacity="0.35" filter="blur(8px)" />
          <circle cx="235" cy="225" r="24" fill="#8B5CF6" opacity="0.35" filter="blur(8px)" />

          {/* 4. GLOWING SYNAPTIC TERMINAL NODES (CYAN & ELECTRIC BLUE) */}
          {/* Superior / Frontal Nodes */}
          <circle cx="200" cy="70" r="4.5" fill="#FFFFFF" className="glow-cyan" />
          <circle cx="155" cy="75" r="3.5" fill="#08D9F2" />
          <circle cx="245" cy="75" r="3.5" fill="#08D9F2" />
          <circle cx="130" cy="90" r="4" fill="#078BFF" />
          <circle cx="270" cy="90" r="4" fill="#078BFF" />

          {/* Central / Cortical Nodes */}
          <circle cx="180" cy="110" r="3" fill="#08D9F2" />
          <circle cx="220" cy="110" r="3" fill="#08D9F2" />
          <circle cx="170" cy="135" r="4" fill="#FFFFFF" className="glow-cyan" />
          <circle cx="230" cy="135" r="4" fill="#FFFFFF" className="glow-cyan" />
          <circle cx="140" cy="145" r="3.5" fill="#08D9F2" />
          <circle cx="260" cy="145" r="3.5" fill="#08D9F2" />

          {/* Medial Core Synaptic Hubs */}
          <circle cx="200" cy="165" r="5" fill="#08D9F2" className="glow-cyan" />
          <circle cx="145" cy="190" r="4" fill="#078BFF" />
          <circle cx="255" cy="190" r="4" fill="#078BFF" />
          <circle cx="185" cy="195" r="3.5" fill="#8B5CF6" />
          <circle cx="215" cy="195" r="3.5" fill="#8B5CF6" />

          {/* Posterior & Temporal Hubs */}
          <circle cx="115" cy="225" r="3" fill="#08D9F2" />
          <circle cx="285" cy="225" r="3" fill="#08D9F2" />
          <circle cx="185" cy="230" r="4" fill="#8B5CF6" />
          <circle cx="215" cy="230" r="4" fill="#8B5CF6" />
          <circle cx="160" cy="280" r="3.5" fill="#078BFF" />
          <circle cx="240" cy="280" r="3.5" fill="#078BFF" />
          <circle cx="200" cy="305" r="4.5" fill="#FFFFFF" className="glow-cyan" />

          {/* Synapse Micro Sparks */}
          <circle cx="105" cy="175" r="2" fill="#FFFFFF" opacity="0.9" />
          <circle cx="295" cy="175" r="2" fill="#FFFFFF" opacity="0.9" />
          <circle cx="120" cy="150" r="2" fill="#08D9F2" opacity="0.8" />
          <circle cx="280" cy="150" r="2" fill="#08D9F2" opacity="0.8" />
        </svg>
      </div>

      {/* FLOATING PANEL 1: MULTIMODAL AI (TOP LEFT) */}
      <div className="absolute top-6 -left-4 sm:left-0 z-20 glass-navy rounded-2xl p-3.5 sm:p-4 shadow-xl shadow-[#06152F]/60 flex items-center gap-3 transition-transform duration-300 hover:scale-105">
        <div className="w-10 h-10 rounded-xl bg-[#078BFF]/20 border border-[#078BFF]/50 flex items-center justify-center text-[#08D9F2]">
          <Layers size={20} strokeWidth={2} />
        </div>
        <div>
          <div className="text-[10px] font-bold text-[#08D9F2] uppercase tracking-wider">
            Multimodal AI
          </div>
          <div className="text-xs font-bold text-white tracking-tight">
            MRI + PET + Clinical Data
          </div>
        </div>
      </div>

      {/* FLOATING PANEL 2: EXPLAINABLE AI (BOTTOM RIGHT) */}
      <div className="absolute bottom-8 -right-4 sm:right-0 z-20 glass-navy rounded-2xl p-3.5 sm:p-4 shadow-xl shadow-[#06152F]/60 flex items-center gap-3 transition-transform duration-300 hover:scale-105">
        <div className="w-10 h-10 rounded-xl bg-[#8B5CF6]/20 border border-[#8B5CF6]/50 flex items-center justify-center text-[#A855F7]">
          <Sparkles size={20} strokeWidth={2} />
        </div>
        <div>
          <div className="text-[10px] font-bold text-[#A855F7] uppercase tracking-wider">
            Explainable AI
          </div>
          <div className="text-xs font-bold text-white tracking-tight">
            Grad-CAM + SHAP
          </div>
        </div>
      </div>

    </div>
  );
}

