import {useState, useEffect} from 'react';
import {Cpu} from 'lucide-react';
import {fetchModelInfo, type ModelInfo} from '../../services/api';

export default function ModelOverview() {
  const [modelInfo, setModelInfo] = useState<ModelInfo | null>(null);

  useEffect(() => {
    fetchModelInfo().then(setModelInfo);
  }, []);

  const isReady = modelInfo?.ready ?? true;

  const specs = [
    {label: 'Model Architecture', value: 'Multimodal Deep Learning Ensemble'},
    {label: 'Imaging Inputs', value: 'T1 MRI + 18F-AV45 PET (128³ Voxels)'},
    {label: 'Clinical Inputs', value: 'Age, Sex, MMSE, ADAS-Cog, CDR, APOE4'},
    {label: 'Output Categories', value: 'CN · MCI · AD (Softmax Probabilities)'},
    {label: 'Explainability Engines', value: 'Grad-CAM (Spatial) + SHAP (Attribution)'},
    {label: 'Pipeline Lock', value: modelInfo?.pipeline_id || 'tensor541-fa47a143306f74e8'},
  ];

  return (
    <div className="p-7 rounded-2xl bg-white border border-[#DFE9F5] shadow-xs flex flex-col justify-between space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#078BFF]/10 text-[#078BFF] flex items-center justify-center">
              <Cpu size={18} strokeWidth={2.2} />
            </div>
            <h3 className="text-base font-extrabold text-[#142B4E]">
              AI Model Overview
            </h3>
          </div>

          <span
            className={`text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5 ${
              isReady
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : 'bg-rose-50 text-rose-700 border border-rose-200'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isReady ? 'bg-emerald-500' : 'bg-rose-500'
              }`}
            />
            <span>{isReady ? 'Model Ready' : 'Model Offline'}</span>
          </span>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Frozen multimodal ensemble specifications and runtime configuration.
        </p>
      </div>

      {/* Specifications List */}
      <div className="space-y-2.5 divide-y divide-slate-100 text-xs">
        {specs.map((item) => (
          <div key={item.label} className="pt-2.5 first:pt-0 flex items-center justify-between gap-4">
            <span className="text-slate-400 font-semibold">{item.label}</span>
            <span className="font-bold text-[#142B4E] text-right font-mono text-[11px] truncate max-w-[220px]">
              {item.value}
            </span>
          </div>
        ))}
      </div>

      {/* Footer Info */}
      <div className="p-3.5 rounded-xl bg-[#F3F7FD] border border-[#DFE9F5] flex items-center justify-between text-xs">
        <span className="text-slate-500 font-medium">Audited Parameters:</span>
        <span className="font-mono font-bold text-[#078BFF]">14,787,489 Weights</span>
      </div>
    </div>
  );
}
