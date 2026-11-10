import {Brain, Activity, FileSpreadsheet, Eye, ArrowUpRight} from 'lucide-react';

export default function ModalityOverview() {
  const modalities = [
    {
      title: 'T1-weighted Structural MRI',
      tag: 'Macroscopic Neuroanatomy',
      icon: Brain,
      color: '#078BFF',
      bgLight: 'bg-blue-50/70',
      border: 'border-blue-200/80',
      description:
        'High-resolution 3D T1-weighted Magnetization Prepared Rapid Acquisition Gradient Recalled Echo (MPRAGE) magnetic resonance imaging provides detailed anatomical contrast of cerebral tissue.',
      biomarkers: [
        'Medial temporal lobe & hippocampal volumetric atrophy',
        'Progressive cortical thinning in associative cortices',
        'Ventricular expansion and sulcal widening',
        'Gray matter density attenuation in signature regions',
      ],
      tensorSpecs: {
        dimensions: '128 × 128 × 128 × 1 voxels',
        resolution: '2.0 mm isotropic grid (LPS physical axes)',
        normalization: 'Per-image P1/P99 brain intensity clipping & z-score',
        inputFormat: 'C-order float32 array (ZYX ordering)',
      },
    },
    {
      title: '18F-AV45 Amyloid PET',
      tag: 'Molecular Neuropathology',
      icon: Activity,
      color: '#08D9F2',
      bgLight: 'bg-cyan-50/70',
      border: 'border-cyan-200/80',
      description:
        '18F-AV45 (Florbetapir) positron emission tomography maps the regional distribution and quantitative burden of fibrillar amyloid-beta plaques in vivo, decades prior to overt neurodegeneration.',
      biomarkers: [
        'Early precuneus and posterior cingulate amyloid retention',
        'Frontal and lateral parietal neocortical binding',
        'Standardized Uptake Value Ratio (SUVR) quantification',
        'Cerebellar gray matter reference normalization',
      ],
      tensorSpecs: {
        dimensions: '128 × 128 × 128 × 1 voxels',
        resolution: 'Nominal 8.0 mm FWHM spatial smoothing',
        normalization: 'Reference-ratio normalized to cerebellar ROI',
        inputFormat: 'Rigidly co-registered to structural MRI space',
      },
    },
    {
      title: 'Clinical & Psychometric Data',
      tag: 'Cognitive & Genetic Profile',
      icon: FileSpreadsheet,
      color: '#8B5CF6',
      bgLight: 'bg-purple-50/70',
      border: 'border-purple-200/80',
      description:
        'Standardized clinical evaluations, psychometric battery outcomes, and genetic susceptibility markers that capture functional cognitive state and baseline disease vulnerability.',
      biomarkers: [
        'Global cognitive screening (Mini-Mental State Examination)',
        'Cognitive domain subscales (ADAS-Cog 13-item scale)',
        'Functional dementia staging (Clinical Dementia Rating Global)',
        'Genetic susceptibility (APOE ε4 allele burden)',
      ],
      tensorSpecs: {
        dimensions: '6 raw input features → 15 encoded values',
        resolution: '4 continuous scales + 4 missing flags + categories',
        normalization: 'Standardized z-scores via training mean/std parameters',
        inputFormat: 'Strict structured JSON payload with explicit null handling',
      },
    },
  ];

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="border-b border-[#DFE9F5] pb-4">
        <div className="flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-wider">
          <Eye className="w-4 h-4" />
          <span>Multimodal Input Architecture</span>
        </div>
        <h2 className="text-2xl font-extrabold text-[#142B4E] tracking-tight mt-1">
          Complementary Tri-Modality Synergy
        </h2>
        <p className="text-sm text-slate-500 mt-1 max-w-3xl leading-relaxed">
          Alzheimer’s disease is a complex, progressive neurodegenerative disorder with molecular, morphological, and clinical manifestations. NeuroInsight integrates three complementary diagnostic data streams to capture the complete pathological trajectory.
        </p>
      </div>

      {/* 3 Detailed Modality Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {modalities.map((m, idx) => {
          const Icon = m.icon;
          return (
            <div
              key={idx}
              className={`bg-white rounded-2xl border ${m.border} p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-5`}
            >
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center`}
                    style={{backgroundColor: `${m.color}15`, color: m.color}}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <span
                    className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${m.bgLight}`}
                    style={{color: m.color}}
                  >
                    {m.tag}
                  </span>
                </div>

                {/* Title & Description */}
                <div>
                  <h3 className="text-lg font-bold text-[#142B4E]">{m.title}</h3>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed font-normal">
                    {m.description}
                  </p>
                </div>

                {/* Key Biomarkers Captured */}
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 block">
                    Diagnostic Biomarkers Detected
                  </span>
                  <ul className="space-y-1.5">
                    {m.biomarkers.map((b, bIdx) => (
                      <li key={bIdx} className="text-xs text-slate-600 flex items-start gap-1.5 leading-tight">
                        <span className="w-1.5 h-1.5 rounded-full mt-1 shrink-0" style={{backgroundColor: m.color}} />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Verified Tensor Specifications */}
              <div className="pt-3 border-t border-slate-100 bg-slate-50/70 p-3.5 rounded-xl space-y-1.5 text-xs">
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-700">
                  <span>Verified Tensor Contract</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                </div>
                <div className="space-y-1 text-[11px] text-slate-500">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Dimensions:</span>
                    <span className="font-mono font-medium text-slate-700">{m.tensorSpecs.dimensions}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Resolution:</span>
                    <span className="font-medium text-slate-700">{m.tensorSpecs.resolution}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Normalization:</span>
                    <span className="font-medium text-slate-700">{m.tensorSpecs.normalization}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Format:</span>
                    <span className="font-medium text-slate-700">{m.tensorSpecs.inputFormat}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
