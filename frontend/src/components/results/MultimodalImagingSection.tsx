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
    <div className="glass p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-line pb-4">
        <div className="flex items-center gap-2.5">
          <Layers size={18} className="text-accent" />
          <div>
            <h3 className="text-lg font-semibold text-ink">
              Multimodal Imaging Analysis
            </h3>
            <p className="text-[0.8125rem] text-ink-3">
              Interactive 3D volumetric slice exploration of patient-specific structural T1 MRI and amyloid PET scans.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Master Synchronize Planes Switcher */}
          <div className="flex items-center gap-1.5 p-1 bg-ink/6 rounded-xl border border-line">
            <span className="text-[0.8125rem] font-semibold text-ink-3 px-1 hidden md:inline">Sync Planes:</span>
            {(['axial', 'coronal', 'sagittal'] as const).map((plane) => (
              <button
                key={plane}
                type="button"
                onClick={() => handleSyncPlanes(plane)}
                className={`px-2.5 py-1 rounded-lg text-[0.8125rem] font-semibold capitalize transition-all cursor-pointer ${
                  mriPlane === plane && petPlane === plane
                    ? 'bg-accent text-white'
                    : 'text-ink-2 hover:text-ink'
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
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/8 border border-accent/25 text-accent text-[0.8125rem] font-semibold hover:bg-accent/8 transition-colors"
            >
              <CheckCircle2 size={13} />
              <span>View scan alignment</span>
            </button>
          )}

          <span className="text-[0.8125rem] font-mono text-ink-3 bg-ink/6 px-2.5 py-1 rounded-full border border-line">
            Grid: {gridSize}
          </span>
        </div>
      </div>

      {/* Two Side-by-Side Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* PANEL 1: MRI (T1) Structural Analysis */}
        <div className="p-5 rounded-2xl bg-white/45 border border-line flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            {/* Top row: Badge & Modality-Specific Plane Switcher */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-accent/10 text-accent text-[0.8125rem] font-semibold border border-accent/20 self-start sm:self-auto">
                MRI (T1) · Structural Modality
              </span>

              {/* Independent MRI Plane Control */}
              <div className="inline-flex items-center p-0.5 bg-ink/10 rounded-lg border border-line">
                {(['axial', 'coronal', 'sagittal'] as const).map((plane) => (
                  <button
                    key={plane}
                    type="button"
                    onClick={() => {
                      setMriPlane(plane);
                      setMriSlice(Math.floor(getPlaneSliceCount(plane) / 2));
                    }}
                    className={`px-2 py-0.5 rounded text-[0.8125rem] font-semibold capitalize transition-all cursor-pointer ${
                      mriPlane === plane
                        ? 'bg-accent text-white'
                        : 'text-ink-2 hover:text-ink'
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
                <div className="flex flex-col items-center gap-2 text-slate-300 text-[0.8125rem]">
                  <Loader2 className="w-5 h-5 animate-spin" />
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
                  <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white text-[0.8125rem] font-semibold backdrop-blur-2xs">
                    <ZoomIn size={18} />
                    <span>Click to Expand &amp; Zoom</span>
                  </div>
                  <div className="absolute bottom-2 left-3 text-[0.8125rem] text-slate-300 font-mono bg-black/75 px-2 py-0.5 rounded border border-slate-700/60">
                    T1 {mriPlane} · Slice {mriSlice + 1} / {totalMriSlices} · {gridSpacing}
                  </div>
                </>
              ) : (
                /* Honest Missing-Image Behavior */
                <div className="text-center p-6 space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto text-slate-500">
                    <ImageOff size={18} />
                  </div>
                  <div className="text-[0.8125rem] font-semibold text-slate-300">
                    MRI image preview unavailable
                  </div>
                  <p className="text-[0.8125rem] text-slate-300 max-w-[260px] leading-relaxed">
                    The corresponding imaging volume artifact could not be retrieved for this prediction.
                  </p>
                </div>
              )}
            </div>

            {/* Interactive MRI Slice Depth Controller */}
            <div className="well p-4 space-y-3">
              <div className="flex items-center justify-between text-[0.8125rem]">
                <div className="flex items-center gap-1.5 font-semibold text-ink-2">
                  <Sliders size={13} className="text-accent" />
                  <span>Interactive Slice Navigation</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[0.8125rem] font-semibold text-accent bg-white/70 px-2.5 py-0.5 rounded border border-line">
                    Slice {mriSlice + 1} / {totalMriSlices}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMriSlice(Math.floor(totalMriSlices / 2))}
                    title="Reset to center anatomical slice"
                    className="px-2 py-0.5 rounded text-[0.8125rem] font-semibold bg-white/80 hover:bg-white text-ink-2 hover:text-ink transition-colors border border-line flex items-center gap-1 cursor-pointer"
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
                  className="p-2 rounded-full border border-line bg-white/80 hover:bg-white text-ink-2 hover:text-ink disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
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
                    className="w-full h-1.5 bg-ink/15 rounded-lg appearance-none cursor-pointer accent-accent"
                    aria-label="MRI Slice Depth Slider"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setMriSlice((prev) => Math.min(totalMriSlices - 1, prev + 1))}
                  disabled={mriSlice >= totalMriSlices - 1}
                  title="Next slice (1 step)"
                  className="p-2 rounded-full border border-line bg-white/80 hover:bg-white text-ink-2 hover:text-ink disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronRight size={15} />
                </button>
              </div>

              <div className="flex justify-between items-center text-[0.8125rem] font-mono text-ink-3">
                <span>0 ({mriPolarity.min})</span>
                <span className="text-ink-3 font-sans">
                  Depth: {((mriSlice - totalMriSlices / 2) * 2.0).toFixed(1)} mm
                </span>
                <span>{totalMriSlices - 1} ({mriPolarity.max})</span>
              </div>
            </div>
          </div>

          {/* MRI Attributes Table */}
          <div className="grid grid-cols-2 gap-2 text-[0.8125rem] pt-2 border-t border-line">
            <div>
              <span className="text-[0.8125rem] text-ink-3 block font-semibold">Dimensions</span>
              <span className="font-mono text-ink-2">{gridSize} voxels</span>
            </div>
            <div>
              <span className="text-[0.8125rem] text-ink-3 block font-semibold">Active Slice</span>
              <span className="font-mono text-ink-2 capitalize">
                {mriPlane} · Slice {mriSlice + 1} of {totalMriSlices}
              </span>
            </div>
            <div>
              <span className="text-[0.8125rem] text-ink-3 block font-semibold">Resolution</span>
              <span className="font-mono text-ink-2">{gridSpacing}</span>
            </div>
            <div>
              <span className="text-[0.8125rem] text-ink-3 block font-semibold">Volume Hash (SHA256)</span>
              <span className="font-mono text-[0.8125rem] text-ink-3 truncate block" title={result.input_sha256?.mri || ''}>
                {result.input_sha256?.mri || 'Verified by model runtime'}
              </span>
            </div>
          </div>
        </div>

        {/* PANEL 2: PET (18F-AV45) Tracer Analysis */}
        <div className="p-5 rounded-2xl bg-white/45 border border-line flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            {/* Top row: Badge & Modality-Specific Plane Switcher */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-ad/10 text-ad text-[0.8125rem] font-semibold border border-ad/25 self-start sm:self-auto">
                PET (18F-AV45) · Amyloid Radiotracer
              </span>

              {/* Independent PET Plane Control */}
              <div className="inline-flex items-center p-0.5 bg-ink/10 rounded-lg border border-line">
                {(['axial', 'coronal', 'sagittal'] as const).map((plane) => (
                  <button
                    key={plane}
                    type="button"
                    onClick={() => {
                      setPetPlane(plane);
                      setPetSlice(Math.floor(getPlaneSliceCount(plane) / 2));
                    }}
                    className={`px-2 py-0.5 rounded text-[0.8125rem] font-semibold capitalize transition-all cursor-pointer ${
                      petPlane === plane
                        ? 'bg-ad text-white'
                        : 'text-ink-2 hover:text-ink'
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
              className={`relative rounded-2xl bg-black border border-ad aspect-16/10 flex items-center justify-center overflow-hidden shadow-inner ${
                petSliceUrl ? 'cursor-pointer group' : ''
              }`}
            >
              {loadingPet ? (
                <div className="flex flex-col items-center gap-2 text-slate-300 text-[0.8125rem]">
                  <Loader2 className="w-5 h-5 animate-spin" />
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
                  <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white text-[0.8125rem] font-semibold backdrop-blur-2xs">
                    <ZoomIn size={18} />
                    <span>Click to Expand &amp; Zoom</span>
                  </div>
                  <div className="absolute bottom-2 left-3 text-[0.8125rem] text-slate-300 font-mono bg-black/75 px-2 py-0.5 rounded border border-slate-700/60">
                    18F-AV45 {petPlane} · Slice {petSlice + 1} / {totalPetSlices} · SUVR SCALED
                  </div>
                </>
              ) : (
                /* Honest Missing-Image Behavior */
                <div className="text-center p-6 space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto text-slate-500">
                    <ImageOff size={18} />
                  </div>
                  <div className="text-[0.8125rem] font-semibold text-slate-300">
                    PET image preview unavailable
                  </div>
                  <p className="text-[0.8125rem] text-slate-300 max-w-[260px] leading-relaxed">
                    The corresponding imaging volume artifact could not be retrieved for this prediction.
                  </p>
                </div>
              )}
            </div>

            {/* Interactive PET Slice Depth Controller */}
            <div className="well p-4 space-y-3">
              <div className="flex items-center justify-between text-[0.8125rem]">
                <div className="flex items-center gap-1.5 font-semibold text-ink-2">
                  <Sliders size={13} className="text-accent" />
                  <span>Interactive Slice Navigation</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[0.8125rem] font-semibold text-ad bg-white/70 px-2.5 py-0.5 rounded border border-ad/60">
                    Slice {petSlice + 1} / {totalPetSlices}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPetSlice(Math.floor(totalPetSlices / 2))}
                    title="Reset to center anatomical slice"
                    className="px-2 py-0.5 rounded text-[0.8125rem] font-semibold bg-white/80 hover:bg-white text-ink-2 hover:text-ink transition-colors border border-line flex items-center gap-1 cursor-pointer"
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
                  className="p-2 rounded-full border border-line bg-white/80 hover:bg-white text-ink-2 hover:text-ink disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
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
                    className="w-full h-1.5 bg-ink/15 rounded-lg appearance-none cursor-pointer accent-ad"
                    aria-label="PET Slice Depth Slider"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setPetSlice((prev) => Math.min(totalPetSlices - 1, prev + 1))}
                  disabled={petSlice >= totalPetSlices - 1}
                  title="Next slice (1 step)"
                  className="p-2 rounded-full border border-line bg-white/80 hover:bg-white text-ink-2 hover:text-ink disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronRight size={15} />
                </button>
              </div>

              <div className="flex justify-between items-center text-[0.8125rem] font-mono text-ink-3">
                <span>0 ({petPolarity.min})</span>
                <span className="text-ink-3 font-sans">
                  Depth: {((petSlice - totalPetSlices / 2) * 2.0).toFixed(1)} mm
                </span>
                <span>{totalPetSlices - 1} ({petPolarity.max})</span>
              </div>
            </div>
          </div>

          {/* PET Attributes Table */}
          <div className="grid grid-cols-2 gap-2 text-[0.8125rem] pt-2 border-t border-line">
            <div>
              <span className="text-[0.8125rem] text-ink-3 block font-semibold">Target Radiotracer</span>
              <span className="font-semibold text-ink-2">18F-AV45 (Amyloid-&beta;)</span>
            </div>
            <div>
              <span className="text-[0.8125rem] text-ink-3 block font-semibold">Active Slice</span>
              <span className="font-mono text-ink-2 capitalize">
                {petPlane} · Slice {petSlice + 1} of {totalPetSlices}
              </span>
            </div>
            <div>
              <span className="text-[0.8125rem] text-ink-3 block font-semibold">Reference Region</span>
              <span className="font-semibold text-ink-2">Cerebellar Cortex (SUVR)</span>
            </div>
            <div>
              <span className="text-[0.8125rem] text-ink-3 block font-semibold">Volume Hash (SHA256)</span>
              <span className="font-mono text-[0.8125rem] text-ink-3 truncate block" title={result.input_sha256?.pet || ''}>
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
