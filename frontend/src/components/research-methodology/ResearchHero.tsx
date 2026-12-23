const FACTS = [
  {title: 'Three kinds of data', text: 'MRI, PET and clinical'},
  {title: 'Tested on held-out people', text: '203 with scans'},
  {title: 'Explained by region', text: 'Effects add up to the score'},
];

export default function ResearchHero() {
  return (
    <section className="px-1 pt-4 pb-3 space-y-8">
      <div className="space-y-4 max-w-4xl">
        <h1 className="display text-4xl sm:text-5xl lg:text-6xl">
          Research &amp; Methodology: <br />
          <span className="text-accent">Explainable Multimodal AI for Alzheimer’s Disease</span>
        </h1>
        <p className="lede max-w-3xl">
          NeuroInsight’s approach: preprocessing, feature extraction, multimodal fusion, deep-learning classification into CN, MCI or AD, and
          explanation with SHAP, brain maps and 3D Grad-CAM. This page shows how each stage runs in the current version.
        </p>
      </div>
      <dl className="glass p-7 grid sm:grid-cols-3 gap-6">
        {FACTS.map((f) => <div key={f.title}><dt className="font-semibold">{f.title}</dt><dd className="text-ink-2 mt-0.5">{f.text}</dd></div>)}
      </dl>
    </section>
  );
}
