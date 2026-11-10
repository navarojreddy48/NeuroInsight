import {Users, Scan, Layers, Network} from 'lucide-react';

export default function StatisticsCards() {
  const cards = [
    {
      title: 'Total Research Subjects',
      value: '300',
      subtitle: 'Balanced Research Cohort',
      icon: Users,
      color: '#078BFF',
      iconBg: 'bg-[#078BFF]/10 text-[#078BFF]',
      badge: 'N = 300',
    },
    {
      title: 'T1 MRI Scans',
      value: '300',
      subtitle: 'Structural Brain Imaging',
      icon: Scan,
      color: '#078BFF',
      iconBg: 'bg-[#078BFF]/10 text-[#078BFF]',
      badge: 'Volumetric',
    },
    {
      title: '18F-AV45 PET Scans',
      value: '300',
      subtitle: 'Amyloid Imaging',
      icon: Layers,
      color: '#8B5CF6',
      iconBg: 'bg-purple-100 text-[#8B5CF6]',
      badge: 'Tracer SUVR',
    },
    {
      title: 'Prediction Classes',
      value: '3',
      subtitle: 'CN · MCI · AD',
      icon: Network,
      color: '#08D9F2',
      iconBg: 'bg-cyan-100 text-[#08D9F2]',
      badge: 'Tri-Class',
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
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#F3F7FD] border border-[#DFE9F5]">
                {card.badge}
              </span>
            </div>

            <div className="space-y-1">
              <div className="text-3xl font-extrabold text-[#142B4E] tracking-tight">
                {card.value}
              </div>
              <div className="text-xs font-bold text-[#142B4E]">
                {card.title}
              </div>
              <div className="text-[11px] text-slate-400 font-medium">
                {card.subtitle}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

