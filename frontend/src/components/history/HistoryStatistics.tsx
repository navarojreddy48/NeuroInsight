import {Layers, CheckCircle2, Clock, AlertTriangle} from 'lucide-react';

interface HistoryStatisticsProps {
  total: number;
  completed: number;
  processing: number;
  failed: number;
}

export default function HistoryStatistics({
  total,
  completed,
  processing,
  failed,
}: HistoryStatisticsProps) {
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  const statCards = [
    {
      label: 'Total Analyses',
      value: total,
      subtext: 'Archived inference sessions',
      icon: Layers,
      iconColor: 'text-[#078BFF]',
      iconBg: 'bg-[#078BFF]/10 border-[#078BFF]/20',
      badge: 'All Sessions',
      badgeColor: 'text-[#078BFF] bg-[#078BFF]/10',
    },
    {
      label: 'Completed Inferences',
      value: completed,
      subtext: `${completionRate}% completion rate`,
      icon: CheckCircle2,
      iconColor: 'text-emerald-600',
      iconBg: 'bg-emerald-50 border-emerald-200',
      badge: `${completionRate}% Done`,
      badgeColor: 'text-emerald-700 bg-emerald-50 border border-emerald-200',
    },
    {
      label: 'Processing / In-Queue',
      value: processing,
      subtext: processing > 0 ? 'Active inference pipeline' : 'No active jobs',
      icon: Clock,
      iconColor: 'text-amber-600',
      iconBg: 'bg-amber-50 border-amber-200',
      badge: processing > 0 ? 'Active' : 'Idle',
      badgeColor: processing > 0 ? 'text-amber-700 bg-amber-50 border border-amber-200' : 'text-slate-500 bg-slate-100',
    },
    {
      label: 'Failed / Interrupted',
      value: failed,
      subtext: failed > 0 ? 'Requires session review' : 'Zero pipeline faults',
      icon: AlertTriangle,
      iconColor: 'text-rose-600',
      iconBg: 'bg-rose-50 border-rose-200',
      badge: failed > 0 ? `${failed} Issues` : 'Clean',
      badgeColor: failed > 0 ? 'text-rose-700 bg-rose-50 border border-rose-200' : 'text-slate-500 bg-slate-100',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {statCards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div
            key={idx}
            className="p-5 rounded-2xl bg-white border border-[#DFE9F5] shadow-xs flex flex-col justify-between transition-all duration-200 hover:shadow-md hover:border-[#078BFF]/30"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  {card.label}
                </span>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#142B4E]">
                  {card.value}
                </div>
              </div>
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center border ${card.iconBg}`}>
                <Icon size={20} className={card.iconColor} />
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span className="truncate">{card.subtext}</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${card.badgeColor}`}>
                {card.badge}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
