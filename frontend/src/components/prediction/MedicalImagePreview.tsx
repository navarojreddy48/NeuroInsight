import {Trash2} from 'lucide-react';

interface MedicalImagePreviewProps {
  mriFile: File | null;
  petFile: File | null;
  onRemoveMri: () => void;
  onRemovePet: () => void;
}

export default function MedicalImagePreview({
  mriFile,
  petFile,
  onRemoveMri,
  onRemovePet,
}: MedicalImagePreviewProps) {
  return (
    <div className="space-y-3">
      {/* Section Header */}
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#078BFF]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
          <circle cx="9" cy="9" r="2" />
          <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
        </svg>
        <h3 className="text-sm font-extrabold text-[#0B2B55]">
          Uploaded Images (Preview)
        </h3>
      </div>

      {/* Two Preview Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        
        {/* MRI (T1) Axial Slice Card */}
        <div className="relative rounded-2xl bg-black border border-slate-800 overflow-hidden aspect-4/3 flex items-center justify-center shadow-md group">
          {/* Top Left Badge */}
          <div className="absolute top-3 left-3 z-10">
            <span className="bg-[#06152F]/90 backdrop-blur-xs text-white text-xs font-bold px-3 py-1 rounded-lg border border-slate-700 shadow-xs">
              MRI (T1)
            </span>
          </div>

          {/* Top Right Trash Button */}
          <button
            type="button"
            onClick={onRemoveMri}
            className="absolute top-3 right-3 z-10 p-1.5 rounded-lg bg-black/60 text-slate-300 hover:text-rose-400 hover:bg-black/80 transition-colors"
            title="Remove MRI Scan"
            aria-label="Remove MRI image"
          >
            <Trash2 size={16} />
          </button>

          {/* High-Contrast Realistic Grayscale Axial T1 MRI Slice */}
          <svg viewBox="0 0 100 100" className="w-full h-full p-2">
            {/* Skull Bone outline */}
            <ellipse cx="50" cy="50" rx="42" ry="46" fill="#18181B" stroke="#52525B" strokeWidth="1.6" />
            <ellipse cx="50" cy="50" rx="39" ry="43" fill="#09090B" />
            {/* Gray matter parenchymal contour */}
            <ellipse cx="50" cy="50" rx="36" ry="40" fill="#3F3F46" opacity="0.95" />
            {/* White matter tracts (bright signal on T1) */}
            <path
              d="M50 18 C30 18 24 33 24 50 C24 67 32 78 50 78 C68 78 76 67 76 50 C76 33 70 18 50 18 Z"
              fill="#71717A"
              opacity="0.9"
            />
            <path
              d="M50 24 C36 24 29 36 29 50 C29 64 36 72 50 72 C64 72 71 64 71 50 C71 36 64 24 50 24 Z"
              fill="#A1A1AA"
              opacity="0.75"
            />
            {/* Central Lateral Ventricles (Dark CSF) */}
            <path d="M47 36 C47 32 44 30 42 33 C40 36 40 45 44 49 C46 50 47 45 47 36 Z" fill="#09090B" />
            <path d="M53 36 C53 32 56 30 58 33 C60 36 60 45 56 49 C54 50 53 45 53 36 Z" fill="#09090B" />
            {/* Posterior Horns */}
            <path d="M46 54 Q42 58 44 63 Q46 61 47 56 Z" fill="#09090B" />
            <path d="M54 54 Q58 58 56 63 Q54 61 53 56 Z" fill="#09090B" />
            {/* Longitudinal Hemispheric Fissure */}
            <line x1="50" y1="12" x2="50" y2="88" stroke="#09090B" strokeWidth="1.4" />
            {/* Cortical Sulci Grooves */}
            <path d="M28 38 Q22 43 30 48" stroke="#18181B" strokeWidth="1.2" fill="none" />
            <path d="M72 38 Q78 43 70 48" stroke="#18181B" strokeWidth="1.2" fill="none" />
            <path d="M30 60 Q24 66 33 68" stroke="#18181B" strokeWidth="1.2" fill="none" />
            <path d="M70 60 Q76 66 67 68" stroke="#18181B" strokeWidth="1.2" fill="none" />
          </svg>

          {mriFile && (
            <div className="absolute bottom-2 left-3 text-[10px] text-slate-300 font-mono bg-black/70 px-2 py-0.5 rounded truncate max-w-[85%]">
              {mriFile.name}
            </div>
          )}
        </div>

        {/* PET (AV45) Axial Rainbow Heatmap Card */}
        <div className="relative rounded-2xl bg-black border border-purple-950 overflow-hidden aspect-4/3 flex items-center justify-center shadow-md group">
          {/* Top Left Badge */}
          <div className="absolute top-3 left-3 z-10">
            <span className="bg-[#06152F]/90 backdrop-blur-xs text-white text-xs font-bold px-3 py-1 rounded-lg border border-slate-700 shadow-xs">
              PET (AV45)
            </span>
          </div>

          {/* Top Right Trash Button */}
          <button
            type="button"
            onClick={onRemovePet}
            className="absolute top-3 right-3 z-10 p-1.5 rounded-lg bg-black/60 text-slate-300 hover:text-rose-400 hover:bg-black/80 transition-colors"
            title="Remove PET Scan"
            aria-label="Remove PET image"
          >
            <Trash2 size={16} />
          </button>

          {/* High-Contrast Colorful Amyloid PET Axial Colormap Slice */}
          <svg viewBox="0 0 100 100" className="w-full h-full p-2">
            <defs>
              <radialGradient id="petUptakeLeft" cx="40%" cy="42%" r="48%">
                <stop offset="0%" stopColor="#EF4444" stopOpacity="1" />
                <stop offset="35%" stopColor="#F59E0B" stopOpacity="0.95" />
                <stop offset="65%" stopColor="#10B981" stopOpacity="0.8" />
                <stop offset="90%" stopColor="#06B6D4" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="petUptakeRight" cx="60%" cy="42%" r="48%">
                <stop offset="0%" stopColor="#EF4444" stopOpacity="1" />
                <stop offset="35%" stopColor="#F59E0B" stopOpacity="0.95" />
                <stop offset="65%" stopColor="#10B981" stopOpacity="0.8" />
                <stop offset="90%" stopColor="#06B6D4" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="petPosteriorHotspot" cx="50%" cy="60%" r="40%">
                <stop offset="0%" stopColor="#F43F5E" stopOpacity="1" />
                <stop offset="40%" stopColor="#F59E0B" stopOpacity="0.9" />
                <stop offset="75%" stopColor="#10B981" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Dark background silhouette */}
            <ellipse cx="50" cy="50" rx="40" ry="44" fill="#070B1E" />
            {/* Low uptake baseline (Deep Blue / Cyan ring) */}
            <ellipse cx="50" cy="50" rx="36" ry="40" fill="#1D4ED8" opacity="0.85" />
            <ellipse cx="50" cy="50" rx="32" ry="36" fill="#06B6D4" opacity="0.8" />
            {/* Green / Yellow / Red cortical uptake */}
            <ellipse cx="36" cy="42" rx="15" ry="20" fill="url(#petUptakeLeft)" />
            <ellipse cx="64" cy="42" rx="15" ry="20" fill="url(#petUptakeRight)" />
            <ellipse cx="50" cy="60" rx="16" ry="14" fill="url(#petPosteriorHotspot)" />
            {/* Ventricles (non-specific near zero uptake) */}
            <ellipse cx="45" cy="42" rx="3.5" ry="7" fill="#070B1E" />
            <ellipse cx="55" cy="42" rx="3.5" ry="7" fill="#070B1E" />
          </svg>

          {petFile && (
            <div className="absolute bottom-2 left-3 text-[10px] text-slate-300 font-mono bg-black/70 px-2 py-0.5 rounded truncate max-w-[85%]">
              {petFile.name}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
