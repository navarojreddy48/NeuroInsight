import {AlertTriangle, CheckCircle, AlertCircle, Info, Brain} from 'lucide-react';
import {modelName as nameOf} from '../../data/modelName';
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

  const modelName = nameOf(result);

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
      description: 'The inputs were closest to those of cognitively normal participants in the training data.',
      badgeBg: 'bg-cn/8',
      textColor: 'text-cn',
      borderColor: 'border-cn/25',
      accentColor: '#096a49',
      icon: CheckCircle,
    },
    MCI: {
      code: 'MCI',
      fullName: 'Mild Cognitive Impairment',
      description: 'The inputs were closest to those of participants with mild cognitive impairment in the training data.',
      badgeBg: 'bg-mci/8',
      textColor: 'text-mci',
      borderColor: 'border-mci/25',
      accentColor: '#0057bb',
      icon: AlertTriangle,
    },
    AD: {
      code: 'AD',
      fullName: "Alzheimer's Disease",
      description: 'The inputs were closest to those of participants with Alzheimer’s disease in the training data.',
      badgeBg: 'bg-ad/8',
      textColor: 'text-ad',
      borderColor: 'border-ad/25',
      accentColor: '#6d3fd0',
      icon: AlertCircle,
    },
  };

  const current = categoryMeta[predictedClass];
  const Icon = current.icon;
  const formattedTime = createdTimestamp
    ? new Date(createdTimestamp * 1000).toLocaleString()
    : 'Audited Model Session';

  return (
    <div className="glass p-6 flex flex-col justify-between space-y-5 h-full relative overflow-hidden">
      <div className="space-y-4">
        {/* Section Pill */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain size={16} className="text-accent" />
            <span className="text-[0.8125rem] font-semibold text-ink-3">
              Main result
            </span>
          </div>
          <span className="text-[0.8125rem] font-mono text-ink-3">
            {modelName}
          </span>
        </div>

        {/* Hero Diagnostic Badge */}
        <div className={`p-5 rounded-2xl border ${current.badgeBg} ${current.borderColor} flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
          <div className="flex items-center gap-4">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-semibold text-xl shrink-0"
              style={{backgroundColor: current.accentColor}}
            >
              <Icon size={28} strokeWidth={2.5} />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-[0.8125rem] font-semibold text-ink-3">
                  Closest group
                </span>
                <span className={`text-[0.8125rem] font-semibold px-2 py-0.5 rounded-md ${current.badgeBg} ${current.textColor} border ${current.borderColor}`}>
                  {current.code}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
                {current.fullName}
              </h2>
            </div>
          </div>

          {/* Confidence Badge */}
          <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center border-t sm:border-t-0 sm:border-l border-line pt-3 sm:pt-0 sm:pl-5">
            <span className="text-[0.8125rem] font-semibold text-ink-3">
              Model Probability
            </span>
            <div className="flex items-baseline gap-1">
              <span className="display text-5xl">
                {confidence >= 99.9 ? 'over 99.9' : confidence}%
              </span>
            </div>
            <span className="text-[0.8125rem] text-ink-3 font-semibold hidden sm:block">
              Not a calibrated risk
            </span>
          </div>
        </div>

        {/* Narrative Description */}
        <p className="text-[0.8125rem] sm:text-sm text-ink-2 leading-relaxed">
          {current.description}
        </p>

        {/* Metadata Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2 border-t border-line text-[0.8125rem]">
          <div>
            <span className="text-[0.8125rem] text-ink-3 block font-semibold">Model Identification</span>
            <span className="font-semibold text-ink">{modelName}</span>
          </div>
          <div>
            <span className="text-[0.8125rem] text-ink-3 block font-semibold">Analysis Timestamp</span>
            <span className="font-semibold text-ink-2">{formattedTime}</span>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <span className="text-[0.8125rem] text-ink-3 block font-semibold">Model SHA256 Checksum</span>
            <span className="font-mono text-[0.8125rem] text-ink-2 truncate block" title={result.model_sha256}>
              {result.model_sha256.slice(0, 12)}...
            </span>
          </div>
        </div>
      </div>

      {/* Informational Research Disclaimer */}
      <div className="p-3.5 rounded-2xl bg-white/45 border border-line flex items-start gap-2.5 text-[0.8125rem] text-ink-2">
        <Info size={16} className="text-accent shrink-0 mt-0.5" />
        <p className="text-[0.8125rem] leading-relaxed">
          <strong>Research Disclaimer:</strong> AI-generated research prediction. This output is intended for neuroscience research and is not a substitute for professional clinical diagnosis.
        </p>
      </div>
    </div>
  );
}
