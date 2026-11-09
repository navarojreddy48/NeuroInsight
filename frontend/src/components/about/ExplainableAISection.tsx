import {Eye, BarChart2, Info, Sparkles} from 'lucide-react';

export default function ExplainableAISection() {
  const shapFeatures = [
    {name: 'CDR (Clinical Dementia Rating)', impact: 0.38, direction: 'positive', label: '+0.38', color: '#078BFF'},
    {name: 'ADAS-Cog Cognitive Score', impact: 0.28, direction: 'positive', label: '+0.28', color: '#078BFF'},
    {name: 'MMSE (Mental State Exam)', impact: 0.22, direction: 'negative', label: '-0.22', color: '#08D9F2'},
    {name: 'MRI Volumetric Features', impact: 0.18, direction: 'positive', label: '+0.18', color: '#078BFF'},
    {name: 'PET Amyloid Tracer SUVR', impact: 0.15, direction: 'positive', label: '+0.15', color: '#8B5CF6'},
    {name: 'APOE4 Carrier Status', impact: 0.10, direction: 'positive', label: '+0.10', color: '#8B5CF6'},
  ];

  return (
    <section id="explainability" className="py-24 px-6 lg:px-12 bg-white text-[#10264A] relative">
      <div className="max-w-[1400px] mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#078BFF]/10 border border-[#078BFF]/20 text-xs font-bold text-[#078BFF] uppercase tracking-wider">
            Model Transparency
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#10264A] tracking-tight">
            Making AI Predictions More Interpretable
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            NeuroInsight incorporates explainable AI techniques to provide visual and feature-level insights into model predictions.
          </p>
        </div>

        {/* TWO LARGE VISUALIZATION PANELS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* PANEL 1: GRAD-CAM VISUAL EXPLANATION */}
          <div className="p-8 rounded-3xl bg-[#F3F8FF] border border-blue-100 shadow-sm flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#078BFF]/10 text-[#078BFF] flex items-center justify-center">
                    <Eye size={20} strokeWidth={2.2} />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-[#10264A]">Grad-CAM Heatmap</h3>
                    <p className="text-xs text-slate-500">Visual Convolutional Attention</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-[#078BFF] bg-[#078BFF]/10 border border-[#078BFF]/20 px-2.5 py-1 rounded-full uppercase">
                  Spatial Localization
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                Visualize image regions contributing to the model's output. Gradient-weighted Class Activation Mapping computes gradient flows from the final convolutional layer back to the input scan.
              </p>

              {/* MRI Axial Slice with Heatmap Simulation */}
              <div className="relative aspect-video max-h-[300px] w-full bg-[#06152F] rounded-2xl overflow-hidden border border-[#0B2B55] flex items-center justify-center p-4">
                {/* Simulated Grayscale Axial Brain Slice */}
                <svg viewBox="0 0 320 220" className="w-full h-full" fill="none">
                  {/* Outer Skull Contour */}
                  <ellipse cx="160" cy="110" rx="110" ry="85" fill="#1E293B" stroke="#334155" strokeWidth="3" />
                  {/* Brain Parenchyma */}
                  <ellipse cx="160" cy="110" rx="98" ry="76" fill="#334155" />
                  
                  {/* Bilateral Lateral Ventricles */}
                  <path d="M140 100 C140 85, 148 90, 150 110 C148 125, 142 120, 140 100 Z" fill="#0F172A" />
                  <path d="M180 100 C180 85, 172 90, 170 110 C172 125, 178 120, 180 100 Z" fill="#0F172A" />
                  
                  {/* Third Ventricle */}
                  <line x1="160" y1="95" x2="160" y2="120" stroke="#0F172A" strokeWidth="3" />

                  {/* Cortical Sulcal folds */}
                  <path d="M80 110 Q110 110 120 120" stroke="#1E293B" strokeWidth="2" />
                  <path d="M240 110 Q210 110 200 120" stroke="#1E293B" strokeWidth="2" />
                  <path d="M110 70 Q130 90 145 80" stroke="#1E293B" strokeWidth="2" />
                  <path d="M210 70 Q190 90 175 80" stroke="#1E293B" strokeWidth="2" />

                  {/* GRAD-CAM HOTSPOT OVERLAY: Medial Temporal / Hippocampal & Precuneus Regions */}
                  {/* Cool Baseline */}
                  <circle cx="160" cy="110" r="80" fill="#078BFF" opacity="0.1" />
                  {/* Left Hippocampus Activation Focus */}
                  <ellipse cx="135" cy="125" rx="26" ry="18" fill="#F59E0B" opacity="0.65" filter="blur(6px)" />
                  <circle cx="132" cy="126" r="12" fill="#EF4444" opacity="0.75" filter="blur(4px)" />

                  {/* Right Hippocampus Activation Focus */}
                  <ellipse cx="185" cy="125" rx="26" ry="18" fill="#F59E0B" opacity="0.6" filter="blur(6px)" />
                  <circle cx="188" cy="126" r="11" fill="#EF4444" opacity="0.7" filter="blur(4px)" />

                  {/* Posterior Cingulate Secondary Attention */}
                  <circle cx="160" cy="145" r="18" fill="#EAB308" opacity="0.5" filter="blur(5px)" />

                  {/* Crosshair indicator on peak focal point */}
                  <circle cx="132" cy="126" r="16" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="3 3" opacity="0.8" />
                  <line x1="112" y1="126" x2="152" y2="126" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.6" />
                  <line x1="132" y1="106" x2="132" y2="146" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.6" />
                </svg>

                {/* Floating Region Annotations */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#06152F]/90 border border-slate-700 text-[10px] text-white font-mono">
                  Slice Z: +12mm · Hippocampal ROI
                </div>

                {/* Colorbar Scale */}
                <div className="absolute bottom-3 right-3 flex items-center gap-2 bg-[#06152F]/90 border border-slate-700 px-3 py-1.5 rounded-lg text-[9px] font-mono text-slate-300">
                  <span>Low 0.0</span>
                  <div className="w-20 h-2 rounded bg-gradient-to-r from-blue-600 via-yellow-400 to-red-600" />
                  <span>High 1.0</span>
                </div>
              </div>
            </div>

            {/* Illustrative Notice */}
            <div className="flex items-center gap-2 pt-4 border-t border-blue-200/60 text-xs text-slate-500">
              <Info size={14} className="text-[#078BFF] shrink-0" />
              <span>Illustrative Grad-CAM research output highlighting predictive neural saliency.</span>
            </div>
          </div>

          {/* PANEL 2: SHAP FEATURE ATTRIBUTION */}
          <div className="p-8 rounded-3xl bg-[#F3F8FF] border border-blue-100 shadow-sm flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#08D9F2]/10 text-[#08D9F2] flex items-center justify-center">
                    <BarChart2 size={20} strokeWidth={2.2} />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-[#10264A]">SHAP Values</h3>
                    <p className="text-xs text-slate-500">Game-Theoretic Feature Attribution</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-[#08D9F2] bg-[#08D9F2]/10 border border-[#08D9F2]/20 px-2.5 py-1 rounded-full uppercase">
                  Feature Importance
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                Explore the relative contribution of input features to model predictions. Shapley Additive Explanations assess each variable's marginal contribution against background cohort baselines.
              </p>

              {/* SHAP Bar Visualization Chart */}
              <div className="space-y-3.5 bg-white p-5 rounded-2xl border border-slate-200 shadow-inner">
                {shapFeatures.map((item) => (
                  <div key={item.name} className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#10264A]">
                      <span className="truncate pr-2">{item.name}</span>
                      <span className="font-mono text-[11px]" style={{color: item.color}}>
                        {item.label}
                      </span>
                    </div>
                    {/* Horizontal Bar */}
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden flex items-center">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${item.impact * 220}%`,
                          backgroundColor: item.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Illustrative Notice */}
            <div className="flex items-center gap-2 pt-4 border-t border-blue-200/60 text-xs text-slate-500">
              <Sparkles size={14} className="text-[#8B5CF6] shrink-0" />
              <span>Illustrative SHAP attribution distribution. Not intended as an individual clinical prognosis.</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

