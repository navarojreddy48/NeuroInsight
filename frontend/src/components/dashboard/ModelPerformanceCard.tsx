const SPECS = [
  {label: 'CN vs MCI vs AD', value: 'Hybrid deep-learning network: 3D MRI and PET networks and region features, fused with age, sex, education, APOE4, MMSE, ADAS-Cog and CDR.'},
  {label: 'CN vs AD', value: 'Regional model on MRI and PET features with age, sex, education and APOE4. No cognitive tests.'},
  {label: 'SHAP and brain maps', value: 'SHAP values for every input, which add up to the model’s score, and regional maps on the person’s own MRI and PET.'},
  {label: '3D Grad-CAM', value: 'From the 3D MRI and PET networks inside the hybrid network. Each map explains its own network.'},
];

export default function ModelPerformanceCard() {
  return (
    <section className="glass p-7">
      <h3 className="text-xl font-semibold">Models in use</h3>
      <p className="text-ink-3 mt-1">Fixed before testing. The model files are checked at start-up.</p>
      <dl className="mt-5 divide-y divide-line">
        {SPECS.map((s) => <div key={s.label} className="py-4 last:pb-0"><dt className="font-semibold">{s.label}</dt><dd className="text-[0.9375rem] text-ink-2 mt-0.5 leading-relaxed">{s.value}</dd></div>)}
      </dl>
    </section>
  );
}
