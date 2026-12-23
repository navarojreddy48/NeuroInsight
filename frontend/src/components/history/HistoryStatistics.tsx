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
      iconColor: 'text-accent',
      iconBg: 'bg-accent/10 border-accent/20',
      badge: 'All Sessions',
      badgeColor: 'text-accent bg-accent/10',
    },
    {
      label: 'Completed Inferences',
      value: completed,
      subtext: `${completionRate}% completion rate`,
      icon: CheckCircle2,
      iconColor: 'text-cn',
      iconBg: 'bg-cn/8 border-cn/25',
      badge: `${completionRate}% Done`,
      badgeColor: 'text-cn bg-cn/8 border border-cn/25',
    },
    {
      label: 'Processing / In-Queue',
      value: processing,
      subtext: processing > 0 ? 'Active inference pipeline' : 'No active jobs',
      icon: Clock,
      iconColor: 'text-amber-600',
      iconBg: 'bg-amber-50 border-amber-200',
      badge: processing > 0 ? 'Active' : 'Idle',
      badgeColor: processing > 0 ? 'text-amber-700 bg-amber-50 border border-amber-200' : 'text-ink-3 bg-ink/6',
    },
    {
      label: 'Failed / Interrupted',
      value: failed,
      subtext: failed > 0 ? 'Requires session review' : 'Zero pipeline faults',
      icon: AlertTriangle,
      iconColor: 'text-rose-600',
      iconBg: 'bg-rose-50 border-rose-200',
      badge: failed > 0 ? `${failed} Issues` : 'Clean',
      badgeColor: failed > 0 ? 'text-rose-700 bg-rose-50 border border-rose-200' : 'text-ink-3 bg-ink/6',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {statCards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div
            key={idx}
            className="glass p-5 flex flex-col justify-between transition-all duration-200 hover:border-accent/30"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <span className="text-[0.8125rem] font-semibold text-ink-3">
                  {card.label}
                </span>
                <div className="text-2xl sm:text-3xl font-semibold text-ink">
                  {card.value}
                </div>
              </div>
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center border ${card.iconBg}`}>
                <Icon size={20} className={card.iconColor} />
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-line flex items-center justify-between text-[0.8125rem] text-ink-3">
              <span className="truncate">{card.subtext}</span>
              <span className={`px-2 py-0.5 rounded-full text-[0.8125rem] font-semibold whitespace-nowrap ${card.badgeColor}`}>
                {card.badge}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
