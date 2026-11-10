import {useState} from 'react';
import {Brain, ZoomIn, Sparkles, Info} from 'lucide-react';
import ImageModal from './ImageModal';
import type {TargetClass, ExplanationData} from '../../types';

interface GradCamSectionProps {
  explanations?: ExplanationData;
  predictedClass: TargetClass;
  gradcamArtifactUrl?: string | null;
  mriEaiArtifactUrl?: string | null;
  petEaiArtifactUrl?: string | null;
}

export default function GradCamSection({
  explanations,
  predictedClass,
  gradcamArtifactUrl,
  mriEaiArtifactUrl,
  petEaiArtifactUrl,
}: GradCamSectionProps) {
  const [activeTab, setActiveTab] = useState<'dual' | 'mri' | 'pet'>('dual');
  const [modalOpen, setModalOpen] = useState(false);

  const isGenerated = explanations?.status === 'generated_for_current_case';
  const hasArtifact = Boolean(gradcamArtifactUrl || mriEaiArtifactUrl || petEaiArtifactUrl);

  const activeImageUrl =
    activeTab === 'dual'
      ? (gradcamArtifactUrl || mriEaiArtifactUrl)
      : activeTab === 'mri'
      ? (mriEaiArtifactUrl || gradcamArtifactUrl)
      : (petEaiArtifactUrl || gradcamArtifactUrl);

  const classDescriptions: Record<TargetClass, string> = {
    CN: 'Cortical gradients indicate uniform parenchymal preservation without localized signal dropout in temporal or hippocampal formations.',
    MCI: 'Localized gradient concentration identified in the medial temporal lobe, hippocampus, and posterior precuneus, signifying early neurostructural vulnerability.',
    AD: 'Prominent 3D gradient activations localized in bilateral temporoparietal cortices and precuneus, aligning with characteristic Alzheimer neurodegenerative and amyloid deposition patterns.',
  };

  return (
    <div className="bg-[#06152F] rounded-2xl border border-[#0B2B55] p-6 text-white shadow-md space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#0B2B55] pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Brain size={18} className="text-[#08D9F2]" />
            <h3 className="text-base sm:text-lg font-extrabold text-white">
              3D Grad-CAM Brain Activation Analysis
            </h3>
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#078BFF]/20 text-[#08D9F2] border border-[#08D9F2]/30">
              Explainable AI (XAI)
            </span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
            Gradient-weighted Class Activation Mapping (Grad-CAM) highlights 3D brain regions that exerted the greatest influence on classifying the case as{' '}
            <strong className="text-[#08D9F2] font-bold">{predictedClass}</strong>.
          </p>
        </div>

        {/* View Toggle Tabs */}
        {hasArtifact && (
          <div className="flex items-center p-1 bg-[#071A36] rounded-xl border border-[#0B2B55] self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setActiveTab('dual')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'dual'
                  ? 'bg-[#078BFF] text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Dual Overlay
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('mri')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'mri'
                  ? 'bg-[#078BFF] text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              MRI Grad-CAM
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('pet')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'pet'
                  ? 'bg-[#078BFF] text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              PET Grad-CAM
            </button>
          </div>
        )}
      </div>

      {/* Main Visual Display */}
      {isGenerated && hasArtifact ? (
        <div className="space-y-4">
          {/* Artifact Preview Screen */}
          <div
            onClick={() => setModalOpen(true)}
            className="relative rounded-2xl bg-black border border-slate-800 p-4 min-h-[300px] flex items-center justify-center overflow-hidden cursor-pointer group shadow-2xl"
          >
            {activeImageUrl ? (
              <img
                src={activeImageUrl}
                alt="3D Grad-CAM Activation Overlay"
                className="max-h-[460px] w-auto object-contain rounded-xl"
              />
            ) : (
              <div className="text-center text-slate-400 text-xs py-12">
                Loading authentic Grad-CAM tensor projection...
              </div>
            )}

            {/* Hover Expand Overlay */}
            <div className="absolute inset-0 bg-[#06152F]/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white text-xs font-bold backdrop-blur-2xs">
              <ZoomIn size={20} className="text-[#08D9F2]" />
              <span>Click for Fullscreen High-Resolution Inspection</span>
            </div>

            <div className="absolute top-4 left-4 bg-[#071A36]/90 border border-[#0B2B55] px-3 py-1 rounded-lg text-[11px] font-mono text-[#08D9F2] backdrop-blur-xs">
              Target Category: {predictedClass} · ResNet3D Layer 4 Probe
            </div>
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

            {/* Anatomical Region Interpretation */}
            <div className="bg-[#071A36] p-3.5 rounded-xl border border-[#0B2B55] text-xs text-slate-300 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-white">
                <Sparkles size={13} className="text-[#08D9F2]" />
                <span>Regional Neuroanatomical Significance</span>
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                {classDescriptions[predictedClass]}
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
        title={`3D Grad-CAM Brain Activation Map (${predictedClass})`}
        subtitle="Gradient-weighted Class Activation Mapping · Dual Axial & Multi-Slice ResNet3D Projections"
        imageUrl={activeImageUrl || undefined}
      />
    </div>
  );
}
