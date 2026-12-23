import {PieChart, Info} from 'lucide-react';
import type {Job} from '../../types';

interface HistoryDistributionProps {
  jobs: Job[];
}

export default function HistoryDistribution({jobs}: HistoryDistributionProps) {
  const completedJobs = jobs.filter((j) => j.status === 'completed' && j.predicted_class);
  const totalCompleted = completedJobs.length;

  const cnCount = completedJobs.filter((j) => j.predicted_class === 'CN').length;
  const mciCount = completedJobs.filter((j) => j.predicted_class === 'MCI').length;
  const adCount = completedJobs.filter((j) => j.predicted_class === 'AD').length;

  const cnPct = totalCompleted > 0 ? Math.round((cnCount / totalCompleted) * 100) : 0;
  const mciPct = totalCompleted > 0 ? Math.round((mciCount / totalCompleted) * 100) : 0;
  // ensure percentages look clean even with rounding
  const adPct = totalCompleted > 0 ? Math.max(0, 100 - cnPct - mciPct) : 0;

  return (
    <div className="glass p-5 space-y-4">
      {/* Title & Explanatory Subtitle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-accent/8 flex items-center justify-center text-accent">
            <PieChart size={16} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-ink">
              Recorded Analyses Breakdown
            </h3>
            <p className="text-[0.8125rem] text-ink-3">
              Distribution of diagnostic classifications for completed sessions in this repository.
            </p>
          </div>
        </div>

        {/* Distinct Cohort Disclaimer Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/45 border border-line text-[0.8125rem] text-ink-3 font-medium">
          <Info size={12} className="text-accent shrink-0" />
          <span>Local store metrics from completed analyses</span>
        </div>
      </div>

      {totalCompleted === 0 ? (
        <div className="py-4 text-center text-[0.8125rem] text-ink-3 bg-white/45 rounded-xl border border-dashed border-line">
          Awaiting completed analyses to calculate local diagnostic distribution.
        </div>
      ) : (
        <div className="space-y-3 pt-1">
          {/* Segmented Horizontal Progress Bar */}
          <div className="h-3 w-full bg-ink/6 rounded-full overflow-hidden flex shadow-inner">
            {cnPct > 0 && (
              <div
                style={{width: `${cnPct}%`}}
                className="bg-cn h-full transition-all duration-500 relative group"
                title={`Cognitively Normal (CN): ${cnCount} (${cnPct}%)`}
              />
            )}
            {mciPct > 0 && (
              <div
                style={{width: `${mciPct}%`}}
                className="bg-mci h-full transition-all duration-500 relative group"
                title={`Mild Cognitive Impairment (MCI): ${mciCount} (${mciPct}%)`}
              />
            )}
            {adPct > 0 && (
              <div
                style={{width: `${adPct}%`}}
                className="bg-ad h-full transition-all duration-500 relative group"
                title={`Alzheimer's Disease (AD): ${adCount} (${adPct}%)`}
              />
            )}
          </div>

          {/* Metric Legend Items */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            {/* CN */}
            <div className="flex items-center justify-between p-3 rounded-2xl bg-cn/5 border border-cn/20">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cn" />
                <span className="text-[0.8125rem] font-semibold text-ink">CN (Normal)</span>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-sm font-semibold text-cn">{cnCount}</span>
                <span className="text-[0.8125rem] text-ink-3">({cnPct}%)</span>
              </div>
            </div>

            {/* MCI */}
            <div className="flex items-center justify-between p-3 rounded-2xl bg-mci/5 border border-mci/20">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-mci" />
                <span className="text-[0.8125rem] font-semibold text-ink">MCI (Impaired)</span>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-sm font-semibold text-mci">{mciCount}</span>
                <span className="text-[0.8125rem] text-ink-3">({mciPct}%)</span>
              </div>
            </div>

            {/* AD */}
            <div className="flex items-center justify-between p-3 rounded-2xl bg-ad/8 border border-ad/25">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-ad" />
                <span className="text-[0.8125rem] font-semibold text-ink">AD (Alzheimer's)</span>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-sm font-semibold text-ad">{adCount}</span>
                <span className="text-[0.8125rem] text-ink-3">({adPct}%)</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
