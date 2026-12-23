import {Link} from 'react-router-dom';
import SectionLink from './SectionLink';
import BrainIllustration from './BrainIllustration';

export default function HeroSection() {
  return (
    <section id="home" className="page grid lg:grid-cols-[1.08fr_1fr] gap-12 lg:gap-16 items-center pt-14 pb-20 lg:pt-20 lg:pb-28">
      <div className="space-y-8 rise">
        <h1 className="display text-[2.75rem] sm:text-6xl xl:text-[3.9rem]">An Explainable Multimodal AI System for Alzheimer’s Disease</h1>
        <p className="lede max-w-xl">
          Upload a T1 MRI, an amyloid PET and clinical data. NeuroInsight gives a probability for each of three groups (cognitively normal, mild
          cognitive impairment and Alzheimer’s disease) and shows which brain regions and inputs moved the result.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Link to="/register" className="btn btn-primary !px-7 !py-3.5 !text-base">Get Started</Link>
          <Link to="/login" className="btn btn-glass !px-6 !py-3.5 !text-base">Login</Link>
          <SectionLink to="features" className="btn !px-4 !py-3.5 !text-base text-accent hover:bg-white/50">Explore Platform</SectionLink>
        </div>
        <p className="text-[0.9375rem] text-ink-3 max-w-md">A decision-support tool for research. Clinical expertise stays at the centre.</p>
      </div>
      <div className="rise w-full max-w-[520px] mx-auto [animation-delay:140ms]"><BrainIllustration /></div>
    </section>
  );
}
