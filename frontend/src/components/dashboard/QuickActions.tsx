import {Brain, History, BookOpen, ArrowRight} from 'lucide-react';
import {Link} from 'react-router-dom';

export default function QuickActions() {
  const actions = [
    {
      title: 'New Brain Analysis',
      description: 'Upload MRI and PET images for AI inference.',
      icon: Brain,
      path: '/about', // Until analysis page is implemented in Phase 4
      color: '#078BFF',
      iconBg: 'bg-[#078BFF]/10 text-[#078BFF]',
      borderHover: 'hover:border-[#078BFF]/50',
    },
    {
      title: 'View Analysis History',
      description: 'Explore previously completed prediction jobs.',
      icon: History,
      path: '/dashboard',
      color: '#08D9F2',
      iconBg: 'bg-cyan-100 text-[#08D9F2]',
      borderHover: 'hover:border-[#08D9F2]/50',
    },
    {
      title: 'Research Methodology',
      description: 'Understand the multimodal model architecture.',
      icon: BookOpen,
      path: '/about',
      color: '#8B5CF6',
      iconBg: 'bg-purple-100 text-[#8B5CF6]',
      borderHover: 'hover:border-purple-300',
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-extrabold text-[#142B4E]">
          Quick Actions
        </h3>
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
          Direct Shortcuts
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {actions.map((act) => {
          const Icon = act.icon;
          return (
            <Link
              key={act.title}
              to={act.path}
              className={`group p-5 rounded-2xl bg-white border border-[#DFE9F5] shadow-xs ${act.borderHover} hover:shadow-md transition-all duration-200 flex items-center justify-between transform hover:-translate-y-0.5`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-11 h-11 rounded-xl ${act.iconBg} flex items-center justify-center shrink-0 transition-transform group-hover:scale-105`}>
                  <Icon size={22} strokeWidth={2.2} />
                </div>
                <div className="space-y-0.5">
                  <h4 className="text-sm font-bold text-[#142B4E] group-hover:text-[#078BFF] transition-colors">
                    {act.title}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {act.description}
                  </p>
                </div>
              </div>

              <div className="w-8 h-8 rounded-xl bg-[#F3F7FD] text-slate-400 group-hover:text-[#078BFF] group-hover:bg-blue-50 flex items-center justify-center transition-colors shrink-0">
                <ArrowRight size={14} className="transform group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
