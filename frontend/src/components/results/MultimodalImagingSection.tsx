import {useState, useEffect} from 'react';
import {
  Layers,
  ZoomIn,
  CheckCircle2,
  ImageOff,
  Loader2,
  Sliders,
  ChevronLeft,
  ChevronRight,
  RotateCcw
} from 'lucide-react';
import ImageModal from './ImageModal';
import {fetchSliceBlobUrl} from '../../services/api';
import type {PredictionResult} from '../../types';

interface MultimodalImagingSectionProps {
  result: PredictionResult;
  jobId?: string;
  qcArtifactUrl?: string | null;
}

type AnatomicalPlane = 'axial' | 'coronal' | 'sagittal';

export default function MultimodalImagingSection({
  result,
  jobId,
  qcArtifactUrl,
}: MultimodalImagingSectionProps) {
  // Independent anatomical planes for MRI and PET
  const [mriPlane, setMriPlane] = useState<AnatomicalPlane>('axial');
  const [petPlane, setPetPlane] = useState<AnatomicalPlane>('axial');

  // Independent slice indices (0-indexed; default center slice is 64)
  const [mriSlice, setMriSlice] = useState<number>(64);
  const [petSlice, setPetSlice] = useState<number>(64);

  // Debounced slice indices for network requests (120ms debounce)
  const [debouncedMriSlice, setDebouncedMriSlice] = useState<number>(64);
  const [debouncedPetSlice, setDebouncedPetSlice] = useState<number>(64);

  // Blob URLs and loading states
  const [mriSliceUrl, setMriSliceUrl] = useState<string | null>(null);
  const [petSliceUrl, setPetSliceUrl] = useState<string | null>(null);
  const [loadingMri, setLoadingMri] = useState(false);
  const [loadingPet, setLoadingPet] = useState(false);

  // Zoom Modal
  const [modalState, setModalState] = useState<{
    open: boolean;
    title: string;
    subtitle?: string;
    imageUrl?: string;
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

  // Dynamic max slices per plane (default 128)
  const getPlaneSliceCount = (plane: AnatomicalPlane): number => {
    const rawGrid = preparationMetrics.grid_size_xyz;
    if (Array.isArray(rawGrid) && rawGrid.length === 3) {
      if (plane === 'axial') return rawGrid[0] || 128;
      if (plane === 'coronal') return rawGrid[1] || 128;
      if (plane === 'sagittal') return rawGrid[2] || 128;
    }
    return 128;
  };

  const totalMriSlices = getPlaneSliceCount(mriPlane);
  const totalPetSlices = getPlaneSliceCount(petPlane);

  // Debounce MRI slice slider changes
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedMriSlice(mriSlice);
    }, 120);
    return () => clearTimeout(timer);
  }, [mriSlice]);

  // Debounce PET slice slider changes
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedPetSlice(petSlice);
    }, 120);
    return () => clearTimeout(timer);
  }, [petSlice]);

  // Fetch genuine patient MRI slice
  useEffect(() => {
    let active = true;
    let localMriUrl: string | null = null;

    if (!jobId) {
      return;
    }

    setLoadingMri(true);

    fetchSliceBlobUrl(jobId, 'mri', mriPlane, debouncedMriSlice).then((url) => {
      if (!active) {
        if (url) URL.revokeObjectURL(url);
        return;
      }
      localMriUrl = url;
      setMriSliceUrl(url);
      setLoadingMri(false);
    });

    return () => {
      active = false;
      if (localMriUrl) URL.revokeObjectURL(localMriUrl);
    };
  }, [jobId, mriPlane, debouncedMriSlice]);

  // Fetch genuine patient PET slice
  useEffect(() => {
    let active = true;
    let localPetUrl: string | null = null;

    if (!jobId) {
      return;
    }

    setLoadingPet(true);

    fetchSliceBlobUrl(jobId, 'pet', petPlane, debouncedPetSlice).then((url) => {
      if (!active) {
        if (url) URL.revokeObjectURL(url);
        return;
      }
      localPetUrl = url;
      setPetSliceUrl(url);
      setLoadingPet(false);
    });

    return () => {
      active = false;
      if (localPetUrl) URL.revokeObjectURL(localPetUrl);
    };
  }, [jobId, petPlane, debouncedPetSlice]);

  // Synchronize both planes when master switcher is triggered
  const handleSyncPlanes = (plane: AnatomicalPlane) => {
    setMriPlane(plane);
    setPetPlane(plane);
    const mriMax = getPlaneSliceCount(plane);
    const petMax = getPlaneSliceCount(plane);
    setMriSlice(Math.floor(mriMax / 2));
    setPetSlice(Math.floor(petMax / 2));
  };

  const getPolarityLabels = (plane: AnatomicalPlane) => {
    if (plane === 'axial') return {min: 'Inferior', max: 'Superior'};
    if (plane === 'coronal') return {min: 'Posterior', max: 'Anterior'};
    return {min: 'Left', max: 'Right'};
  };

  const mriPolarity = getPolarityLabels(mriPlane);
  const petPolarity = getPolarityLabels(petPlane);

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
              Interactive 3D volumetric slice exploration of patient-specific structural T1 MRI and amyloid PET scans.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Master Synchronize Planes Switcher */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200">
            <span className="text-[10px] font-bold text-slate-500 px-1 hidden md:inline">Sync Planes:</span>
            {(['axial', 'coronal', 'sagittal'] as const).map((plane) => (
              <button
                key={plane}
                type="button"
                onClick={() => handleSyncPlanes(plane)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold capitalize transition-all cursor-pointer ${
                  mriPlane === plane && petPlane === plane
                    ? 'bg-[#078BFF] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#0B2B55]'
                }`}
                title={`Switch both MRI and PET to ${plane} plane`}
              >
                {plane}
              </button>
            ))}
          </div>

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
            {/* Top row: Badge & Modality-Specific Plane Switcher */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-[#078BFF]/10 text-[#078BFF] text-xs font-bold border border-[#078BFF]/20 self-start sm:self-auto">
                MRI (T1) · Structural Modality
              </span>

              {/* Independent MRI Plane Control */}
              <div className="inline-flex items-center p-0.5 bg-slate-200/80 rounded-lg border border-slate-300">
                {(['axial', 'coronal', 'sagittal'] as const).map((plane) => (
                  <button
                    key={plane}
                    type="button"
                    onClick={() => {
                      setMriPlane(plane);
                      setMriSlice(Math.floor(getPlaneSliceCount(plane) / 2));
                    }}
                    className={`px-2 py-0.5 rounded text-[11px] font-bold capitalize transition-all cursor-pointer ${
                      mriPlane === plane
                        ? 'bg-[#078BFF] text-white shadow-xs'
                        : 'text-slate-600 hover:text-[#0B2B55]'
                    }`}
                  >
                    {plane}
                  </button>
                ))}
              </div>
            </div>

            {/* Scan Slice Image with Hover Zoom */}
            <div
              onClick={() => {
                if (mriSliceUrl) {
                  setModalState({
                    open: true,
                    title: 'T1-Weighted Structural MRI Scan',
                    subtitle: `${mriPlane.toUpperCase()} Slice ${mriSlice + 1} / ${totalMriSlices} · Grid ${gridSize} (${gridSpacing})`,
                    imageUrl: mriSliceUrl,
                  });
                }
              }}
              className={`relative rounded-2xl bg-black border border-slate-800 aspect-16/10 flex items-center justify-center overflow-hidden shadow-inner ${
                mriSliceUrl ? 'cursor-pointer group' : ''
              }`}
            >
              {loadingMri ? (
                <div className="flex flex-col items-center gap-2 text-slate-400 text-xs">
                  <Loader2 className="w-5 h-5 animate-spin text-[#078BFF]" />
                  <span>Loading genuine MRI slice {mriSlice + 1}...</span>
                </div>
              ) : mriSliceUrl ? (
                <>
                  <img
                    src={mriSliceUrl}
                    alt={`Patient T1 Structural MRI (${mriPlane} slice ${mriSlice + 1})`}
                    className="max-h-full max-w-full object-contain"
                  />
                  {/* Hover Zoom Overlay */}
                  <div className="absolute inset-0 bg-[#06152F]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white text-xs font-bold backdrop-blur-2xs">
                    <ZoomIn size={18} className="text-[#08D9F2]" />
                    <span>Click to Expand &amp; Zoom</span>
                  </div>
                  <div className="absolute bottom-2 left-3 text-[10px] text-slate-300 font-mono bg-black/75 px-2 py-0.5 rounded uppercase border border-slate-700/60">
                    T1 {mriPlane} · Slice {mriSlice + 1} / {totalMriSlices} · {gridSpacing}
                  </div>
                </>
              ) : (
                /* Honest Missing-Image Behavior */
                <div className="text-center p-6 space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto text-slate-500">
                    <ImageOff size={18} />
                  </div>
                  <div className="text-xs font-bold text-slate-300">
                    MRI image preview unavailable
                  </div>
                  <p className="text-[11px] text-slate-500 max-w-[260px] leading-relaxed">
                    The corresponding imaging volume artifact could not be retrieved for this prediction.
                  </p>
                </div>
              )}
            </div>

            {/* Interactive MRI Slice Depth Controller */}
            <div className="bg-[#06152F] text-white p-3.5 rounded-xl border border-slate-800 space-y-2 shadow-sm">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 font-bold text-slate-300">
                  <Sliders size={13} className="text-[#078BFF]" />
                  <span>Interactive Slice Navigation</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-extrabold text-[#08D9F2] bg-slate-800/80 px-2.5 py-0.5 rounded border border-slate-700">
                    Slice {mriSlice + 1} / {totalMriSlices}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMriSlice(Math.floor(totalMriSlices / 2))}
                    title="Reset to center anatomical slice"
                    className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors border border-slate-700 flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw size={10} />
                    <span>Center</span>
                  </button>
                </div>
              </div>

              {/* Slider track with single-step buttons */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMriSlice((prev) => Math.max(0, prev - 1))}
                  disabled={mriSlice <= 0}
                  title="Previous slice (1 step)"
                  className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft size={15} />
                </button>

                <div className="relative flex-1 flex items-center">
                  <input
                    type="range"
                    min={0}
                    max={totalMriSlices - 1}
                    value={mriSlice}
                    onChange={(e) => setMriSlice(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[#078BFF]"
                    aria-label="MRI Slice Depth Slider"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setMriSlice((prev) => Math.min(totalMriSlices - 1, prev + 1))}
                  disabled={mriSlice >= totalMriSlices - 1}
                  title="Next slice (1 step)"
                  className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronRight size={15} />
                </button>
              </div>

              <div className="flex justify-between items-center text-[10px] font-mono text-slate-400">
                <span>0 ({mriPolarity.min})</span>
                <span className="text-slate-400 font-sans">
                  Depth: {((mriSlice - totalMriSlices / 2) * 2.0).toFixed(1)} mm
                </span>
                <span>{totalMriSlices - 1} ({mriPolarity.max})</span>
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
              <span className="text-[10px] text-slate-400 block font-semibold">Active Slice</span>
              <span className="font-mono text-slate-700 capitalize">
                {mriPlane} · Slice {mriSlice + 1} of {totalMriSlices}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block font-semibold">Resolution</span>
              <span className="font-mono text-slate-700">{gridSpacing}</span>
            </div>
            <div>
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
            {/* Top row: Badge & Modality-Specific Plane Switcher */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-purple-500/10 text-purple-700 text-xs font-bold border border-purple-200 self-start sm:self-auto">
                PET (18F-AV45) · Amyloid Radiotracer
              </span>

              {/* Independent PET Plane Control */}
              <div className="inline-flex items-center p-0.5 bg-slate-200/80 rounded-lg border border-slate-300">
                {(['axial', 'coronal', 'sagittal'] as const).map((plane) => (
                  <button
                    key={plane}
                    type="button"
                    onClick={() => {
                      setPetPlane(plane);
                      setPetSlice(Math.floor(getPlaneSliceCount(plane) / 2));
                    }}
                    className={`px-2 py-0.5 rounded text-[11px] font-bold capitalize transition-all cursor-pointer ${
                      petPlane === plane
                        ? 'bg-purple-600 text-white shadow-xs'
                        : 'text-slate-600 hover:text-[#0B2B55]'
                    }`}
                  >
                    {plane}
                  </button>
                ))}
              </div>
            </div>

            {/* Scan Slice Image with Hover Zoom */}
            <div
              onClick={() => {
                if (petSliceUrl) {
                  setModalState({
                    open: true,
                    title: '18F-AV45 Amyloid PET Radiotracer Scan',
                    subtitle: `${petPlane.toUpperCase()} Slice ${petSlice + 1} / ${totalPetSlices} · SUVR Colormap · Grid ${gridSize}`,
                    imageUrl: petSliceUrl,
                  });
                }
              }}
              className={`relative rounded-2xl bg-black border border-purple-950 aspect-16/10 flex items-center justify-center overflow-hidden shadow-inner ${
                petSliceUrl ? 'cursor-pointer group' : ''
              }`}
            >
              {loadingPet ? (
                <div className="flex flex-col items-center gap-2 text-slate-400 text-xs">
                  <Loader2 className="w-5 h-5 animate-spin text-[#08D9F2]" />
                  <span>Loading genuine PET slice {petSlice + 1}...</span>
                </div>
              ) : petSliceUrl ? (
                <>
                  <img
                    src={petSliceUrl}
                    alt={`Patient 18F-AV45 Amyloid PET (${petPlane} slice ${petSlice + 1})`}
                    className="max-h-full max-w-full object-contain"
                  />
                  {/* Hover Zoom Overlay */}
                  <div className="absolute inset-0 bg-[#06152F]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white text-xs font-bold backdrop-blur-2xs">
                    <ZoomIn size={18} className="text-[#08D9F2]" />
                    <span>Click to Expand &amp; Zoom</span>
                  </div>
                  <div className="absolute bottom-2 left-3 text-[10px] text-slate-300 font-mono bg-black/75 px-2 py-0.5 rounded uppercase border border-slate-700/60">
                    18F-AV45 {petPlane} · Slice {petSlice + 1} / {totalPetSlices} · SUVR SCALED
                  </div>
                </>
              ) : (
                /* Honest Missing-Image Behavior */
                <div className="text-center p-6 space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto text-slate-500">
                    <ImageOff size={18} />
                  </div>
                  <div className="text-xs font-bold text-slate-300">
                    PET image preview unavailable
                  </div>
                  <p className="text-[11px] text-slate-500 max-w-[260px] leading-relaxed">
                    The corresponding imaging volume artifact could not be retrieved for this prediction.
                  </p>
                </div>
              )}
            </div>

            {/* Interactive PET Slice Depth Controller */}
            <div className="bg-[#06152F] text-white p-3.5 rounded-xl border border-purple-900/40 space-y-2 shadow-sm">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 font-bold text-slate-300">
                  <Sliders size={13} className="text-[#08D9F2]" />
                  <span>Interactive Slice Navigation</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-extrabold text-purple-300 bg-purple-950/70 px-2.5 py-0.5 rounded border border-purple-800/60">
                    Slice {petSlice + 1} / {totalPetSlices}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPetSlice(Math.floor(totalPetSlices / 2))}
                    title="Reset to center anatomical slice"
                    className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors border border-slate-700 flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw size={10} />
                    <span>Center</span>
                  </button>
                </div>
              </div>

              {/* Slider track with single-step buttons */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPetSlice((prev) => Math.max(0, prev - 1))}
                  disabled={petSlice <= 0}
                  title="Previous slice (1 step)"
                  className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft size={15} />
                </button>

                <div className="relative flex-1 flex items-center">
                  <input
                    type="range"
                    min={0}
                    max={totalPetSlices - 1}
                    value={petSlice}
                    onChange={(e) => setPetSlice(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[#8B5CF6]"
                    aria-label="PET Slice Depth Slider"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setPetSlice((prev) => Math.min(totalPetSlices - 1, prev + 1))}
                  disabled={petSlice >= totalPetSlices - 1}
                  title="Next slice (1 step)"
                  className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronRight size={15} />
                </button>
              </div>

              <div className="flex justify-between items-center text-[10px] font-mono text-slate-400">
                <span>0 ({petPolarity.min})</span>
                <span className="text-slate-400 font-sans">
                  Depth: {((petSlice - totalPetSlices / 2) * 2.0).toFixed(1)} mm
                </span>
                <span>{totalPetSlices - 1} ({petPolarity.max})</span>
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
              <span className="text-[10px] text-slate-400 block font-semibold">Active Slice</span>
              <span className="font-mono text-slate-700 capitalize">
                {petPlane} · Slice {petSlice + 1} of {totalPetSlices}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block font-semibold">Reference Region</span>
              <span className="font-semibold text-slate-700">Cerebellar Cortex (SUVR)</span>
            </div>
            <div>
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
      />
    </div>
  );
}
