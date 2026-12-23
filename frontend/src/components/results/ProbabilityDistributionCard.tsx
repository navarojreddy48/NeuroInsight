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
      color: 'text-cn',
      barColor: 'bg-cn',
      bgColor: 'bg-cn/8',
      borderColor: 'border-cn/25',
    },
    {
      key: 'MCI',
      name: 'Mild Cognitive Impairment (MCI)',
      subtitle: 'Early amnestic / non-amnestic shift',
      color: 'text-mci',
      barColor: 'bg-mci',
      bgColor: 'bg-mci/8',
      borderColor: 'border-mci/25',
    },
    {
      key: 'AD',
      name: "Alzheimer's Disease (AD)",
      subtitle: 'Probable AD neurodegeneration',
      color: 'text-ad',
      barColor: 'bg-ad',
      bgColor: 'bg-ad/8',
      borderColor: 'border-ad/25',
    },
  ];

  return (
    <div className="glass p-6 flex flex-col justify-between space-y-5 h-full">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line pb-3">
          <div className="flex items-center gap-2">
            <BarChart3 size={18} className="text-accent" />
            <div>
              <h3 className="text-lg font-semibold text-ink">
                Class Probability Distribution
              </h3>
              <p className="text-[0.8125rem] text-ink-3">
                How strongly the model matched each group.
              </p>
            </div>
          </div>
          <span className="text-[0.8125rem] font-mono text-ink-3 bg-ink/6 px-2.5 py-0.5 rounded-full border border-line">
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
                  isHighest ? `${cls.bgColor} ${cls.borderColor} shadow-2xs` : 'bg-white/45 border-line'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[0.8125rem] font-semibold text-ink">
                      {cls.name}
                    </span>
                    {isHighest && (
                      <span className="inline-flex items-center gap-1 text-[0.8125rem] font-semibold px-2 py-0.5 rounded-md bg-accent text-white">
                        <CheckCircle2 size={11} /> Predicted Target
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-1.5 font-mono">
                    <span className={`text-lg font-semibold ${isHighest ? cls.color : 'text-ink'}`}>
                      {percent >= 99.9 ? 'over 99.9' : percent < 0.1 ? 'under 0.1' : percent.toFixed(1)}%
                    </span>
                    <span className="text-[0.8125rem] text-ink-3">
                      ({rawProb.toFixed(4)})
                    </span>
                  </div>
                </div>

                {/* Progress Track */}
                <div className="w-full bg-ink/10 rounded-full h-2.5 overflow-hidden">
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
      <div className="pt-2 text-[0.8125rem] text-ink-3 border-t border-line flex items-center justify-between">
        <span>These are model outputs, not a person’s chance of having a disease.</span>
      </div>
    </div>
  );
}

