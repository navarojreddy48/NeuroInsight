import {Link} from 'react-router-dom';
import SectionLink from './SectionLink';

export default function CTASection() {
  return (
    <section className="page py-16 lg:py-24">
      <div className="glass rounded-[2.25rem] px-7 py-14 sm:px-14 sm:py-20 text-center space-y-7">
        <h2 className="display text-4xl sm:text-5xl max-w-2xl mx-auto">Analyse your first case</h2>
        <p className="lede max-w-lg mx-auto">Create a research account, add an MRI, a PET and the clinical scores, and see the explained result.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/register" className="btn btn-primary !px-7 !py-3.5 !text-base">Get Started</Link>
          <SectionLink to="architecture" className="btn btn-glass !px-6 !py-3.5 !text-base">See how a result is made</SectionLink>
        </div>
      </div>
    </section>
  );
}
