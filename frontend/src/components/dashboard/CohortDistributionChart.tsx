import {GitMerge, CheckCircle2} from 'lucide-react';

export default function CohortDistributionChart() {
  const workflowSteps = [
    {
      step: '01',
      title: "Upload",
      desc: "You provide an MRI, an AV45 PET and clinical scores.",
      badge: "You",
      color: 'border-blue-200 bg-blue-50/50 text-[#078BFF]',
    },
    {
      step: '02',
      title: "Measure",
      desc: "The brain is divided into regions, and the PET is lined up with the MRI.",
      badge: "Longest step",
      color: 'border-cyan-200 bg-cyan-50/50 text-[#08D9F2]',
    },
    {
      step: '03',
      title: "Predict",
      desc: "The deep-learning network estimates the closest group.",
      badge: "Seconds",
      color: 'border-purple-200 bg-purple-50/50 text-[#8B5CF6]',
    },
    {
      step: '04',
      title: "Explain",
      desc: "Brain maps and charts show what moved the result.",
      badge: "Seconds",
      color: 'border-emerald-200 bg-emerald-50/50 text-emerald-600',
    },
  ];

  return (
    <div className="p-7 rounded-2xl bg-white border border-[#DFE9F5] shadow-xs flex flex-col justify-between space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <GitMerge className="w-5 h-5 text-[#078BFF]" />
            <h3 className="text-base font-extrabold text-[#142B4E]">
              How an analysis works
            </h3>
          </div>
          <span className="text-xs font-bold text-[#078BFF] bg-[#F3F7FD] px-2.5 py-0.5 rounded-full border border-[#DFE9F5]">
            4 steps
          </span>
        </div>
        <p className="text-xs text-slate-500">
          From your scans to an explained result.
        </p>
      </div>

      {/* Sequential Workflow Steps */}
      <div className="space-y-3">
        {workflowSteps.map((item) => (
          <div
            key={item.step}
            className={`p-3.5 rounded-xl border ${item.color} flex items-start gap-3 transition-colors`}
          >
            <div className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center font-mono font-bold text-xs text-slate-700 shrink-0 shadow-2xs">
              {item.step}
            </div>
            <div className="space-y-0.5 min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#142B4E] truncate">
                  {item.title}
                </span>
                <span className="text-xs font-bold uppercase tracking-wider px-1.5 py-0.2 rounded bg-white/80 border border-slate-200 text-slate-600 shrink-0">
                  {item.badge}
                </span>
              </div>
              <p className="text-xs text-slate-500 leading-snug">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Footer info */}
      <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <span className="flex items-center gap-1.5">
          <CheckCircle2 size={13} className="text-emerald-500" />
          <span>Runs on this computer only</span>
        </span>
        <span className="font-mono text-slate-400 text-xs">
          Several minutes
        </span>
      </div>
    </div>
  );
}
