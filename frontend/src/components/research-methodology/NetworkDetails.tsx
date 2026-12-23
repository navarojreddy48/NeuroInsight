// Facts about the two models that run now. Update this if backend/neuroinsight/hybrid_model.npz or regional_models.json changes.
const SECTIONS = [
  {
    title: 'CN vs MCI vs AD: hybrid deep-learning network',
    rows: [
      ['Scan input', 'MRI and PET on a 2 mm grid, 96 × 112 × 96 voxels, with everything outside the brain removed'],
      ['Scan networks', 'Six small 3D residual convolutional networks, three for MRI and three for PET, about 0.9 million parameters each, trained from scratch'],
      ['Region features', '18 values per scan from 17 brain regions, compared with cognitively normal people of the same age and sex'],
      ['Clinical input', 'Age, sex, education, APOE4, MMSE, ADAS-Cog 13 and global CDR'],
      ['Fusion', 'Gated fusion: the network sets a weight for MRI, PET and clinical data for each person. Five fusion networks are averaged'],
      ['Training', '461 ADNI participants. Whole kinds of data were hidden at random during training so that no single one is always relied on'],
    ],
  },
  {
    title: 'CN vs AD: regional model',
    rows: [
      ['Input', 'The same region features from MRI and PET, with age, sex, education and APOE4. No cognitive tests'],
      ['Output', 'The probability of AD against CN. It cannot answer MCI'],
      ['Training', '256 ADNI participants with CN or AD'],
    ],
  },
  {
    title: 'Explanations',
    rows: [
      ['SHAP values', 'Exact effect of each kind of input on the CN vs MCI vs AD result, compared with an average person'],
      ['Regional maps', 'Each region’s effect on the CN vs AD result, and its PET uptake against healthy people'],
      ['3D Grad-CAM', 'From the last layer of the MRI and PET networks. Colours are shown inside the brain only, and the result page states how much of the map lay outside it'],
      ['Previous Grad-CAM', 'The previous 3D model also runs on each case, only to draw its Grad-CAM for comparison. It never gives the result'],
    ],
  },
];

export default function NetworkDetails() {
  return (
    <section aria-labelledby="network-details" className="bg-white rounded-2xl border border-[#DFE9F5] p-6 sm:p-8 space-y-7 text-[#142B4E]">
      <h2 id="network-details" className="text-xl font-bold tracking-tight">Technical details of the current models</h2>
      {SECTIONS.map((s) => (
        <div key={s.title}>
          <h3 className="text-sm font-bold">{s.title}</h3>
          <dl className="mt-2 divide-y divide-slate-200 border-y border-slate-200">
            {s.rows.map(([k, v]) => (
              <div key={k} className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-1 sm:gap-4 py-2.5 text-sm">
                <dt className="font-semibold">{k}</dt>
                <dd className="text-slate-600 leading-relaxed">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </section>
  );
}
