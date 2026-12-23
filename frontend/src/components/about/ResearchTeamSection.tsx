import {BookOpen, GraduationCap, Users} from 'lucide-react';
import {PLATFORM} from '../../data/platform';

// The project: title, team, institution and key areas.
export default function ResearchTeamSection() {
  return (
    <section id="research-team" className="bg-white py-24 px-6 lg:px-12 border-t border-[#CBDDF5]">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#078BFF] uppercase tracking-widest">
            <BookOpen size={14} />
            <span>The Project</span>
          </div>
          <h2 className="text-3xl font-extrabold text-[#0B2B55] tracking-tight leading-tight">{PLATFORM.title}</h2>
          <p className="text-sm text-[#64748B] leading-relaxed">{PLATFORM.summary}</p>
          <div className="flex flex-wrap gap-2 pt-2">
            {PLATFORM.indexTerms.map((t) => (
              <span key={t} className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#E2EEFE] text-[#0B2B55] border border-[#CBDDF5]">{t}</span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 space-y-5">
          <div className="bg-[#F3F8FF] rounded-2xl border border-[#CBDDF5] p-6">
            <div className="flex items-center gap-2 text-sm font-bold text-[#0B2B55] mb-4"><Users size={16} className="text-[#078BFF]" /> Project team</div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PLATFORM.authors.map((a) => (
                <li key={a} className="bg-white rounded-xl border border-[#CBDDF5] px-4 py-3 text-sm font-semibold text-[#0B2B55]">{a}</li>
              ))}
            </ul>
          </div>
          <div className="bg-[#F3F8FF] rounded-2xl border border-[#CBDDF5] p-6 flex items-start gap-3">
            <GraduationCap size={20} className="text-[#078BFF] shrink-0 mt-0.5" />
            <div className="text-sm text-[#0B2B55]">
              <div className="font-bold">{PLATFORM.institution}</div>
              <div className="text-[#64748B]">{PLATFORM.department} · {PLATFORM.city}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
