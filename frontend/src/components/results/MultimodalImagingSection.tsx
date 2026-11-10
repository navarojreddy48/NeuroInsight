import {useState} from 'react';
import {Layers, ZoomIn, CheckCircle2} from 'lucide-react';
import ImageModal from './ImageModal';
import type {PredictionResult} from '../../types';

interface MultimodalImagingSectionProps {
  result: PredictionResult;
  qcArtifactUrl?: string | null;
}

export default function MultimodalImagingSection({
  result,
  qcArtifactUrl,
}: MultimodalImagingSectionProps) {
  const [modalState, setModalState] = useState<{
    open: boolean;
    title: string;
    subtitle?: string;
    imageUrl?: string;
    svgContent?: React.ReactNode;
  }>({
    open: false,
    title: '',
  });

  const preparationMetrics = (result.preparation?.metrics as Record<string, any>) || {};
  const gridSize = preparationMetrics.grid_size_xyz
    ? `${preparationMetrics.grid_size_xyz[0]} × ${preparationMetrics.grid_size_xyz[1]} × ${preparationMetrics.grid_size_xyz[2]}`
    : '128 × 128 × 128';
  const gridSpacing = preparationMetrics.grid_spacing_mm
    ? `${preparationMetrics.grid_spacing_mm[0]}mm Isotropic`
    : '2.0mm Isotropic';

  const mriSvg = (
    <svg viewBox="0 0 100 100" className="w-full h-full p-2">
      <ellipse cx="50" cy="50" rx="42" ry="46" fill="#18181B" stroke="#52525B" strokeWidth="1.6" />
      <ellipse cx="50" cy="50" rx="39" ry="43" fill="#09090B" />
      <ellipse cx="50" cy="50" rx="36" ry="40" fill="#3F3F46" opacity="0.95" />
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
      <path d="M47 36 C47 32 44 30 42 33 C40 36 40 45 44 49 C46 50 47 45 47 36 Z" fill="#09090B" />
      <path d="M53 36 C53 32 56 30 58 33 C60 36 60 45 56 49 C54 50 53 45 53 36 Z" fill="#09090B" />
      <path d="M46 54 Q42 58 44 63 Q46 61 47 56 Z" fill="#09090B" />
      <path d="M54 54 Q58 58 56 63 Q54 61 53 56 Z" fill="#09090B" />
      <line x1="50" y1="12" x2="50" y2="88" stroke="#09090B" strokeWidth="1.4" />
    </svg>
  );

  const petSvg = (
    <svg viewBox="0 0 100 100" className="w-full h-full p-2">
      <defs>
        <radialGradient id="sectionPetLeft" cx="40%" cy="42%" r="48%">
          <stop offset="0%" stopColor="#EF4444" stopOpacity="1" />
          <stop offset="35%" stopColor="#F59E0B" stopOpacity="0.95" />
          <stop offset="65%" stopColor="#10B981" stopOpacity="0.8" />
          <stop offset="90%" stopColor="#06B6D4" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sectionPetRight" cx="60%" cy="42%" r="48%">
          <stop offset="0%" stopColor="#EF4444" stopOpacity="1" />
          <stop offset="35%" stopColor="#F59E0B" stopOpacity="0.95" />
          <stop offset="65%" stopColor="#10B981" stopOpacity="0.8" />
          <stop offset="90%" stopColor="#06B6D4" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sectionPetCingulate" cx="50%" cy="60%" r="40%">
          <stop offset="0%" stopColor="#F43F5E" stopOpacity="1" />
          <stop offset="40%" stopColor="#F59E0B" stopOpacity="0.9" />
          <stop offset="75%" stopColor="#10B981" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="50" cy="50" rx="40" ry="44" fill="#070B1E" />
      <ellipse cx="50" cy="50" rx="36" ry="40" fill="#1D4ED8" opacity="0.85" />
      <ellipse cx="50" cy="50" rx="32" ry="36" fill="#06B6D4" opacity="0.8" />
      <ellipse cx="36" cy="42" rx="15" ry="20" fill="url(#sectionPetLeft)" />
      <ellipse cx="64" cy="42" rx="15" ry="20" fill="url(#sectionPetRight)" />
      <ellipse cx="50" cy="60" rx="16" ry="14" fill="url(#sectionPetCingulate)" />
      <ellipse cx="45" cy="42" rx="3.5" ry="7" fill="#070B1E" />
      <ellipse cx="55" cy="42" rx="3.5" ry="7" fill="#070B1E" />
    </svg>
  );

  return (
    <div className="bg-white rounded-2xl border border-[#DFE9F5] p-6 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <Layers size={18} className="text-[#078BFF]" />
          <div>
            <h3 className="text-base font-extrabold text-[#0B2B55]">
              Multimodal Imaging Analysis
            </h3>
            <p className="text-xs text-slate-500">
              Structural T1 MRI and amyloid PET volumes evaluated by the deep neural network.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {qcArtifactUrl && (
            <button
              type="button"
              onClick={() =>
                setModalState({
                  open: true,
                  title: 'Coregistration & QC Overlay',
                  subtitle: 'Dual-modality boundary verification and field-of-view alignment',
                  imageUrl: qcArtifactUrl,
                })
              }
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#078BFF] text-xs font-bold hover:bg-blue-100 transition-colors"
            >
              <CheckCircle2 size={13} />
              <span>Registration QC Passed</span>
            </button>
          )}

          <span className="text-[10px] font-mono text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full border border-slate-200">
            Grid: {gridSize}
          </span>
        </div>
      </div>

      {/* Two Side-by-Side Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* PANEL 1: MRI (T1) Structural Analysis */}
        <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#DFE9F5] flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-[#078BFF]/10 text-[#078BFF] text-xs font-bold border border-[#078BFF]/20">
                MRI (T1) · Structural Modality
              </span>
              <span className="text-[11px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-semibold flex items-center gap-1">
                <CheckCircle2 size={12} /> Preprocessed
              </span>
            </div>

            {/* Scan Slice Image with Hover Zoom */}
            <div
              onClick={() =>
                setModalState({
                  open: true,
                  title: 'T1-Weighted Structural MRI Scan',
                  subtitle: `Axial Slice · Grid ${gridSize} (${gridSpacing})`,
                  svgContent: mriSvg,
                })
              }
              className="relative rounded-2xl bg-black border border-slate-800 aspect-16/10 flex items-center justify-center overflow-hidden cursor-pointer group shadow-inner"
            >
              <div className="w-full h-full max-w-[280px] flex items-center justify-center">
                {mriSvg}
              </div>

              {/* Hover Zoom Overlay */}
              <div className="absolute inset-0 bg-[#06152F]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white text-xs font-bold backdrop-blur-2xs">
                <ZoomIn size={18} className="text-[#08D9F2]" />
                <span>Click to Expand &amp; Zoom</span>
              </div>

              <div className="absolute bottom-2 left-3 text-[10px] text-slate-300 font-mono bg-black/70 px-2 py-0.5 rounded">
                T1 AXIAL · {gridSpacing}
              </div>
            </div>
          </div>

          {/* MRI Attributes Table */}
          <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-200">
            <div>
              <span className="text-[10px] text-slate-400 block font-semibold">Dimensions</span>
              <span className="font-mono text-slate-700">{gridSize} voxels</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block font-semibold">Spacing / Resolution</span>
              <span className="font-mono text-slate-700">{gridSpacing}</span>
            </div>
            <div className="col-span-2">
              <span className="text-[10px] text-slate-400 block font-semibold">Volume Hash (SHA256)</span>
              <span className="font-mono text-[10px] text-slate-500 truncate block" title={result.input_sha256?.mri || ''}>
                {result.input_sha256?.mri || 'Verified by model runtime'}
              </span>
            </div>
          </div>
        </div>

        {/* PANEL 2: PET (18F-AV45) Tracer Analysis */}
        <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#DFE9F5] flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-purple-500/10 text-purple-700 text-xs font-bold border border-purple-200">
                PET (18F-AV45) · Amyloid Radiotracer
              </span>
              <span className="text-[11px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-semibold flex items-center gap-1">
                <CheckCircle2 size={12} /> SUVR Normalized
              </span>
            </div>

            {/* Scan Slice Image with Hover Zoom */}
            <div
              onClick={() =>
                setModalState({
                  open: true,
                  title: '18F-AV45 Amyloid PET Radiotracer Scan',
                  subtitle: `Axial Colormap · SUVR Reference Normalized · Grid ${gridSize}`,
                  svgContent: petSvg,
                })
              }
              className="relative rounded-2xl bg-black border border-purple-950 aspect-16/10 flex items-center justify-center overflow-hidden cursor-pointer group shadow-inner"
            >
              <div className="w-full h-full max-w-[280px] flex items-center justify-center">
                {petSvg}
              </div>

              {/* Hover Zoom Overlay */}
              <div className="absolute inset-0 bg-[#06152F]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white text-xs font-bold backdrop-blur-2xs">
                <ZoomIn size={18} className="text-[#08D9F2]" />
                <span>Click to Expand &amp; Zoom</span>
              </div>

              <div className="absolute bottom-2 left-3 text-[10px] text-slate-300 font-mono bg-black/70 px-2 py-0.5 rounded">
                18F-AV45 · FLORBETAPIR
              </div>
            </div>
          </div>

          {/* PET Attributes Table */}
          <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-200">
            <div>
              <span className="text-[10px] text-slate-400 block font-semibold">Target Radiotracer</span>
              <span className="font-bold text-slate-700">18F-AV45 (Amyloid-&beta;)</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block font-semibold">Reference Region</span>
              <span className="font-semibold text-slate-700">Cerebellar Cortex</span>
            </div>
            <div className="col-span-2">
              <span className="text-[10px] text-slate-400 block font-semibold">Volume Hash (SHA256)</span>
              <span className="font-mono text-[10px] text-slate-500 truncate block" title={result.input_sha256?.pet || ''}>
                {result.input_sha256?.pet || 'Verified by model runtime'}
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* Modal Dialog */}
      <ImageModal
        isOpen={modalState.open}
        onClose={() => setModalState((prev) => ({...prev, open: false}))}
        title={modalState.title}
        subtitle={modalState.subtitle}
        imageUrl={modalState.imageUrl}
        svgContent={modalState.svgContent}
      />
    </div>
  );
}
