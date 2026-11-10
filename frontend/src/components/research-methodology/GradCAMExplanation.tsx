import {Eye, Brain, Activity, AlertCircle} from 'lucide-react';

export default function GradCAMExplanation() {
  const workflowSteps = [
    {
      title: '1. Target Class Gradient Backpropagation',
      desc: 'The gradient of the target class score (CN, MCI, or AD) is backpropagated through the neural network to the final 3D convolutional layer feature maps.',
    },
    {
      title: '2. Importance Weight Computation',
      desc: 'Global average pooling of gradients yields importance weights (α) for each 3D feature map, isolating convolutional channels that positively advocate for the predicted outcome.',
    },
    {
      title: '3. Weighted Sum & ReLU Activation',
      desc: 'Feature maps are linearly combined with their importance weights, followed by Rectified Linear Unit (ReLU) gating to retain features with positive influence on the target class.',
    },
    {
      title: '4. Isometric Upsampling & Tri-Planar Overlay',
      desc: 'The resulting coarse 3D activation map is upsampled to the original 128³ grid and overlaid onto axial, sagittal, and coronal anatomical slices (coolwarm colormap).',
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-[#DFE9F5] p-6 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-wider">
            <Eye className="w-4 h-4" />
            <span>Volumetric Visual Explainability</span>
          </div>
          <h2 className="text-xl font-bold text-[#142B4E] tracking-tight mt-1">
            3D Grad-CAM: Localizing Anatomical &amp; Molecular Attributions
          </h2>
          <p className="text-xs text-slate-500 mt-1 max-w-3xl leading-relaxed">
            Gradient-weighted Class Activation Mapping (Grad-CAM) illuminates the 3D voxel regions within structural MRI and amyloid PET scans that drove the model’s classification decision.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold px-3 py-1 bg-cyan-50 text-[#08D9F2] rounded-full border border-cyan-200">
            Tri-Planar 3D Voxel Maps
          </span>
        </div>
      </div>

      {/* Workflow Process */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {workflowSteps.map((ws, idx) => (
          <div
            key={idx}
            className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 space-y-2 flex flex-col justify-between"
          >
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-[#078BFF] block">{ws.title}</span>
              <p className="text-xs text-slate-500 leading-relaxed font-normal">{ws.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Artifact Deliverables Grid */}
      <div className="p-5 rounded-xl bg-slate-900 text-white border border-slate-800 space-y-4">
        <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-2">
          <span className="font-bold text-slate-300 uppercase tracking-wider">
            Generated Explainability Artifacts in Runtime
          </span>
          <span className="font-mono text-[#08D9F2]">Strict Whitelist: ALLOWED</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
          <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 space-y-1.5">
            <div className="flex items-center gap-2 text-white font-bold">
              <Brain className="w-4 h-4 text-[#078BFF]" />
              <span>MRI Volumetric Artifacts</span>
            </div>
            <div className="text-[11px] text-slate-300 space-y-0.5">
              <div>• <span className="text-[#08D9F2]">GRADCAM_MRI.png</span> — Axial, coronal, sagittal overlay preview</div>
              <div>• <span className="text-[#08D9F2]">MRI_EAI_3D.npz</span> — Full 128³ voxel attribution tensor</div>
              <div>• <span className="text-slate-400">mri_smooth_PATCHES.json</span> — 32 mm finite patch responses</div>
            </div>
          </div>

          <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 space-y-1.5">
            <div className="flex items-center gap-2 text-white font-bold">
              <Activity className="w-4 h-4 text-[#08D9F2]" />
              <span>PET Volumetric Artifacts</span>
            </div>
            <div className="text-[11px] text-slate-300 space-y-0.5">
              <div>• <span className="text-[#08D9F2]">GRADCAM_PET.png</span> — Cortical amyloid overlay preview</div>
              <div>• <span className="text-[#08D9F2]">PET_EAI_3D.npz</span> — Full 128³ tracer attribution tensor</div>
              <div>• <span className="text-slate-400">pet_smooth_PATCHES.json</span> — 32 mm finite patch responses</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scientific Caution Alert */}
      <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-600 flex items-start gap-2.5">
        <AlertCircle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong className="text-slate-800">Interpretability Boundary:</strong> Grad-CAM heatmaps highlight regions correlating with the model’s internal representations. They should be evaluated as decision-support saliency indicators and do not represent autonomous histological segmentations of cellular neurofibrillary tangles or beta-amyloid plaques.
        </div>
      </div>
    </div>
  );
}
