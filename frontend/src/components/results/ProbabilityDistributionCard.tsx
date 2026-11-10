import {BarChart3, CheckCircle2} from 'lucide-react';
import type {TargetClass} from '../../types';

interface ProbabilityDistributionCardProps {
  probabilities: Record<TargetClass, number>;
  predictedClass: TargetClass;
}

export default function ProbabilityDistributionCard({
  probabilities,
  predictedClass,
}: ProbabilityDistributionCardProps) {
  const classes: {
    key: TargetClass;
    name: string;
    subtitle: string;
    color: string;
    barColor: string;
    bgColor: string;
    borderColor: string;
  }[] = [
    {
      key: 'CN',
      name: 'Cognitively Normal (CN)',
      subtitle: 'Preserved cognitive baseline',
      color: 'text-emerald-700',
      barColor: 'bg-emerald-500',
      bgColor: 'bg-emerald-50/60',
      borderColor: 'border-emerald-200',
    },
    {
      key: 'MCI',
      name: 'Mild Cognitive Impairment (MCI)',
      subtitle: 'Early amnestic / non-amnestic shift',
      color: 'text-amber-700',
      barColor: 'bg-amber-500',
      bgColor: 'bg-amber-50/60',
      borderColor: 'border-amber-200',
    },
    {
      key: 'AD',
      name: "Alzheimer's Disease (AD)",
      subtitle: 'Probable AD neurodegeneration',
      color: 'text-rose-700',
      barColor: 'bg-rose-500',
      bgColor: 'bg-rose-50/60',
      borderColor: 'border-rose-200',
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-[#DFE9F5] p-6 shadow-xs flex flex-col justify-between space-y-5 h-full">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <BarChart3 size={18} className="text-[#078BFF]" />
            <div>
              <h3 className="text-base font-extrabold text-[#0B2B55]">
                Class Probability Distribution
              </h3>
              <p className="text-xs text-slate-500">
                Normalized Softmax probabilities across diagnostic targets.
              </p>
            </div>
          </div>
          <span className="text-[10px] font-mono text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full border border-slate-200">
            &Sigma; = 1.000
          </span>
        </div>

        {/* Probability Bars */}
        <div className="space-y-4 pt-1">
          {classes.map((cls) => {
            const rawProb = probabilities[cls.key] !== undefined ? probabilities[cls.key] : 0;
            const percent = Math.round(rawProb * 1000) / 10;
            const isHighest = cls.key === predictedClass;

            return (
              <div
                key={cls.key}
                className={`p-3.5 rounded-xl border transition-all ${
                  isHighest ? `${cls.bgColor} ${cls.borderColor} shadow-2xs` : 'bg-[#F8FAFC] border-slate-200/80'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-[#142B4E]">
                      {cls.name}
                    </span>
                    {isHighest && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-[#078BFF] text-white">
                        <CheckCircle2 size={11} /> Predicted Target
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-1.5 font-mono">
                    <span className={`text-base font-black ${isHighest ? cls.color : 'text-[#0B2B55]'}`}>
                      {percent.toFixed(1)}%
                    </span>
                    <span className="text-[10px] text-slate-400">
                      ({rawProb.toFixed(4)})
                    </span>
                  </div>
                </div>

                {/* Progress Track */}
                <div className="w-full bg-slate-200/80 rounded-full h-2.5 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${cls.barColor}`}
                    style={{width: `${Math.max(percent, 1.5)}%`}}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Explanatory Footer */}
      <div className="pt-2 text-[11px] text-slate-500 border-t border-slate-100 flex items-center justify-between">
        <span>Late-Fusion Weighting: Equal distribution (33.3% MRI · 33.3% PET · 33.3% Clinical)</span>
        <span className="font-mono text-slate-400">Temperature = 1.0</span>
      </div>
    </div>
  );
}

