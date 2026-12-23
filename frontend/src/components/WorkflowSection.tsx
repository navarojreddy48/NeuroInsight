import {LogIn, Filter, Layers, GitMerge, Cpu, Sparkles, MonitorCheck, Database} from 'lucide-react';
import {WORKFLOW} from '../data/platform';

// The internal workflow from sign-in to stored, reviewable results.
const ICONS = {auth: LogIn, pre: Filter, feat: Layers, fuse: GitMerge, cls: Cpu, xai: Sparkles, show: MonitorCheck, store: Database} as const;

export default function WorkflowSection() {
  return (
    <section className="bg-white py-24 sm:py-32 px-6 lg:px-12 text-[#10264A] border-t border-[#CBDDF5]">
      <div className="max-w-[1400px] mx-auto space-y-14">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-[#078BFF]" />
            <span>Internal Workflow</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-[#0B2B55] tracking-tight">How NeuroInsight Works</h2>
          <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
            Eight stages, from signing in to a stored result that can be reviewed. Each analysis takes several minutes on this computer.
          </p>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WORKFLOW.map((st, i) => {
            const Icon = ICONS[st.key as keyof typeof ICONS];
            const num = String(i + 1).padStart(2, '0');
            return (
              <li key={st.key} className="bg-[#F3F8FF] rounded-2xl p-6 border border-[#CBDDF5] hover:border-[#078BFF]/50 hover:shadow-lg transition-all duration-300 group">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-full bg-white border border-[#CBDDF5] flex items-center justify-center font-mono font-extrabold text-sm text-[#078BFF] group-hover:bg-[#078BFF] group-hover:text-white transition-colors">{num}</div>
                  <div className="w-9 h-9 rounded-xl bg-[#E2EEFE] text-[#078BFF] flex items-center justify-center"><Icon size={18} /></div>
                </div>
                <h3 className="text-base font-extrabold text-[#0B2B55] mb-2">{st.title}</h3>
                <p className="text-xs text-[#64748B] leading-relaxed">{st.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
