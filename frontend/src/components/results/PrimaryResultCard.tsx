import {AlertTriangle, CheckCircle, AlertCircle, Info, Brain} from 'lucide-react';
import type {TargetClass, PredictionResult} from '../../types';

interface PrimaryResultCardProps {
  result: PredictionResult;
  createdTimestamp?: number;
}

export default function PrimaryResultCard({result, createdTimestamp}: PrimaryResultCardProps) {
  const predictedClass: TargetClass = result.predicted_class || 'CN';
  const confidence = result.probabilities && result.probabilities[predictedClass] !== undefined
    ? Math.round(result.probabilities[predictedClass] * 1000) / 10
    : 0;

  const categoryMeta: Record<TargetClass, {
    code: string;
    fullName: string;
    description: string;
    badgeBg: string;
    textColor: string;
    borderColor: string;
    accentColor: string;
    icon: typeof CheckCircle;
  }> = {
    CN: {
      code: 'CN',
      fullName: 'Cognitively Normal',
      description: 'Preserved neurocognitive profile with normal ventricular volume and absence of elevated cortical amyloid radiotracer retention.',
      badgeBg: 'bg-emerald-500/10',
      textColor: 'text-emerald-700',
      borderColor: 'border-emerald-200',
      accentColor: '#10B981',
      icon: CheckCircle,
    },
    MCI: {
      code: 'MCI',
      fullName: 'Mild Cognitive Impairment',
      description: 'Measurable cognitive deficit exceeding normal aging baseline, with moderate tracer uptake or early hippocampal parenchymal shifts.',
      badgeBg: 'bg-amber-500/10',
      textColor: 'text-amber-700',
      borderColor: 'border-amber-200',
      accentColor: '#F59E0B',
      icon: AlertTriangle,
    },
    AD: {
      code: 'AD',
      fullName: "Alzheimer's Disease",
      description: 'Advanced neurodegenerative pathology characterized by significant temporoparietal cortical atrophy and elevated amyloid radiotracer retention.',
      badgeBg: 'bg-rose-500/10',
      textColor: 'text-rose-700',
      borderColor: 'border-rose-200',
      accentColor: '#EF4444',
      icon: AlertCircle,
    },
  };

  const current = categoryMeta[predictedClass];
  const Icon = current.icon;
  const formattedTime = createdTimestamp
    ? new Date(createdTimestamp * 1000).toLocaleString()
    : 'Audited Model Session';

  return (
    <div className="bg-white rounded-2xl border border-[#DFE9F5] p-6 shadow-xs flex flex-col justify-between space-y-5 h-full relative overflow-hidden">
      {/* Top Accent Gradient Bar */}
      <div
        className="absolute top-0 left-0 right-0 h-1.5"
        style={{backgroundColor: current.accentColor}}
      />

      <div className="space-y-4">
        {/* Section Pill */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain size={16} className="text-[#078BFF]" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Primary Diagnostic Classification
            </span>
          </div>
          <span className="text-[10px] font-mono text-slate-400">
            Multimodal ResNet3D Late-Fusion
          </span>
        </div>

        {/* Hero Diagnostic Badge */}
        <div className={`p-5 rounded-2xl border ${current.badgeBg} ${current.borderColor} flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
          <div className="flex items-center gap-4">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-extrabold text-xl shadow-md shrink-0"
              style={{backgroundColor: current.accentColor}}
            >
              <Icon size={28} strokeWidth={2.5} />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold uppercase tracking-widest text-slate-500">
                  Predicted Category
                </span>
                <span className={`text-xs font-black px-2 py-0.5 rounded-md ${current.badgeBg} ${current.textColor} border ${current.borderColor}`}>
                  {current.code}
                </span>
              </div>
              <h2 className="text-2xl font-black text-[#0B2B55] tracking-tight">
                {current.fullName}
              </h2>
            </div>
          </div>

          {/* Confidence Badge */}
          <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center border-t sm:border-t-0 sm:border-l border-slate-200/80 pt-3 sm:pt-0 sm:pl-5">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Ensemble Confidence
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-black text-[#0B2B55] tracking-tight">
                {confidence}%
              </span>
            </div>
            <span className="text-[10px] text-emerald-600 font-bold hidden sm:block">
              Calibrated Softmax
            </span>
          </div>
        </div>

        {/* Narrative Description */}
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          {current.description}
        </p>

        {/* Metadata Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-xs">
          <div>
            <span className="text-[10px] text-slate-400 block font-semibold">Model Identification</span>
            <span className="font-bold text-[#0B2B55]">ResNet3D Late-Fusion v2</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block font-semibold">Analysis Timestamp</span>
            <span className="font-semibold text-slate-700">{formattedTime}</span>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <span className="text-[10px] text-slate-400 block font-semibold">Model SHA256 Checksum</span>
            <span className="font-mono text-[11px] text-slate-600 truncate block" title={result.model_sha256}>
              {result.model_sha256.slice(0, 12)}...
            </span>
          </div>
        </div>
      </div>

      {/* Informational Research Disclaimer */}
      <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-start gap-2.5 text-xs text-slate-600">
        <Info size={16} className="text-[#078BFF] shrink-0 mt-0.5" />
        <p className="text-[11px] leading-relaxed">
          <strong>Research Disclaimer:</strong> AI-generated research prediction. This output is intended for neuroscience research and is not a substitute for professional clinical diagnosis.
        </p>
      </div>
    </div>
  );
}
