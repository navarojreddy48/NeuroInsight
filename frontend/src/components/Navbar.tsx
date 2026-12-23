import {useState} from 'react';
import {ArrowRight, LayoutDashboard, Menu, X} from 'lucide-react';
import {Link, useLocation} from 'react-router-dom';
import {useAuth} from '../context/AuthContext';
import {Logo} from './Shell';

const LINKS = [
  {name: 'Home', href: '/', id: 'home'},
  {name: 'About', href: '/about', id: 'about'},
  {name: 'Research / Methodology', href: '/research-methodology', id: 'research'},
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const {pathname} = useLocation();
  const {isAuthenticated} = useAuth();
  const active = pathname.startsWith('/about') ? 'about' : pathname.startsWith('/research') ? 'research' : 'home';

  return (
    <header className="sticky top-0 z-40 px-3 sm:px-5 pt-3">
      <div className="glass glass-bar max-w-[1180px] mx-auto rounded-[1.75rem] pl-4 pr-2.5 py-2">
        <div className="flex items-center justify-between gap-4">
          <Logo />
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1">
            {LINKS.map((l) => (
              <Link key={l.id} to={l.href} aria-current={active === l.id ? 'page' : undefined}
                className={`px-4 py-2 rounded-full text-[0.9375rem] font-medium transition-colors ${active === l.id ? 'bg-white/80 text-ink shadow-[inset_0_1px_0_#fff,0_1px_3px_rgb(24_34_52/0.14)]' : 'text-ink-2 hover:text-ink hover:bg-white/50'}`}>
                {l.name}
              </Link>
            ))}
          </nav>
          <div className="hidden md:flex items-center gap-1.5">
            {isAuthenticated ? (
              <Link to="/dashboard" className="btn btn-primary"><LayoutDashboard size={16} /><span>Dashboard</span></Link>
            ) : (
              <>
                <Link to="/login" className="btn text-ink hover:bg-white/60">Login</Link>
                <Link to="/register" className="btn btn-primary">Get Started</Link>
              </>
            )}
          </div>
          <button type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}
            className="md:hidden btn btn-glass w-11 h-11 !p-0">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {open && (
          <div className="md:hidden pt-3 pb-1.5 space-y-1">
            {LINKS.map((l) => (
              <Link key={l.id} to={l.href} onClick={() => setOpen(false)} aria-current={active === l.id ? 'page' : undefined}
                className={`block px-4 py-3 rounded-2xl font-medium ${active === l.id ? 'bg-white/80' : 'text-ink-2'}`}>{l.name}</Link>
            ))}
            <div className="grid gap-2 pt-2">
              {isAuthenticated ? (
                <Link to="/dashboard" onClick={() => setOpen(false)} className="btn btn-primary">Go to Dashboard <ArrowRight size={16} /></Link>
              ) : (
                <>
                  <Link to="/login" onClick={() => setOpen(false)} className="btn btn-glass">Login</Link>
                  <Link to="/register" onClick={() => setOpen(false)} className="btn btn-primary">Get Started</Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
