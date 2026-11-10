interface PredictionHeaderProps {
  engineReady?: boolean;
  engineChecking?: boolean;
}

export default function PredictionHeader({}: PredictionHeaderProps) {
  return (
    <div className="relative bg-gradient-to-r from-[#06152F] via-[#092B5A] to-[#0A3D7A] rounded-2xl p-6 sm:p-8 text-white shadow-md overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6 border border-[#0B2B55]">
      {/* Background Neural Waves / Particle Glow */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#08D9F2_1.5px,transparent_1.5px)] [background-size:20px_20px]" />
      <div className="absolute -right-10 top-0 bottom-0 w-96 bg-gradient-to-l from-[#08D9F2]/25 via-[#078BFF]/20 to-transparent pointer-events-none blur-2xl" />

      {/* Left: Title & Subtitle */}
      <div className="relative z-10 space-y-2 max-w-2xl">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
          Brain Analysis &amp; Prediction
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
          Upload brain MRI and PET images (with optional clinical data) to get AI-powered Alzheimer's disease prediction and analysis.
        </p>
      </div>

      {/* Right: 3D Glowing Brain with Profile Head Silhouette and Neural Network Waves */}
      <div className="relative z-10 shrink-0 w-64 h-24 hidden md:flex items-center justify-end">
        <svg viewBox="0 0 240 90" className="w-full h-full drop-shadow-[0_0_18px_rgba(8,217,242,0.6)]" fill="none">
          <defs>
            <radialGradient id="headBrainGlow" cx="42%" cy="45%" r="45%">
              <stop offset="0%" stopColor="#FFAA00" stopOpacity="0.95" />
              <stop offset="30%" stopColor="#FF4400" stopOpacity="0.85" />
              <stop offset="65%" stopColor="#078BFF" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#06152F" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="neuralWave" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#08D9F2" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#078BFF" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#0A3D7A" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Glowing Neural Wave lines radiating right */}
          <path d="M120 40 Q150 15 190 35 T240 30" stroke="url(#neuralWave)" strokeWidth="2" fill="none" opacity="0.8" />
          <path d="M120 50 Q160 70 200 45 T240 55" stroke="url(#neuralWave)" strokeWidth="1.5" strokeDasharray="4 3" fill="none" opacity="0.6" />
          <path d="M115 58 Q145 80 185 65 T240 70" stroke="#08D9F2" strokeWidth="1" strokeDasharray="2 3" fill="none" opacity="0.4" />

          {/* Profile Head Silhouette Outer Outline */}
          <path
            d="M50 78 C45 74 40 68 38 60 C36 52 35 45 42 32 C48 20 60 14 76 14 C94 14 108 22 112 36 C115 44 114 54 108 62 C104 68 100 74 98 80"
            stroke="#08D9F2"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.85"
          />

          {/* Glowing Brain Inside Head */}
          <path
            d="M62 25 C52 25 45 32 45 42 C45 52 50 58 56 62 C60 65 65 66 70 66 C78 66 85 62 90 58 C96 52 100 44 98 36 C96 28 88 25 78 25 Z"
            fill="url(#headBrainGlow)"
          />

          {/* Cortical Folds & Synaptic Nodes */}
          <path d="M52 38 Q65 44 75 35 T92 42" stroke="#FFFFFF" strokeWidth="1.4" opacity="0.9" fill="none" />
          <path d="M56 48 Q68 55 80 46 T95 52" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.8" fill="none" />
          
          <circle cx="60" cy="34" r="2.5" fill="#FFFFFF" />
          <circle cx="75" cy="38" r="3" fill="#FFAA00" />
          <circle cx="86" cy="35" r="2" fill="#08D9F2" />
          <circle cx="68" cy="48" r="2.5" fill="#FFFFFF" />
          <circle cx="82" cy="50" r="2" fill="#FFAA00" />
          <circle cx="92" cy="44" r="2" fill="#08D9F2" />

          {/* Synaptic particles on waves */}
          <circle cx="150" cy="27" r="1.5" fill="#08D9F2" />
          <circle cx="175" cy="36" r="2" fill="#08D9F2" />
          <circle cx="205" cy="44" r="1.5" fill="#FFFFFF" />
          <circle cx="225" cy="53" r="2" fill="#08D9F2" />
        </svg>
      </div>
    </div>
  );
}
