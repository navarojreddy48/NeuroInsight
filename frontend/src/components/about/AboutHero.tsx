import SectionLink from '../SectionLink';

export default function AboutHero() {
  return (
    <section className="page pt-16 pb-12 lg:pt-28 lg:pb-16 text-center space-y-8 rise">
      <h1 className="display text-[2.75rem] sm:text-6xl lg:text-7xl max-w-4xl mx-auto">Explainable Multimodal AI for Alzheimer’s Disease</h1>
      <p className="lede max-w-2xl mx-auto">NeuroInsight combines a T1 MRI, an amyloid PET and clinical data, places each person into CN, MCI or AD, and explains every result.</p>
      <SectionLink to="technology" className="btn btn-primary !px-7 !py-3.5 !text-base">Explore Our Technology</SectionLink>
    </section>
  );
}
