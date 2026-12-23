import {useState, useEffect} from 'react';
import {fetchModelInfo, type ModelInfo} from '../../services/api';
import {duration} from '../../lib/duration';

export default function ModelOverview() {
  const [modelInfo, setModelInfo] = useState<ModelInfo | null>(null);

  useEffect(() => {
    fetchModelInfo().then(setModelInfo);
  }, []);

  const isReady = modelInfo?.ready ?? false;

  const specs = [
    {label: 'Approach', value: 'Multimodal fusion pipeline'},
    {label: 'Feature extraction', value: '3D scan networks and SynthSeg regions'},
    {label: 'Classifier', value: 'Hybrid deep-learning network'},
    {label: 'Imaging Inputs', value: "T1 MRI and AV45 PET"},
    {label: 'Clinical Inputs', value: "Age, sex, MMSE, ADAS-Cog, CDR"},
    {label: "Results", value: "CN, MCI, AD and CN vs AD"},
    {label: 'Explanations', value: 'SHAP, brain maps, 3D Grad-CAM'},
    {label: 'Saved results', value: modelInfo ? `Kept for ${duration(modelInfo.retention_hours)}` : 'Kept for a limited time'},
  ];

  return (
    <section className="glass p-7">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-xl font-semibold">Analysis service</h3>
        <span className={`inline-flex items-center gap-2 text-[0.9375rem] font-semibold ${isReady ? 'text-cn' : 'text-rose-700'}`}>
          <span className={`w-2.5 h-2.5 rounded-full ${isReady ? 'bg-cn' : 'bg-rose-600'}`} />
          <span>{isReady ? 'Running' : 'Not running'}</span>
        </span>
      </div>
      <dl className="mt-5 divide-y divide-line text-[0.9375rem]">
        {specs.map((s) => <div key={s.label} className="py-3 grid grid-cols-[9rem_1fr] gap-3"><dt className="text-ink-3">{s.label}</dt><dd className="font-medium">{s.value}</dd></div>)}
      </dl>
    </section>
  );
}
