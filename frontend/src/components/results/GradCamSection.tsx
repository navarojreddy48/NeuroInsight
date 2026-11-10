import {useState, useEffect} from 'react';
import {Brain, ZoomIn, Info, ImageOff, Loader2, Activity, Layers} from 'lucide-react';
import ImageModal from './ImageModal';
import {fetchGradCamBlobUrl} from '../../services/api';
import type {TargetClass, ExplanationData} from '../../types';

interface GradCamSectionProps {
  jobId?: string;
  explanations?: ExplanationData;
  predictedClass: TargetClass;
  gradcamArtifactUrl?: string | null;
  mriEaiArtifactUrl?: string | null;
  petEaiArtifactUrl?: string | null;
}

export default function GradCamSection({
  jobId,
  explanations,
  predictedClass,
  gradcamArtifactUrl,
  mriEaiArtifactUrl,
  petEaiArtifactUrl,
}: GradCamSectionProps) {
  const [activeTab, setActiveTab] = useState<'dual' | 'mri' | 'pet'>('dual');
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // Cache fetched blob URLs for each tab
  const [blobUrls, setBlobUrls] = useState<{
    dual?: string | null;
    mri?: string | null;
    pet?: string | null;
  }>({});

  // When no jobId is provided (e.g. mock test environment), initialize from props
  useEffect(() => {
    if (!jobId) {
      setBlobUrls({
        dual: gradcamArtifactUrl || null,
        mri: mriEaiArtifactUrl || null,
        pet: petEaiArtifactUrl || null,
      });
    }
  }, [jobId, gradcamArtifactUrl, mriEaiArtifactUrl, petEaiArtifactUrl]);

  // Dynamically load the visualization for the selected tab if missing
  useEffect(() => {
    let active = true;

    if (!jobId) return;

    // Check if current tab is already loaded
    if (blobUrls[activeTab] !== undefined) return;

    setLoading(true);

    fetchGradCamBlobUrl(jobId, activeTab).then((url) => {
      if (!active) {
        if (url && typeof URL.revokeObjectURL === 'function') URL.revokeObjectURL(url);
        return;
      }
      setBlobUrls((prev) => ({
        ...prev,
        [activeTab]: url ?? (activeTab === 'dual' ? (gradcamArtifactUrl || null) : activeTab === 'mri' ? (mriEaiArtifactUrl || null) : (petEaiArtifactUrl || null)),
      }));
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [jobId, activeTab, blobUrls, gradcamArtifactUrl, mriEaiArtifactUrl, petEaiArtifactUrl]);

  // Clean up blob URLs when component unmounts
  useEffect(() => {
    return () => {
      Object.values(blobUrls).forEach((url) => {
        if (url && typeof URL.revokeObjectURL === 'function' && url.startsWith('blob:')) {
          URL.revokeObjectURL(url);
        }
      });
    };
  }, []);

  const isGenerated = explanations?.status === 'generated_for_current_case';
  const hasArtifact = Boolean(
    gradcamArtifactUrl ||
    mriEaiArtifactUrl ||
    petEaiArtifactUrl ||
    jobId
  );

  // Modality-specific URL selection: STRICTLY ISOLATED (no cross-modality fallback)
  const activeImageUrl =
    activeTab === 'dual'
      ? (blobUrls.dual ?? (!jobId ? (gradcamArtifactUrl ?? null) : null))
      : activeTab === 'mri'
      ? (blobUrls.mri ?? (!jobId ? (mriEaiArtifactUrl ?? null) : null))
      : (blobUrls.pet ?? (!jobId ? (petEaiArtifactUrl ?? null) : null));

  const attributionNote =
    `3D Grad-CAM visualizes spatial voxel regions where deep convolutional representations provided positive gradient sensitivity for target class ${predictedClass}. Intensities reflect relative neural network response within the intracranial brain mask, representing mathematical feature saliency rather than histological proof of disease pathology or biological causation.`;

  const getModalMeta = () => {
    if (activeTab === 'dual') {
      return {
        title: `Multimodal 3D Grad-CAM Activation Analysis (${predictedClass})`,
        subtitle: 'Row 1: MRI Grad-CAM Attribution · Row 2: PET Grad-CAM Attribution (Axial, Coronal, Sagittal)',
      };
    }
    if (activeTab === 'mri') {
      return {
        title: `MRI (T1) 3D Grad-CAM Activation Analysis (${predictedClass})`,
        subtitle: 'Structural T1-Weighted MRI Tri-Planar Activation Overlays (MedicalNet 3D ResNet-18 Probe)',
      };
    }
    return {
      title: `PET (18F-AV45) 3D Grad-CAM Activation Analysis (${predictedClass})`,
      subtitle: 'Molecular 18F-AV45 Amyloid PET Tri-Planar Activation Overlays (Compact 3D CNN Probe)',
    };
  };

  const modalMeta = getModalMeta();

  return (
    <div className="bg-[#06152F] rounded-2xl border border-[#0B2B55] p-6 text-white shadow-md space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#0B2B55] pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Brain size={18} className="text-[#08D9F2]" />
            <h3 className="text-base sm:text-lg font-extrabold text-white">
              {activeTab === 'dual'
                ? 'Multimodal 3D Grad-CAM Activation Analysis'
                : activeTab === 'mri'
                ? 'MRI (T1) 3D Grad-CAM Activation Analysis'
                : 'PET (18F-AV45) 3D Grad-CAM Activation Analysis'}
            </h3>
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#078BFF]/20 text-[#08D9F2] border border-[#08D9F2]/30">
              Explainable AI (XAI)
            </span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
            {activeTab === 'dual'
              ? 'Row 1 displays structural MRI attribution and Row 2 displays molecular PET attribution across axial, coronal, and sagittal planes, highlighting 3D brain regions that influenced classification as '
              : activeTab === 'mri'
              ? 'Structural T1 MRI attribution across axial, coronal, and sagittal planes, highlighting 3D brain regions that influenced classification as '
              : 'Molecular 18F-AV45 PET attribution across axial, coronal, and sagittal planes, highlighting 3D brain regions that influenced classification as '}
            <strong className="text-[#08D9F2] font-bold">{predictedClass}</strong>.
          </p>
        </div>

        {/* View Toggle Tabs */}
        {hasArtifact && (
          <div className="flex items-center p-1 bg-[#071A36] rounded-xl border border-[#0B2B55] self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setActiveTab('dual')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'dual'
                  ? 'bg-[#078BFF] text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Layers size={13} />
              <span>Dual Overlay</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('mri')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'mri'
                  ? 'bg-[#078BFF] text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Brain size={13} />
              <span>MRI Grad-CAM</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('pet')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'pet'
                  ? 'bg-[#078BFF] text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Activity size={13} />
              <span>PET Grad-CAM</span>
            </button>
          </div>
        )}
      </div>

      {/* Main Visual Display */}
      {isGenerated && hasArtifact ? (
        <div className="space-y-4">
          {/* Artifact Preview Screen */}
          <div
            onClick={() => {
              if (activeImageUrl) {
                setModalOpen(true);
              }
            }}
            className={`relative rounded-2xl bg-black border border-slate-800 p-4 min-h-[300px] flex items-center justify-center overflow-hidden group shadow-2xl ${
              activeImageUrl ? 'cursor-pointer' : ''
            }`}
          >
            {loading ? (
              <div className="flex flex-col items-center gap-2 text-slate-400 text-xs py-16">
                <Loader2 size={24} className="animate-spin text-[#08D9F2]" />
                <span>
                  Loading authentic {activeTab === 'dual' ? 'Dual' : activeTab.toUpperCase()} Grad-CAM visualization...
                </span>
              </div>
            ) : activeImageUrl ? (
              <>
                <img
                  src={activeImageUrl}
                  alt={
                    activeTab === 'dual'
                      ? 'Multimodal 3D Grad-CAM Activation Overlay (Row 1: MRI, Row 2: PET)'
                      : `${activeTab.toUpperCase()} 3D Grad-CAM Activation Overlay`
                  }
                  className="max-h-[460px] w-auto object-contain rounded-xl"
                />

                {/* Hover Expand Overlay */}
                <div className="absolute inset-0 bg-[#06152F]/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white text-xs font-bold backdrop-blur-2xs">
                  <ZoomIn size={20} className="text-[#08D9F2]" />
                  <span>Click for Fullscreen High-Resolution Inspection</span>
                </div>

                {/* Modality & Probe Tag Badge */}
                <div className="absolute top-4 left-4 bg-[#071A36]/90 border border-[#0B2B55] px-3 py-1 rounded-lg text-[11px] font-mono text-[#08D9F2] backdrop-blur-xs flex items-center gap-2">
                  <span>Target: {predictedClass}</span>
                  <span>•</span>
                  <span>
                    {activeTab === 'dual'
                      ? 'Row 1: MRI Grad-CAM · Row 2: PET Grad-CAM'
                      : activeTab === 'mri'
                      ? 'Structural T1 MRI (MedicalNet ResNet-18 Probe)'
                      : 'Molecular 18F-AV45 PET (Compact CNN Probe)'}
                  </span>
                </div>

                {/* View Plane Tag */}
                <div className="absolute bottom-4 right-4 bg-black/80 border border-slate-700/80 px-2.5 py-1 rounded-md text-[10px] font-mono text-slate-300">
                  {activeTab === 'dual'
                    ? 'Row 1: MRI Grad-CAM · Row 2: PET Grad-CAM (Axial · Coronal · Sagittal)'
                    : `${activeTab.toUpperCase()} Grad-CAM (Axial · Coronal · Sagittal)`}
                </div>
              </>
            ) : (
              /* Honest Unavailable State when specific modality artifact is missing */
              <div className="text-center p-8 space-y-2">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto text-slate-500">
                  <ImageOff size={18} />
                </div>
                <div className="text-xs font-bold text-slate-300">
                  {activeTab === 'mri'
                    ? 'MRI (T1) Grad-CAM visualization unavailable'
                    : activeTab === 'pet'
                    ? 'PET (18F-AV45) Grad-CAM visualization unavailable'
                    : 'Dual Grad-CAM visualization unavailable'}
                </div>
                <p className="text-[11px] text-slate-500 max-w-[320px] leading-relaxed mx-auto">
                  {activeTab === 'mri'
                    ? 'The structural MRI activation map could not be retrieved for this prediction.'
                    : activeTab === 'pet'
                    ? 'The molecular PET radiotracer activation map could not be retrieved for this prediction.'
                    : 'The combined explainability artifact is not present in the record store.'}
                </p>
              </div>
            )}
          </div>

          {/* Color Scale Legend & Region Interpretation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center pt-2">
            
            {/* Color Intensity Legend */}
            <div className="space-y-1.5 bg-[#071A36] p-3.5 rounded-xl border border-[#0B2B55]">
              <div className="flex items-center justify-between text-xs font-bold text-slate-300">
                <span>Low Regional Attribution</span>
                <span className="text-[#08D9F2]">Peak Gradient Activation</span>
              </div>
              <div className="h-3 w-full rounded-full bg-gradient-to-r from-blue-700 via-cyan-400 via-amber-400 to-rose-600 shadow-inner" />
              <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
                <span>0.00</span>
                <span>0.35</span>
                <span>0.70</span>
                <span>1.00</span>
              </div>
            </div>

            {/* Model Attribution Interpretation */}
            <div className="bg-[#071A36] p-3.5 rounded-xl border border-[#0B2B55] text-xs text-slate-300 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-white">
                <Info size={13} className="text-[#08D9F2]" />
                <span>Model Gradient Attribution &amp; Diagnostic Scope</span>
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                {attributionNote}
              </p>
            </div>

          </div>
        </div>
      ) : (
        /* Meaningful Empty / Fallback State */
        <div className="p-8 rounded-2xl bg-[#071A36] border border-[#0B2B55] text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#0B2B55] text-[#08D9F2] flex items-center justify-center mx-auto">
            <Info size={22} />
          </div>
          <div className="space-y-1 max-w-md mx-auto">
            <h4 className="text-sm font-bold text-white">
              {explanations?.status === 'failed'
                ? 'Grad-CAM Computation Completed with Warnings'
                : '3D Grad-CAM Maps Not Stored'}
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              {explanations?.message ||
                'Explainability visualizations were either not requested during prediction or the inference worker executed in fast diagnostic mode without tensor gradient retention.'}
            </p>
          </div>
          <div className="text-[11px] text-slate-500 font-mono">
            Audit Flag: explanations.status = "{explanations?.status || 'not_requested'}"
          </div>
        </div>
      )}

      {/* Modal Lightbox */}
      <ImageModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={modalMeta.title}
        subtitle={modalMeta.subtitle}
        imageUrl={activeImageUrl || undefined}
      />
    </div>
  );
}
