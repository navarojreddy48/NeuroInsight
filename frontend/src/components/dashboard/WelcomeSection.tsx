import {Calendar, Database} from 'lucide-react';

export default function WelcomeSection() {
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-2 border-b border-[#DFE9F5]/80">
      {/* Left: Section narrative */}
      <div className="space-y-1.5">
        <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-[#078BFF]/10 text-[#078BFF] text-[10px] font-extrabold uppercase tracking-widest border border-[#078BFF]/20">
          NEUROINSIGHT ANALYTICS
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#142B4E] tracking-tight">
          Clinical Research Dashboard
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-2xl font-normal leading-relaxed">
          Monitor multimodal brain imaging research, prediction activity, and AI inference specifications from one unified workspace.
        </p>
      </div>

      {/* Right: Date and Cohort Badge */}
      <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
        {/* Date display */}
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#DFE9F5] shadow-xs text-xs font-semibold text-slate-600">
          <Calendar size={14} className="text-[#078BFF]" />
          <span>{currentDate}</span>
        </div>

        {/* Research Pipeline Status Badge */}
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#071A36] text-white border border-[#0B2B55] shadow-xs text-xs font-bold">
          <Database size={14} className="text-[#08D9F2]" />
          <span>Multimodal Pipeline Active</span>
        </div>
      </div>
    </div>
  );
}

