import {Link} from 'react-router-dom';

export default function WelcomeSection() {
  const today = new Date().toLocaleDateString('en-US', {weekday: 'long', month: 'long', day: 'numeric'});
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-1 pt-4 pb-3">
      <div className="space-y-3">
        <p className="text-ink-3">{today}</p>
        <h1 className="display text-4xl sm:text-5xl">Clinical Research Dashboard</h1>
        <p className="text-ink-2 max-w-xl leading-relaxed">Run a new analysis from an MRI, an amyloid PET and clinical data, or open a recent result.</p>
      </div>
      <Link to="/predict" className="btn btn-primary !px-6 !py-3.5 !text-base self-start md:self-auto shrink-0">New analysis</Link>
    </div>
  );
}
