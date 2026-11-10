import {Scan, ShieldCheck, Cpu, HardDrive, Layers, AlertCircle} from 'lucide-react';

export default function ImagePreprocessingWorkflow() {
  const steps = [
    {
      step: '01',
      title: 'Voxel Grid & Physical Space Standardization',
      icon: Layers,
      color: '#078BFF',
      details:
        'Raw volumetric inputs are mapped to a standardized 128³ voxel tensor grid at 2.0 mm isotropic spacing (256 mm cubic field of view). The pipeline enforces LPS (Left-Posterior-Superior) physical coordinate orientation without affine distortion to MNI templates, preserving authentic patient anatomical geometry.',
      specs: '128 × 128 × 128 grid · 2.0 mm isotropic · LPS axes',
    },
    {
      step: '02',
      title: 'Centering & Field-of-View Margin Gating',
      icon: Scan,
      color: '#08D9F2',
      details:
        'The extraction volume is anchored at the physical bounding-box centroid of the brain mask union accepted reference ROI. An 8.0 mm minimum boundary margin is verified in every dimension to prevent brain edge truncation during isometric resampling.',
      specs: 'Centroid: Brain mask ∪ ROI · Margin: ≥ 8.0 mm verified',
    },
    {
      step: '03',
      title: 'Modality-Specific Intensity Normalization',
      icon: Cpu,
      color: '#8B5CF6',
      details:
        'Structural MRI undergoes per-image brain voxel P1/P99 percentile intensity clipping followed by z-score standardization (mean = 0, std = 1). Amyloid PET is smoothed to nominal 8.0 mm FWHM and normalized against cerebellar gray matter uptake (SUVR ratio) without artificial secondary re-scaling.',
      specs: 'MRI: P1/P99 clip + z-score · PET: Cerebellar SUVR ratio',
    },
    {
      step: '04',
      title: 'Analysis Mask Suppression & Extracranial Clipping',
      icon: ShieldCheck,
      color: '#10B981',
      details:
        'A nearest-neighbor resampled analysis mask (brain mask union reference ROI) suppresses extracranial noise, skull signals, and background air. Outside the intracranial mask, all voxel values are set to zero, ensuring feature extraction focuses strictly on neural parenchyma.',
      specs: 'Nearest-neighbor analysis mask · Extracranial zeroing',
    },
    {
      step: '05',
      title: 'Cryptographic Integrity & Preflight Quality Control',
      icon: HardDrive,
      color: '#F59E0B',
      details:
        'Every volume is hashed (SHA-256) and verified against reviewed preparation records. Preflight sanity gates reject 4D series, non-finite values (NaN / Inf), geometry discrepancies, or trailing bytes before tensors are admitted to model memory.',
      specs: 'SHA-256 verified · Finite float32 gate · Geometry match',
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-[#DFE9F5] p-6 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-wider">
            <Scan className="w-4 h-4" />
            <span>Volumetric Image Preprocessing</span>
          </div>
          <h2 className="text-xl font-bold text-[#142B4E] tracking-tight mt-1">
            Rigorous 3D Preprocessing &amp; Quality Control Pipeline
          </h2>
          <p className="text-xs text-slate-500 mt-1 max-w-3xl leading-relaxed">
            Standardized mathematical tensor extraction according to the audited pipeline contract (<code className="text-[#078BFF] font-mono">tensor541-fa47a143306f74e8</code>), eliminating ad-hoc interpolation and preserving true physical spacing.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold px-3 py-1 bg-blue-50 text-[#078BFF] rounded-full border border-blue-200">
            Pipeline: tensor541-fa47a143306f74e8
          </span>
        </div>
      </div>

      {/* Pipeline Steps Grid */}
      <div className="space-y-4">
        {steps.map((st) => {
          const Icon = st.icon;
          return (
            <div
              key={st.step}
              className="p-4 sm:p-5 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors flex flex-col sm:flex-row items-start gap-4"
            >
              {/* Number and Icon */}
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-sm font-extrabold font-mono text-slate-300">
                  {st.step}
                </span>
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{backgroundColor: `${st.color}15`, color: st.color}}
                >
                  <Icon className="w-5 h-5" />
                </div>
              </div>

              {/* Step Info */}
              <div className="flex-1 space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="text-sm font-bold text-[#142B4E]">{st.title}</h3>
                  <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 bg-white border border-slate-200 rounded-md text-slate-600 shrink-0">
                    {st.specs}
                  </span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed font-normal">
                  {st.details}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* QC Scope Disclaimer */}
      <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
        <AlertCircle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong className="text-slate-800">Quality Control Boundary:</strong> Image quality gates verify spatial resolution, non-zero mask support, and finite numerical values on submission. Upstream DICOM series selection and skull-stripping review (via SynthStrip/SynthSeg) are audited prerequisites before reviewed NIfTI or tensor admission.
        </div>
      </div>
    </div>
  );
}
