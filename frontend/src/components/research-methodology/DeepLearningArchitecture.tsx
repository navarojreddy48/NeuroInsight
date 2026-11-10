import {Cpu, Brain, Activity, FileSpreadsheet, GitMerge, ShieldCheck} from 'lucide-react';

export default function DeepLearningArchitecture() {
  const branches = [
    {
      name: 'MRI Structural Branch',
      modality: 'T1-weighted MRI',
      architecture: 'MedicalNet 3D Features + PCA32 / Logistic Head',
      inputShape: '(128, 128, 128, 1)',
      icon: Brain,
      color: '#078BFF',
      bgLight: 'bg-blue-50/60',
      border: 'border-blue-200',
      description:
        'Leverages 3D convolutional residual representations pre-trained on diverse medical imaging domains (MedicalNet ResNet-18 3D). High-dimensional spatial feature maps are reduced via principal component compression (PCA32) into trilateral class logit representations.',
      output: 'P_MRI ∈ ℝ³ (CN, MCI, AD logits)',
    },
    {
      name: 'PET Molecular Branch',
      modality: '18F-AV45 Amyloid PET',
      architecture: 'Compact 3D PET CNN',
      inputShape: '(128, 128, 128, 1)',
      icon: Activity,
      color: '#08D9F2',
      bgLight: 'bg-cyan-50/60',
      border: 'border-cyan-200',
      description:
        'A specialized volumetric convolutional network tailored for smooth molecular tracer distributions. Employs 3D convolutional blocks with batch normalization and global average pooling to identify diffuse cortical amyloid retention without overfitting.',
      output: 'P_PET ∈ ℝ³ (CN, MCI, AD logits)',
    },
    {
      name: 'Clinical Feature Branch',
      modality: 'Standardized Psychometrics',
      architecture: 'Legacy Clinical MLP',
      inputShape: '(15,)',
      icon: FileSpreadsheet,
      color: '#8B5CF6',
      bgLight: 'bg-purple-50/60',
      border: 'border-purple-200',
      description:
        'A multilayer perceptron (MLP) mapping the 15-dimensional encoded clinical tensor (4 scaled continuous scores, 4 missingness flags, and categorical indicators) through non-linear dense layers with dropout regularization.',
      output: 'P_Clinical ∈ ℝ³ (CN, MCI, AD logits)',
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-[#DFE9F5] p-6 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-wider">
            <Cpu className="w-4 h-4" />
            <span>Neural Network Engineering</span>
          </div>
          <h2 className="text-xl font-bold text-[#142B4E] tracking-tight mt-1">
            Multimodal Architecture: Three Independent Subnetworks
          </h2>
          <p className="text-xs text-slate-500 mt-1 max-w-3xl leading-relaxed">
            NeuroInsight deploys three decoupled deep subnetwork branches trained to extract modality-specific representations before late probability fusion.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-200 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>14,787,489 Audited Parameters</span>
          </span>
        </div>
      </div>

      {/* Visual Data Flow Diagram */}
      <div className="p-5 rounded-2xl bg-[#06152F] text-white border border-[#0B2B55] space-y-5 overflow-hidden">
        <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-3">
          <span className="font-bold text-slate-300 uppercase tracking-wider">Data Flow &amp; Inference Pipeline</span>
          <span className="font-mono text-[#08D9F2]">Target: Trilateral Softmax</span>
        </div>

        {/* Desktop Pipeline Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 items-center">
          {/* Column 1: Inputs */}
          <div className="space-y-3">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Input Tensors</span>
            <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 space-y-1">
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <Brain className="w-3.5 h-3.5 text-[#078BFF]" />
                <span>3D MRI Tensor</span>
              </div>
              <div className="text-[10px] font-mono text-slate-400">(128, 128, 128, 1) float32</div>
            </div>

            <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 space-y-1">
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-[#08D9F2]" />
                <span>3D PET Tensor</span>
              </div>
              <div className="text-[10px] font-mono text-slate-400">(128, 128, 128, 1) float32</div>
            </div>

            <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 space-y-1">
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <FileSpreadsheet className="w-3.5 h-3.5 text-purple-400" />
                <span>Clinical Vector</span>
              </div>
              <div className="text-[10px] font-mono text-slate-400">(15,) float32 vector</div>
            </div>
          </div>

          {/* Column 2: Subnetwork Feature Extraction */}
          <div className="space-y-3 lg:col-span-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Feature Extraction Subnetworks</span>
            <div className="p-3 bg-slate-800/60 rounded-xl border border-[#078BFF]/40 space-y-1">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-[#078BFF]">MedicalNet 3D ResNet-18</span>
                <span className="text-[10px] font-mono bg-blue-900/50 text-blue-300 px-2 py-0.5 rounded">PCA32 Head</span>
              </div>
              <p className="text-[11px] text-slate-300">Extracts volumetric structural atrophy patterns from 128³ voxel space.</p>
            </div>

            <div className="p-3 bg-slate-800/60 rounded-xl border border-[#08D9F2]/40 space-y-1">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-[#08D9F2]">Compact 3D PET CNN</span>
                <span className="text-[10px] font-mono bg-cyan-900/50 text-cyan-300 px-2 py-0.5 rounded">Global Pooling</span>
              </div>
              <p className="text-[11px] text-slate-300">Maps cortical amyloid plaque distribution without overfitting.</p>
            </div>

            <div className="p-3 bg-slate-800/60 rounded-xl border border-purple-500/40 space-y-1">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-purple-300">Legacy Clinical MLP</span>
                <span className="text-[10px] font-mono bg-purple-900/50 text-purple-300 px-2 py-0.5 rounded">Dense + Dropout</span>
              </div>
              <p className="text-[11px] text-slate-300">Evaluates cognitive battery outcomes &amp; genetic susceptibility indices.</p>
            </div>
          </div>

          {/* Column 3: Late Fusion & Output */}
          <div className="space-y-3">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Ensemble &amp; Output</span>
            <div className="p-4 bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl border border-slate-700 space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#08D9F2]">
                <GitMerge className="w-4 h-4" />
                <span>Late Probability Fusion</span>
              </div>
              <div className="text-[10px] font-mono text-slate-300 space-y-1 bg-black/40 p-2 rounded-lg">
                <div>0.10 × P(MRI)</div>
                <div>+ 0.20 × P(PET)</div>
                <div>+ 0.70 × P(Clinical)</div>
              </div>
              <div className="pt-2 border-t border-slate-700/60">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Prediction:</span>
                <span className="text-xs font-bold text-emerald-300 font-mono">P(CN, MCI, AD)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3 Detailed Branch Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {branches.map((b, idx) => {
          const Icon = b.icon;
          return (
            <div
              key={idx}
              className={`rounded-xl border ${b.border} p-5 ${b.bgLight} space-y-3 flex flex-col justify-between`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700">{b.modality}</span>
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{backgroundColor: `${b.color}20`, color: b.color}}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="text-sm font-bold text-[#142B4E]">{b.architecture}</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">{b.description}</p>
              </div>

              <div className="pt-3 border-t border-slate-200/60 space-y-1 text-xs">
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-500">Input Signature:</span>
                  <span className="font-mono font-semibold text-slate-700">{b.inputShape}</span>
                </div>
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-500">Branch Output:</span>
                  <span className="font-mono font-semibold text-slate-700">{b.output}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
