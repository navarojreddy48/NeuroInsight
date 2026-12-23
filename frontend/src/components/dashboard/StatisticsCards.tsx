import {Layers, Scan, Activity, Network} from 'lucide-react';

import results from '../../data/modelResults.json';

export default function StatisticsCards() {
  const cards = [
    {
      title: "Kinds of data",
      value: "3",
      subtitle: "MRI, PET and clinical scores",
      icon: Layers,
      color: '#078BFF',
      iconBg: 'bg-[#078BFF]/10 text-[#078BFF]',
      badge: "Inputs",
    },
    {
      title: "Brain regions",
      value: "17",
      subtitle: "Measured on both MRI and PET",
      icon: Scan,
      color: '#078BFF',
      iconBg: 'bg-[#078BFF]/10 text-[#078BFF]',
      badge: "Scans",
    },
    {
      title: "CN vs AD accuracy",
      value: `${results.main[0].accuracy.toFixed(1)}%`,
      subtitle: "On 82 new participants",
      icon: Activity,
      color: '#8B5CF6',
      iconBg: 'bg-purple-100 text-[#8B5CF6]',
      badge: "Tested",
    },
    {
      title: "CN vs MCI vs AD accuracy",
      value: `${results.main[1].accuracy.toFixed(1)}%`,
      subtitle: `This tool, on ${results.main[1].n} held-out participants`,
      icon: Network,
      color: '#08D9F2',
      iconBg: 'bg-cyan-100 text-[#08D9F2]',
      badge: "Tested",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.title}
            className="p-6 rounded-2xl bg-white border border-[#DFE9F5] shadow-xs hover:shadow-md transition-all duration-200 transform hover:-translate-y-0.5 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl ${card.iconBg} flex items-center justify-center`}>
                <Icon size={24} strokeWidth={2.2} />
              </div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#F3F7FD] border border-[#DFE9F5]">
                {card.badge}
              </span>
            </div>

            <div className="space-y-1">
              <div className="text-2xl lg:text-3xl font-extrabold text-[#142B4E] tracking-tight">
                {card.value}
              </div>
              <div className="text-xs font-bold text-[#142B4E]">
                {card.title}
              </div>
              <div className="text-xs text-slate-400 font-medium">
                {card.subtitle}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
