import {Info, Eye, BarChart2} from 'lucide-react';

export default function ExplainableAISection() {
  const shapFeatures = [
    {name: 'CDR (Global Score 0.5)', value: '+0.102', width: '84%', positive: true, domain: 'Cognitive'},
    {name: 'Amyloid PET (Cortical SUVr)', value: '+0.088', width: '74%', positive: true, domain: 'Imaging'},
    {name: 'ADAS-Cog 13 (Score 11.5)', value: '+0.061', width: '56%', positive: true, domain: 'Cognitive'},
    {name: 'MMSE (Score 26)', value: '-0.064', width: '58%', positive: false, domain: 'Cognitive'},
    {name: 'MRI Features (Hippocampus)', value: '+0.042', width: '42%', positive: true, domain: 'Imaging'},
    {name: 'APOE4 (ε4 Allele Carrier)', value: '+0.015', width: '22%', positive: true, domain: 'Genetic'},
  ];

  return (
    <section id="explainability" className="bg-white py-24 sm:py-32 px-6 lg:px-12 text-[#10264A]">
      <div className="max-w-[1400px] mx-auto space-y-16">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-[#078BFF]" />
            <span>Interpretable Machine Learning</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-[#0B2B55] tracking-tight">
            Beyond Predictions. Understand the Insights.
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] font-normal leading-relaxed">
            NeuroInsight incorporates explainable AI techniques to help researchers explore the visual and feature-level information contributing to model predictions.
          </p>
        </div>

        {/* Two Side-by-Side Visual Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* PANEL 1: GRAD-CAM VISUALIZATION (6 COLS) */}
          <div className="lg:col-span-6 bg-[#F3F8FF] rounded-3xl border border-[#CBDDF5] p-7 sm:p-8 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#E2EEFE] text-[#078BFF] flex items-center justify-center">
                    <Eye size={18} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#0B2B55]">Grad-CAM Visualization</h3>
                    <p className="text-xs text-[#64748B]">Spatial Activation Map Overlay</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-[#078BFF] bg-white border border-[#CBDDF5] px-2.5 py-1 rounded-md">
                  Visual XAI
                </span>
              </div>

              <p className="text-xs text-[#64748B] mb-5 leading-relaxed">
                Highlights cortical regions and temporal lobes with gradient activations guiding model attention.
              </p>

              {/* MRI Brain Slice with Activation Overlay */}
              <div className="bg-black rounded-2xl p-4 border border-slate-800 relative overflow-hidden flex flex-col items-center justify-center aspect-[4/3] max-h-72 mx-auto w-full">
                {/* SVG High-Fidelity Axial MRI Slice with Grad-CAM Heatmap */}
                <svg viewBox="0 0 200 200" className="w-full h-full max-h-64 object-contain">
                  <defs>
                    <radialGradient id="gradcamHeatLeft" cx="38%" cy="46%" r="28%">
                      <stop offset="0%" stopColor="#EF4444" stopOpacity="0.85" />
                      <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.75" />
                      <stop offset="75%" stopColor="#10B981" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#06152F" stopOpacity="0" />
                    </radialGradient>
                    <radialGradient id="gradcamHeatRight" cx="62%" cy="46%" r="28%">
                      <stop offset="0%" stopColor="#EF4444" stopOpacity="0.85" />
                      <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.75" />
                      <stop offset="75%" stopColor="#10B981" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#06152F" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* Skull and CSF Boundaries */}
                  <ellipse cx="100" cy="100" rx="85" ry="92" fill="#0A0E17" stroke="#2D3748" strokeWidth="1.5" />
                  <ellipse cx="100" cy="100" rx="76" ry="84" fill="#1A202C" />

                  {/* Grayscale Brain Tissue Contours */}
                  <path
                    d="M100 35 C65 35, 42 65, 42 100 C42 135, 60 160, 100 160 C140 160, 158 135, 158 100 C158 65, 135 35, 100 35 Z"
                    fill="#4A5568"
                    opacity="0.9"
                  />
                  <path
                    d="M100 45 C75 45, 52 70, 52 100 C52 130, 70 150, 100 150 C130 150, 148 130, 148 100 C148 70, 125 45, 100 45 Z"
                    fill="#718096"
                    opacity="0.7"
                  />

                  {/* Ventricles (Dark CSF) */}
                  <path d="M96 75 C96 68 90 65 86 70 C82 76 82 92 90 98 C94 100 96 92 96 75 Z" fill="#0A0E17" />
                  <path d="M104 75 C104 68 110 65 114 70 C118 76 118 92 110 98 C106 100 104 92 104 75 Z" fill="#0A0E17" />
                  <line x1="100" y1="25" x2="100" y2="175" stroke="#1A202C" strokeWidth="1.2" />

                  {/* Colorful Activation Heatmap Overlay (Medial Temporal Lobes) */}
                  <ellipse cx="76" cy="105" rx="24" ry="30" fill="url(#gradcamHeatLeft)" />
                  <ellipse cx="124" cy="105" rx="24" ry="30" fill="url(#gradcamHeatRight)" />
                </svg>

                {/* Region Label Badge */}
                <div className="absolute bottom-3 left-4 text-[10px] text-slate-300 bg-black/80 border border-slate-700 px-2 py-0.5 rounded">
                  Bilateral Temporal Horns
                </div>
              </div>

              {/* Blue-to-Red Colorbar Indicator */}
              <div className="mt-5 space-y-1">
                <div className="flex justify-between text-[11px] font-semibold text-[#64748B]">
                  <span>Low Activation</span>
                  <span>High Activation (CAM)</span>
                </div>
                <div className="h-2 rounded-full bg-gradient-to-r from-blue-500 via-emerald-400 via-amber-400 to-rose-500" />
              </div>
            </div>

            {/* Disclaimer Footer */}
            <div className="mt-5 pt-4 border-t border-[#CBDDF5] flex items-center gap-2 text-[11px] text-[#64748B]">
              <Info size={14} className="text-[#078BFF] shrink-0" />
              <span>Illustrative sample overlay. Research visualization, not an individual clinical claim.</span>
            </div>
          </div>

          {/* PANEL 2: SHAP FEATURE ATTRIBUTION (6 COLS) */}
          <div className="lg:col-span-6 bg-[#F3F8FF] rounded-3xl border border-[#CBDDF5] p-7 sm:p-8 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#E2EEFE] text-[#078BFF] flex items-center justify-center">
                    <BarChart2 size={18} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#0B2B55]">SHAP Feature Attribution</h3>
                    <p className="text-xs text-[#64748B]">Game-Theoretic Marginal Impact</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-[#078BFF] bg-white border border-[#CBDDF5] px-2.5 py-1 rounded-md">
                  Feature XAI
                </span>
              </div>

              <p className="text-xs text-[#64748B] mb-5 leading-relaxed">
                Evaluates positive and negative feature coalitions pushing the model toward or away from diagnosis.
              </p>

              {/* Horizontal SHAP Contribution Bars */}
              <div className="space-y-3.5 pt-1">
                {shapFeatures.map((feat) => (
                  <div key={feat.name} className="space-y-1">
                    <div className="flex justify-between items-center text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-[#10264A]">{feat.name}</span>
                        <span className="text-[10px] text-slate-400 font-semibold px-1.5 py-0.2 bg-white rounded border border-slate-200">
                          {feat.domain}
                        </span>
                      </div>
                      <span className={`font-mono font-bold ${feat.positive ? 'text-[#078BFF]' : 'text-emerald-600'}`}>
                        {feat.value}
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-2 rounded-full bg-white border border-[#CBDDF5] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          feat.positive
                            ? 'bg-gradient-to-r from-[#078BFF] to-[#08D9F2]'
                            : 'bg-emerald-500'
                        }`}
                        style={{width: feat.width}}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Disclaimer Footer */}
            <div className="mt-5 pt-4 border-t border-[#CBDDF5] flex items-center justify-between text-[11px] text-[#64748B]">
              <div className="flex items-center gap-2">
                <Info size={14} className="text-[#078BFF] shrink-0" />
                <span>Illustrative feature contributions shown for platform explanation.</span>
              </div>
              <span className="font-mono font-semibold text-[#0B2B55]">Base: 0.33</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

