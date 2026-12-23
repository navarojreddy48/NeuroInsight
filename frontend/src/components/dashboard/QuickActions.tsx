import {Brain, History, BookOpen, ChartNoAxesColumn, ChevronRight} from 'lucide-react';
import {Link} from 'react-router-dom';

const ACTIONS = [
  {title: 'New Brain Analysis', text: 'Upload an MRI and a PET.', icon: Brain, path: '/predict'},
  {title: 'View Analysis History', text: 'Open results from the last 24 hours.', icon: History, path: '/history'},
  {title: 'Model Results', text: 'See accuracy on new participants and what each input adds.', icon: ChartNoAxesColumn, path: '/model-results'},
  {title: 'Research Methodology', text: 'How the models work.', icon: BookOpen, path: '/research-methodology'},
];

export default function QuickActions() {
  return (
    <nav aria-label="Quick actions" className="glass p-3">
      <h3 className="text-xl font-semibold px-4 pt-4 pb-2">Quick Actions</h3>
      {ACTIONS.map((a) => (
        <Link key={a.title} to={a.path} className="group flex items-center gap-4 px-4 py-4 rounded-[1.1rem] hover:bg-white/65 transition-colors">
          <a.icon size={22} strokeWidth={1.8} className="text-accent shrink-0" aria-hidden="true" />
          <span className="flex-1"><span className="block font-semibold">{a.title}</span><span className="block text-[0.9375rem] text-ink-2">{a.text}</span></span>
          <ChevronRight size={18} className="text-ink-3 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      ))}
    </nav>
  );
}
