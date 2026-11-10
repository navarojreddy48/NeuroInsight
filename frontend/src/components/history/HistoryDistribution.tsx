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
    <div className="p-5 rounded-2xl bg-white border border-[#DFE9F5] shadow-xs space-y-4">
      {/* Title & Explanatory Subtitle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
            <PieChart size={16} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#142B4E]">
              Recorded Analyses Breakdown
            </h3>
            <p className="text-xs text-slate-500">
              Distribution of diagnostic classifications for completed sessions in this repository.
            </p>
          </div>
        </div>

        {/* Distinct Cohort Disclaimer Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-500 font-medium">
          <Info size={12} className="text-[#078BFF] shrink-0" />
          <span>Local store metrics (distinct from 300-subject balanced training cohort)</span>
        </div>
      </div>

      {totalCompleted === 0 ? (
        <div className="py-4 text-center text-xs text-slate-400 bg-slate-50/60 rounded-xl border border-dashed border-slate-200">
          Awaiting completed analyses to calculate local diagnostic distribution.
        </div>
      ) : (
        <div className="space-y-3 pt-1">
          {/* Segmented Horizontal Progress Bar */}
          <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden flex shadow-inner">
            {cnPct > 0 && (
              <div
                style={{width: `${cnPct}%`}}
                className="bg-[#078BFF] h-full transition-all duration-500 relative group"
                title={`Cognitively Normal (CN): ${cnCount} (${cnPct}%)`}
              />
            )}
            {mciPct > 0 && (
              <div
                style={{width: `${mciPct}%`}}
                className="bg-[#08D9F2] h-full transition-all duration-500 relative group"
                title={`Mild Cognitive Impairment (MCI): ${mciCount} (${mciPct}%)`}
              />
            )}
            {adPct > 0 && (
              <div
                style={{width: `${adPct}%`}}
                className="bg-[#8B5CF6] h-full transition-all duration-500 relative group"
                title={`Alzheimer's Disease (AD): ${adCount} (${adPct}%)`}
              />
            )}
          </div>

          {/* Metric Legend Items */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            {/* CN */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#078BFF]/5 border border-[#078BFF]/20">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#078BFF]" />
                <span className="text-xs font-bold text-[#142B4E]">CN (Normal)</span>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-sm font-extrabold text-[#078BFF]">{cnCount}</span>
                <span className="text-[11px] text-slate-500">({cnPct}%)</span>
              </div>
            </div>

            {/* MCI */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#08D9F2]/5 border border-[#08D9F2]/20">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#08D9F2]" />
                <span className="text-xs font-bold text-[#142B4E]">MCI (Impaired)</span>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-sm font-extrabold text-[#0297a7]">{mciCount}</span>
                <span className="text-[11px] text-slate-500">({mciPct}%)</span>
              </div>
            </div>

            {/* AD */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-purple-50 border border-purple-200">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#8B5CF6]" />
                <span className="text-xs font-bold text-[#142B4E]">AD (Alzheimer's)</span>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-sm font-extrabold text-[#8B5CF6]">{adCount}</span>
                <span className="text-[11px] text-slate-500">({adPct}%)</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
