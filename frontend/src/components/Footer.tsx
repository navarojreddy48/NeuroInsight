import {Activity} from 'lucide-react';
import {Link} from 'react-router-dom';

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#030914] border-t border-[#0B2B55] text-slate-400 py-16 px-6 lg:px-12 select-none">
      <div className="max-w-[1400px] mx-auto space-y-12">
        
        {/* Upper Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* LEFT SECTION (5 COLS): BRAND & DESCRIPTION */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0B2B55] to-[#06152F] border border-[#08D9F2]/40 flex items-center justify-center text-[#08D9F2]">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 4.5a2.5 2.5 0 0 0-4.96-.46 2.5 2.5 0 0 0-1.98 3 2.5 2.5 0 0 0-1.32 4.24 3 3 0 0 0 .34 5.58 2.5 2.5 0 0 0 2.96 3.08A2.5 2.5 0 0 0 12 19.5a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 12 4.5Z" />
                  <path d="M12 4.5v15" stroke="#078BFF" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-extrabold text-white tracking-tight">
                  Neuro<span className="text-[#08D9F2]">Insight</span>
                </span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider -mt-0.5">
                  AI for Brain Health
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm font-normal">
              An explainable multimodal AI system integrating 3D structural MRI, amyloid PET radiotracer distribution, and clinical data to study Alzheimer's disease classification.
            </p>
          </div>

          {/* CENTER SECTION (4 COLS): QUICK LINKS */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm font-medium">
              <li>
                <Link to="/" className="hover:text-[#08D9F2] transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#08D9F2] transition-colors">About</Link>
              </li>
              <li>
                <a href="#features" className="hover:text-[#08D9F2] transition-colors">Features</a>
              </li>
              <li>
                <a href="#architecture" className="hover:text-[#08D9F2] transition-colors">Research &amp; Architecture</a>
              </li>
              <li>
                <a href="#explainability" className="hover:text-[#08D9F2] transition-colors">Explainable AI</a>
              </li>
            </ul>
          </div>

          {/* RIGHT SECTION (3 COLS): PLATFORM REFERENCES */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Platform
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm font-medium">
              <li>
                <Link to="/dashboard" className="text-slate-300 hover:text-[#08D9F2] transition-colors flex items-center gap-1.5">
                  <span>Dashboard</span> <span className="text-[10px] text-emerald-400 font-semibold">(Live)</span>
                </Link>
              </li>
              <li className="text-slate-500">
                <span>Brain Analysis</span> <span className="text-[10px] text-slate-600">(Protected)</span>
              </li>
              <li className="text-slate-500">
                <span>Research Insights</span> <span className="text-[10px] text-slate-600">(Audited)</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Lower Footer: Regulatory Disclaimer & Copyright */}
        <div className="pt-8 border-t border-slate-800/80 space-y-4">
          <div className="flex items-start gap-3 p-4 rounded-xl bg-[#06152F] border border-[#0B2B55] text-xs text-slate-400 leading-relaxed">
            <Activity size={16} className="text-[#08D9F2] shrink-0 mt-0.5" />
            <p>
              <strong>Disclaimer:</strong> NeuroInsight is an investigational AI research platform. Its outputs are intended for neuroscience and research purposes and are not a substitute for professional medical diagnosis.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <span>© 2026 NeuroInsight. All rights reserved.</span>
            <span>Multimodal AI &nbsp;·&nbsp; T1 MRI &nbsp;·&nbsp; 18F-AV45 PET &nbsp;·&nbsp; Explainable Diagnostics</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

