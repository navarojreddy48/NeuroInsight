import {useState} from 'react';
import {
  BarChart3,
  Scan,
  Layers3,
  ClipboardList,
  GitMerge,
  ShieldCheck,
  FileCheck2,
  Info
} from 'lucide-react';
import contract from '../model-contract.json';

export default function Research({methodology = false}: {methodology?: boolean}) {
  const [activeTab, setActiveTab] = useState<'insights' | 'methodology'>(
    methodology ? 'methodology' : 'insights'
  );

  return (
    <div className="bg-[#F3F8FF] min-h-[calc(100vh-80px)] text-[#10264A] py-8 px-6 lg:px-12">
      <div className="max-w-[1400px] mx-auto space-y-6">
        
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-wider">
              <BarChart3 size={14} />
              <span>Scientific Documentation &amp; Verification</span>
            </div>
            <h1 className="text-3xl font-extrabold text-[#0B2B55] tracking-tight">
              Model Insights &amp; Methodology
            </h1>
            <p className="text-sm text-[#64748B] max-w-2xl font-normal">
              Audited 14.7M-parameter multimodal architecture combining 3D structural imaging, amyloid radiotracer distribution, and clinical psychometrics.
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="flex bg-white rounded-xl p-1 border border-[#CBDDF5] text-xs font-bold shadow-sm">
            <button
              onClick={() => setActiveTab('insights')}
              className={`px-4 py-2 rounded-lg transition-all ${
                activeTab === 'insights'
                  ? 'bg-[#0B2B55] text-white shadow-sm'
                  : 'text-[#64748B] hover:text-[#0B2B55]'
              }`}
            >
              Model Insights
            </button>
            <button
              onClick={() => setActiveTab('methodology')}
              className={`px-4 py-2 rounded-lg transition-all ${
                activeTab === 'methodology'
                  ? 'bg-[#0B2B55] text-white shadow-sm'
                  : 'text-[#64748B] hover:text-[#0B2B55]'
              }`}
            >
              Methodology &amp; Contract
            </button>
          </div>
        </div>

        {activeTab === 'insights' ? (
          <div className="space-y-6">
            {/* 3 Architecture Pillar Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* MRI Subnetwork */}
              <div className="bg-white rounded-2xl p-7 border border-[#CBDDF5] shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#E2EEFE] border border-[#BFD9FC] text-[#078BFF] flex items-center justify-center mb-5">
                    <Scan size={24} />
                  </div>
                  <span className="text-xs font-bold text-[#078BFF] uppercase tracking-wider">Modality 01</span>
                  <h3 className="text-base font-extrabold text-[#0B2B55] mt-1 mb-2">
                    {contract.architecture[0] || '3D CNN Structural MRI'}
                  </h3>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    Whole-brain 128³ physical voxel tensor capturing regional cortical thinning and hippocampal volumetric atrophy.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-semibold text-[#078BFF]">
                  128³ Volumetric Tensor
                </div>
              </div>

              {/* PET Subnetwork */}
              <div className="bg-white rounded-2xl p-7 border border-[#CBDDF5] shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#F3E8FF] border border-[#DDD6FE] text-[#8B5CF6] flex items-center justify-center mb-5">
                    <Layers3 size={24} />
                  </div>
                  <span className="text-xs font-bold text-[#8B5CF6] uppercase tracking-wider">Modality 02</span>
                  <h3 className="text-base font-extrabold text-[#0B2B55] mt-1 mb-2">
                    {contract.architecture[1] || '3D CNN Amyloid PET'}
                  </h3>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    Quantifies 18F-AV45 radiotracer uptake ratio across precuneus and posterior cingulate relative to cerebellum reference.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-semibold text-[#8B5CF6]">
                  SUVr Molecular Plaque Binding
                </div>
              </div>

              {/* Clinical Subnetwork */}
              <div className="bg-white rounded-2xl p-7 border border-[#CBDDF5] shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mb-5">
                    <ClipboardList size={24} />
                  </div>
                  <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Modality 03</span>
                  <h3 className="text-base font-extrabold text-[#0B2B55] mt-1 mb-2">
                    {contract.architecture[2] || 'Clinical Assessment Vector'}
                  </h3>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    15-value continuous and one-hot vector encoding MMSE, ADAS-Cog, CDR global, APOE ε4 allele status, age, and sex.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-semibold text-emerald-600">
                  Frozen Normalized Embeddings
                </div>
              </div>

            </div>

            {/* Validation Evidence Grid */}
            <div className="bg-white rounded-2xl p-7 border border-[#CBDDF5] shadow-sm space-y-6">
              <div>
                <span className="text-xs font-bold text-[#078BFF] uppercase tracking-wider">Native Verification Benchmark</span>
                <h3 className="text-lg font-extrabold text-[#0B2B55] mt-1">Cohort Performance Context</h3>
                <p className="text-xs text-[#64748B] max-w-2xl mt-0.5">
                  Historical native-verification results on 82 developmental research subjects audited during model validation.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200">
                  <span className="text-xs font-bold text-slate-500 uppercase">Multimodal Combined</span>
                  <div className="text-3xl font-extrabold text-[#0B2B55] font-mono mt-1">81.71%</div>
                  <p className="text-xs text-[#64748B] mt-1">67 of 82 correct · Macro-F1: 0.80809</p>
                </div>

                <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200">
                  <span className="text-xs font-bold text-slate-500 uppercase">Clinical-Only Baseline</span>
                  <div className="text-3xl font-extrabold text-[#0B2B55] font-mono mt-1">86.59%</div>
                  <p className="text-xs text-[#64748B] mt-1">71 of 82 correct · Macro-F1: 0.86315</p>
                </div>

                <div className="p-5 rounded-2xl bg-[#EAF3FE] border border-[#BFD9FC] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-[#078BFF] font-bold text-xs uppercase">
                      <ShieldCheck size={16} />
                      <span>Scientific Context</span>
                    </div>
                    <p className="text-xs text-[#0B2B55] mt-2 leading-relaxed">
                      MMSE, ADAS-Cog, and CDR participate in clinical cognitive criteria. This tool is an assessment-assisted classification system for neuroscience exploration, not an autonomous diagnostic device.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Explainable Diagnostics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-7 border border-[#CBDDF5] shadow-sm space-y-3">
                <h3 className="text-base font-extrabold text-[#0B2B55]">Authentic 3D Grad-CAM Activation</h3>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  NeuroInsight calculates true volumetric gradients directly from the 3D convolutional feature map via <code className="text-[#078BFF] font-mono text-xs">tf.GradientTape</code>. Slices are rendered across axial, coronal, and sagittal orthogonal views without synthetic artifacts.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-7 border border-[#CBDDF5] shadow-sm space-y-3">
                <h3 className="text-base font-extrabold text-[#0B2B55]">Grouped Clinical Shapley Coalitions</h3>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  Patient features are evaluated across 64 game-theoretic coalition subsets against 32 empirical training baselines to determine exact positive and negative attributions toward each predicted disease probability.
                </p>
              </div>
            </div>
          </div>
        ) : (
          /* Methodology & Input Contract Tab */
          <div className="space-y-6">
            {/* 6 Step Protocol Sequence */}
            <div className="bg-white rounded-2xl p-7 border border-[#CBDDF5] shadow-sm space-y-6">
              <div>
                <span className="text-xs font-bold text-[#078BFF] uppercase tracking-wider">Inference Protocol</span>
                <h3 className="text-lg font-extrabold text-[#0B2B55] mt-1">Preserve the Audited Input Preparation</h3>
                <p className="text-xs text-[#64748B]">
                  Exact six-stage workflow reproducing the audited preprocessing pipeline.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    icon: FileCheck2,
                    step: '01',
                    h: 'Review the Pair',
                    p: 'Confirm the same subject, accepted registration, brain coverage, masks and amyloid PET preparation.'
                  },
                  {
                    icon: Scan,
                    step: '02',
                    h: 'Prepare Full 3D MRI',
                    p: '128³ physical grid at 2 mm, centered on the brain-mask ROI support, P1/P99 brain clipping and z-score normalization.'
                  },
                  {
                    icon: Layers3,
                    step: '03',
                    h: 'Preserve PET Preparation',
                    p: 'PET is smoothed to nominal 8 mm and normalized to cerebellar reference ROI without additional filtering.'
                  },
                  {
                    icon: ClipboardList,
                    step: '04',
                    h: 'Encode Clinical Context',
                    p: 'Age, recorded sex, MMSE, ADAS-Cog 13, CDR global and APOE ε4 encoded into fixed 15-value tensor.'
                  },
                  {
                    icon: GitMerge,
                    step: '05',
                    h: 'Run Multimodal Fusion',
                    p: 'Deep spatial convolutional features fused with clinical vectors to generate Softmax class probabilities.'
                  },
                  {
                    icon: Info,
                    step: '06',
                    h: 'Review Research Output',
                    p: 'Output verified probability scores in CN / MCI / AD order with full SHA256 cryptographic provenance.'
                  }
                ].map(item => {
                  const Icon = item.icon;
                  return (
                    <div key={item.step} className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-extrabold text-[#078BFF] bg-[#E2EEFE] px-2.5 py-1 rounded-lg">
                          {item.step}
                        </span>
                        <Icon size={20} className="text-[#078BFF]" />
                      </div>
                      <h4 className="text-sm font-bold text-[#0B2B55]">{item.h}</h4>
                      <p className="text-xs text-[#64748B] leading-relaxed">{item.p}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Continuous Feature Encoder Contract Table */}
            <div className="bg-white rounded-2xl p-7 border border-[#CBDDF5] shadow-sm space-y-4">
              <div>
                <h3 className="text-base font-extrabold text-[#0B2B55]">Continuous Feature Encoder Parameters</h3>
                <p className="text-xs text-[#64748B]">
                  Training medians, means, and standard deviations frozen into the production runtime model contract.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F8FAFC] text-[#64748B] font-semibold border-b border-[#CBDDF5]">
                    <tr>
                      <th className="py-3 px-5">Continuous Input Feature</th>
                      <th className="py-3 px-5">Training Median</th>
                      <th className="py-3 px-5">Training Mean</th>
                      <th className="py-3 px-5">Training Std.</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium font-mono">
                    {contract.continuous_encoder_order.map((name, i) => (
                      <tr key={name} className="hover:bg-[#F3F8FF]/50 transition-colors">
                        <td className="py-3 px-5 font-bold text-[#0B2B55]">{name}</td>
                        <td className="py-3 px-5 text-[#64748B]">{contract.median[i].toFixed(4)}</td>
                        <td className="py-3 px-5 text-[#64748B]">{contract.mean[i].toFixed(4)}</td>
                        <td className="py-3 px-5 text-[#078BFF]">{contract.std[i].toFixed(4)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
