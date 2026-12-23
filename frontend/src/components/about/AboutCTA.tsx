import {Link} from 'react-router-dom';
import SectionLink from '../SectionLink';

export default function AboutCTA() {
  return (
    <section className="page pb-20 lg:pb-28 space-y-5">
      <div className="well p-6 sm:p-7 text-ink-2 leading-relaxed">
        <strong className="text-ink">Research use only.</strong> NeuroInsight is research software. It has no regulatory approval and must not be used to diagnose anyone.
      </div>
      <div className="glass rounded-[2.25rem] px-7 py-14 sm:px-14 text-center space-y-7">
        <h2 className="display text-4xl sm:text-5xl">See it with your own scans</h2>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/register" className="btn btn-primary !px-7 !py-3.5 !text-base">Get Started</Link>
          <SectionLink to="technology" className="btn btn-glass !px-6 !py-3.5 !text-base">Review Technology</SectionLink>
        </div>
      </div>
    </section>
  );
}
