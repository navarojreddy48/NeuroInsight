import {Link} from 'react-router-dom';
import {PLATFORM} from '../data/platform';
import {Logo} from './Shell';

const link = 'text-ink-2 hover:text-ink hover:underline underline-offset-4';

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-line bg-white/35">
      <div className="page py-14 grid md:grid-cols-[1.6fr_1fr_1fr] gap-10">
        <div className="space-y-4 max-w-sm">
          <Logo />
          <p className="text-ink-2 leading-relaxed">{PLATFORM.title}. A research system that uses MRI, amyloid PET and clinical data.</p>
        </div>
        <nav aria-label="Quick links" className="flex flex-col gap-3">
          <h2 className="font-semibold">Quick links</h2>
          <Link className={link} to="/">Home</Link>
          <Link className={link} to="/about">About</Link>
          <Link className={link} to="/model-results">Model results</Link>
          <Link className={link} to="/research-methodology">Research and methodology</Link>
        </nav>
        <nav aria-label="Platform" className="flex flex-col gap-3">
          <h2 className="font-semibold">Platform</h2>
          <Link className={link} to="/dashboard">Dashboard</Link>
          <Link className={link} to="/predict">Brain Analysis</Link>
        </nav>
      </div>
      <div className="page pb-12 space-y-4 text-[0.9375rem] text-ink-3">
        <p className="max-w-3xl leading-relaxed"><strong className="text-ink-2">Disclaimer:</strong> NeuroInsight is an investigational AI research platform. Its outputs are intended for neuroscience and research purposes and are not a substitute for professional medical diagnosis.</p>
        <p>© 2026 NeuroInsight. All rights reserved.</p>
      </div>
    </footer>
  );
}
