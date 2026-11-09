import {Suspense, useEffect, useRef, useState} from 'react';
import {Link, NavLink, Outlet, useLocation} from 'react-router-dom';
import {
  BrainCircuit,
  Bell,
  User,
  ChevronDown,
  Home,
  Clock,
  Database,
  BarChart3,
  FileText,
  Info,
  Menu,
  X,
  ArrowUpRight,
  Activity,
  ArrowRight
} from 'lucide-react';
import Brand from '../components/Brand';
import {useService} from '../context';

export default function Layout() {
  const {connection} = useService();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLButtonElement>(null);
  const isHome = location.pathname === '/';

  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        menuRef.current?.focus();
      }
    };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, []);

  // LANDING PAGE LAYOUT (Home /)
  if (isHome) {
    return (
      <>
        <header className="site-header">
          <div className="header-inner">
            <Brand />
            <nav className={open ? 'header-nav open' : 'header-nav'} aria-label="Main navigation">
              <NavLink to="/" end>Home</NavLink>
              <NavLink to="/about">About</NavLink>
              <NavLink to="/dashboard">Dashboard</NavLink>
              <NavLink to="/predict">Brain Analysis</NavLink>
              <NavLink to="/research">Research</NavLink>
              <NavLink to="/methodology">Methodology</NavLink>
            </nav>
            <div className="header-actions">
              <Link className="connection-indicator" to="/settings" aria-label={connection ? (connection.health.ready ? "Service connection: model ready" : "Service connection: model pending") : "Connect research service"}>
                <span className={connection?.health.ready ? 'status-dot ready' : 'status-dot'} />
                <span>{connection ? (connection.health.ready ? 'Service ready' : 'Model pending') : 'Connect service'}</span>
              </Link>
              <Link className="button primary small desktop-action" to="/predict">
                Get Started <ArrowUpRight size={16} />
              </Link>
              <button ref={menuRef} className="icon-button menu-button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>
                {open ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </header>
        <main id="main-content" tabIndex={-1}>
          <Suspense fallback={<div className="container page-space" role="status">Loading research workspace…</div>}>
            <Outlet />
          </Suspense>
        </main>
        <footer className="site-footer">
          <div className="footer-upper">
            <Brand />
            <p>Three modalities.<br />One transparent research workflow.</p>
            <Link to="/settings">Service connection <ArrowUpRight size={15} /></Link>
          </div>
          <div className="footer-lower">
            <span><Activity size={14} /> Research use only · Not a diagnostic device</span>
            <div>
              <Link to="/research">Evidence & limitations</Link>
              <a href="/legacy/index.html">Previous research demo <ArrowRight size={13} /></a>
            </div>
          </div>
        </footer>
      </>
    );
  }

  // DESKTOP APPLICATION SHELL (Dashboard, Brain Analysis / Predict, Research, Settings, Results)
  return (
    <div className="min-h-screen flex flex-col bg-[#F3F8FF] font-['Plus_Jakarta_Sans',sans-serif]">
      {/* 1. TOP NAVIGATION BAR */}
      <header className="h-16 bg-[#06152F] border-b border-[#0B2B55] px-6 flex items-center justify-between shrink-0 z-30 select-none">
        {/* Left: Brand & Tagline */}
        <Link to="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
          <div className="w-8 h-8 rounded-lg bg-[#0B2B55] border border-[#08D9F2]/50 flex items-center justify-center text-[#08D9F2] shadow-sm">
            <BrainCircuit size={19} strokeWidth={2} />
          </div>
          <span className="text-lg font-extrabold text-white tracking-tight">
            Neuro<span className="text-[#08D9F2]">Insight</span>
          </span>
          <span className="text-slate-500 font-light mx-0.5">|</span>
          <span className="text-xs text-slate-300 font-medium tracking-wide">
            AI for Brain Health
          </span>
        </Link>

        {/* Right: Notifications, Connection & User Profile */}
        <div className="flex items-center gap-5">
          {/* Connection Indicator */}
          <Link to="/settings" className="flex items-center gap-2 bg-[#0B2B55]/60 border border-[#08D9F2]/20 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white transition-colors" title="Service Connection Status">
            <span className={`w-2 h-2 rounded-full ${connection?.health.ready ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
            <span className="hidden sm:inline">{connection ? (connection.health.ready ? 'Ready' : 'Pending') : 'Offline'}</span>
          </Link>

          {/* Notification Bell */}
          <button className="relative text-slate-300 hover:text-white transition-colors p-1" title="Notifications">
            <Bell size={18} />
            <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-rose-500 rounded-full"></span>
          </button>

          {/* User Profile */}
          <div className="flex items-center gap-3 pl-3 border-l border-[#0B2B55]">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#078BFF] to-[#08D9F2] flex items-center justify-center text-white font-bold text-xs shadow-md shadow-[#078BFF]/20">
              <User size={15} />
            </div>
            <div className="flex flex-col text-left">
              <div className="flex items-center gap-1">
                <span className="text-xs font-bold text-white">Dr. Navaroj Reddy</span>
                <ChevronDown size={12} className="text-slate-400" />
              </div>
              <span className="text-[10px] text-slate-400 leading-tight">Research User</span>
            </div>
          </div>
        </div>
      </header>

      {/* 2. BODY: FIXED SIDEBAR + SCROLLABLE WORKSPACE */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <aside className="w-64 bg-[#06152F] border-r border-[#0B2B55] flex flex-col justify-between shrink-0 select-none z-20">
          <div className="py-5 px-3 space-y-1">
            {/* Dashboard */}
            <NavLink
              to="/dashboard"
              className={({isActive}) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-[#078BFF] to-[#08D9F2] text-white shadow-md shadow-[#078BFF]/25'
                    : 'text-slate-300 hover:text-white hover:bg-[#0B2B55]/60'
                }`
              }
            >
              <Home size={18} />
              <span>Dashboard</span>
            </NavLink>

            {/* Brain Analysis */}
            <NavLink
              to="/predict"
              className={({isActive}) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-[#078BFF] to-[#08D9F2] text-white shadow-md shadow-[#078BFF]/25'
                    : 'text-slate-300 hover:text-white hover:bg-[#0B2B55]/60'
                }`
              }
            >
              <BrainCircuit size={18} />
              <span>Brain Analysis</span>
            </NavLink>

            {/* 3. Analysis History */}
            <NavLink
              to="/history"
              className={({isActive}) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-[#078BFF] to-[#08D9F2] text-white shadow-md shadow-[#078BFF]/25'
                    : 'text-slate-300 hover:text-white hover:bg-[#0B2B55]/60'
                }`
              }
            >
              <Clock size={18} />
              <span>Analysis History</span>
            </NavLink>

            {/* 4. Data Management */}
            <NavLink
              to="/data-management"
              className={({isActive}) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-[#078BFF] to-[#08D9F2] text-white shadow-md shadow-[#078BFF]/25'
                    : 'text-slate-300 hover:text-white hover:bg-[#0B2B55]/60'
                }`
              }
            >
              <Database size={18} />
              <span>Data Management</span>
            </NavLink>

            {/* 5. Model Insights */}
            <NavLink
              to="/research"
              className={({isActive}) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-[#078BFF] to-[#08D9F2] text-white shadow-md shadow-[#078BFF]/25'
                    : 'text-slate-300 hover:text-white hover:bg-[#0B2B55]/60'
                }`
              }
            >
              <BarChart3 size={18} />
              <span>Model Insights</span>
            </NavLink>

            {/* 6. Reports */}
            <NavLink
              to="/reports"
              className={({isActive}) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-[#078BFF] to-[#08D9F2] text-white shadow-md shadow-[#078BFF]/25'
                    : 'text-slate-300 hover:text-white hover:bg-[#0B2B55]/60'
                }`
              }
            >
              <FileText size={18} />
              <span>Reports</span>
            </NavLink>

            {/* 7. About Platform */}
            <NavLink
              to="/about"
              className={({isActive}) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-[#078BFF] to-[#08D9F2] text-white shadow-md shadow-[#078BFF]/25'
                    : 'text-slate-300 hover:text-white hover:bg-[#0B2B55]/60'
                }`
              }
            >
              <Info size={18} />
              <span>About Platform</span>
            </NavLink>
          </div>

          {/* Glowing Brain Illustration at bottom */}
          <div className="p-4 border-t border-[#0B2B55]/70">
            <div className="relative rounded-2xl p-4 bg-gradient-to-b from-[#0B2B55]/70 to-[#06152F] border border-[#08D9F2]/25 overflow-hidden text-center flex flex-col items-center">
              <div className="w-16 h-16 my-1 flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_12px_rgba(8,217,242,0.6)]">
                  <path d="M50 15 C30 15 18 28 18 45 C18 58 26 68 34 74 C38 80 44 85 50 85 C56 85 62 80 66 74 C74 68 82 58 82 45 C82 28 70 15 50 15 Z" fill="none" stroke="#078BFF" strokeWidth="2.5" strokeDasharray="4 3" opacity="0.7"/>
                  <path d="M50 18 Q46 35 50 50 Q54 65 50 82" fill="none" stroke="#08D9F2" strokeWidth="2.5"/>
                  <line x1="30" y1="35" x2="50" y2="35" stroke="#08D9F2" strokeWidth="1.5" opacity="0.8"/>
                  <line x1="50" y1="35" x2="70" y2="35" stroke="#08D9F2" strokeWidth="1.5" opacity="0.8"/>
                  <line x1="25" y1="50" x2="45" y2="55" stroke="#8B5CF6" strokeWidth="1.5" opacity="0.8"/>
                  <line x1="75" y1="50" x2="55" y2="55" stroke="#8B5CF6" strokeWidth="1.5" opacity="0.8"/>
                  <circle cx="50" cy="20" r="3.5" fill="#FFFFFF"/>
                  <circle cx="30" cy="35" r="3" fill="#08D9F2"/>
                  <circle cx="70" cy="35" r="3" fill="#08D9F2"/>
                  <circle cx="25" cy="50" r="3" fill="#078BFF"/>
                  <circle cx="75" cy="50" r="3" fill="#8B5CF6"/>
                  <circle cx="50" cy="80" r="3.5" fill="#FFFFFF"/>
                </svg>
              </div>
              <div className="text-xs font-bold text-white mt-1">NeuroInsight</div>
              <div className="text-[10px] text-[#08D9F2] font-medium leading-tight">Multimodal AI for Alzheimer's Detection</div>
            </div>
          </div>
        </aside>

        {/* Right Workspace Main Content */}
        <main id="main-content" tabIndex={-1} className="flex-1 overflow-y-auto bg-[#F3F8FF]">
          <Suspense fallback={<div className="p-8 text-[#0B2B55] font-semibold" role="status">Loading research workspace…</div>}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  );
}
