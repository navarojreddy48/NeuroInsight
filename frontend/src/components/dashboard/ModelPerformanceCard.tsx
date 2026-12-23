import {Cpu, ShieldCheck, CheckCircle2} from 'lucide-react';

export default function ModelPerformanceCard() {

  const specs = [
    {
      label: "CN vs MCI vs AD",
      value: "Hybrid deep-learning network: 3D MRI and PET networks and region features, fused with age, sex, education, APOE4, MMSE, ADAS-Cog and CDR",
      badge: "Main result",
      color: 'border-blue-200 bg-blue-50/40',
    },
    {
      label: "CN vs AD",
      value: "Regional model on MRI and PET features with age, sex, education and APOE4. No cognitive tests",
      badge: "Main result",
      color: 'border-cyan-200 bg-cyan-50/40',
    },
    {
      label: "Explainability",
      value: "SHAP values for every input, which add up to the model’s score, and regional maps on the person’s own MRI and PET",
      badge: "SHAP + maps",
      color: 'border-purple-200 bg-purple-50/40',
    },
    {
      label: "3D Grad-CAM",
      value: "From the 3D MRI and PET networks inside the hybrid network; each map explains its own network",
      badge: "3D networks",
      color: 'border-amber-200 bg-amber-50/40',
    },
  ];

  return (
    <div className="p-7 rounded-2xl bg-white border border-[#DFE9F5] shadow-xs flex flex-col justify-between space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-[#078BFF]" />
            <h3 className="text-base font-extrabold text-[#142B4E]">
              Models in use
            </h3>
          </div>

          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
            <ShieldCheck size={12} />
            <span>Fixed before testing</span>
          </span>
        </div>
        <p className="text-xs text-slate-500">
          The classification and explainability stages of the pipeline, as they run now.
        </p>
      </div>

      {/* Specifications Grid */}
      <div className="space-y-3">
        {specs.map((item) => (
          <div
            key={item.label}
            className={`p-3.5 rounded-xl border ${item.color} space-y-1`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#142B4E]">
                {item.label}
              </span>
              <span className="text-xs font-mono font-bold text-slate-600 bg-white/80 px-2 py-0.5 rounded border border-slate-200">
                {item.badge}
              </span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Footer Info */}
      <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <span className="flex items-center gap-1.5">
          <CheckCircle2 size={13} className="text-emerald-500" />
          <span>Model files are checked at start-up</span>
        </span>
        <span className="font-mono text-slate-400 text-xs">
          Research use only
        </span>
      </div>
    </div>
  );
}
