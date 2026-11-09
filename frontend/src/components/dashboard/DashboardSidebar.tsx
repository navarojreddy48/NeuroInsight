import {
  LayoutDashboard,
  BrainCircuit,
  History,
  Database,
  BookOpen,
  FileSpreadsheet,
  Settings,
  X
} from 'lucide-react';
import {Link, useLocation} from 'react-router-dom';

interface DashboardSidebarProps {
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export default function DashboardSidebar({mobileOpen = false, onCloseMobile}: DashboardSidebarProps) {
  const location = useLocation();

  const navigationItems = [
    {
      name: 'Dashboard',
      path: '/dashboard',
      icon: LayoutDashboard,
      active: location.pathname === '/dashboard',
    },
    {
      name: 'Brain Analysis',
      path: '/dashboard', // Will route to analysis once implemented
      icon: BrainCircuit,
      active: false,
      badge: 'Next Page',
    },
    {
      name: 'Analysis History',
      path: '/dashboard',
      icon: History,
      active: false,
    },
    {
      name: 'Data Management',
      path: '/dashboard',
      icon: Database,
      active: false,
    },
    {
      name: 'Research & Methodology',
      path: '/about',
      icon: BookOpen,
      active: false,
    },
    {
      name: 'Clinical Reports',
      path: '/dashboard',
      icon: FileSpreadsheet,
      active: false,
    },
    {
      name: 'Settings',
      path: '/dashboard',
      icon: Settings,
      active: false,
    },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-[#06152F]/70 backdrop-blur-sm z-40 lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      {/* Main Sidebar Shell */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-[#071A36] border-r border-[#0B2B55] flex flex-col justify-between transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          {/* Top Branding */}
          <div className="h-[72px] px-6 border-b border-[#0B2B55] flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0B2B55] to-[#071A36] border border-[#08D9F2]/40 flex items-center justify-center text-[#08D9F2] shadow-md shadow-[#078BFF]/20 group-hover:border-[#08D9F2] transition-colors">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 4.5a2.5 2.5 0 0 0-4.96-.46 2.5 2.5 0 0 0-1.98 3 2.5 2.5 0 0 0-1.32 4.24 3 3 0 0 0 .34 5.58 2.5 2.5 0 0 0 2.96 3.08A2.5 2.5 0 0 0 12 19.5a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 12 4.5Z" />
                  <path d="M12 4.5v15" stroke="#078BFF" />
                  <path d="M16 8.5l-8 7" stroke="#08D9F2" strokeWidth="1.5" />
                  <path d="M8 8.5l8 7" stroke="#08D9F2" strokeWidth="1.5" />
                </svg>
              </div>

              <div className="flex flex-col">
                <span className="text-lg font-extrabold tracking-tight text-white flex items-center">
                  Neuro<span className="text-[#08D9F2]">Insight</span>
                </span>
                <span className="text-[9px] font-bold tracking-wider text-slate-400 uppercase -mt-0.5">
                  AI FOR BRAIN HEALTH
                </span>
              </div>
            </Link>

            {/* Mobile Close Button */}
            <button
              onClick={onCloseMobile}
              className="lg:hidden text-slate-400 hover:text-white p-1 rounded-lg"
              aria-label="Close Sidebar"
            >
              <X size={20} />
            </button>
          </div>

          {/* Navigation Items */}
          <nav className="p-4 space-y-1.5" aria-label="Clinical Navigation">
            <div className="px-3 pb-2 pt-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Clinical Platform
            </div>

            {navigationItems.map((item) => {
              const Icon = item.icon;
              if (item.active) {
                return (
                  <div
                    key={item.name}
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-[#078BFF]/25 to-[#08D9F2]/10 border-l-4 border-[#08D9F2] text-white font-bold text-sm shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={18} className="text-[#08D9F2]" strokeWidth={2.2} />
                      <span>{item.name}</span>
                    </div>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#08D9F2] shadow-[0_0_6px_#08D9F2]" />
                  </div>
                );
              }

              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={onCloseMobile}
                  className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-[#0B2B55]/60 transition-colors text-sm font-medium group"
                >
                  <div className="flex items-center gap-3">
                    <Icon size={18} className="text-slate-400 group-hover:text-[#08D9F2] transition-colors" />
                    <span>{item.name}</span>
                  </div>
                  {item.badge && (
                    <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#0B2B55] text-slate-400">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Bottom: Neuroscience Branding Panel */}
        <div className="p-4 border-t border-[#0B2B55]">
          <div className="p-4 rounded-2xl bg-gradient-to-b from-[#0B2B55]/70 to-[#06152F] border border-[#08D9F2]/25 relative overflow-hidden text-center">
            {/* Ambient Glow */}
            <div className="absolute -top-6 -right-6 w-20 h-20 bg-[#078BFF]/20 rounded-full blur-xl pointer-events-none" />
            <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-[#08D9F2]/20 rounded-full blur-xl pointer-events-none" />

            {/* Glowing Neural Brain SVG Visual */}
            <div className="w-12 h-12 mx-auto mb-2 relative flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_8px_rgba(8,217,242,0.5)]" fill="none">
                <path
                  d="M50 15 C32 15 20 28 20 45 C20 58 28 68 36 74 C40 80 45 84 50 84 C55 84 60 80 64 74 C72 68 80 58 80 45 C80 28 68 15 50 15 Z"
                  stroke="#078BFF"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                  opacity="0.8"
                />
                <path d="M50 18 Q46 35 50 50 Q54 65 50 80" stroke="#08D9F2" strokeWidth="2" />
                <circle cx="50" cy="20" r="3" fill="#FFFFFF" />
                <circle cx="32" cy="38" r="2.5" fill="#08D9F2" />
                <circle cx="68" cy="38" r="2.5" fill="#08D9F2" />
                <circle cx="28" cy="52" r="2.5" fill="#078BFF" />
                <circle cx="72" cy="52" r="2.5" fill="#8B5CF6" />
                <circle cx="50" cy="50" r="3" fill="#08D9F2" />
                <circle cx="38" cy="68" r="2.5" fill="#078BFF" />
                <circle cx="62" cy="68" r="2.5" fill="#078BFF" />
                <circle cx="50" cy="78" r="3" fill="#FFFFFF" />
                <line x1="32" y1="38" x2="50" y2="50" stroke="#08D9F2" strokeWidth="1" opacity="0.7" />
                <line x1="68" y1="38" x2="50" y2="50" stroke="#08D9F2" strokeWidth="1" opacity="0.7" />
                <line x1="28" y1="52" x2="50" y2="50" stroke="#8B5CF6" strokeWidth="1" opacity="0.7" />
                <line x1="72" y1="52" x2="50" y2="50" stroke="#8B5CF6" strokeWidth="1" opacity="0.7" />
              </svg>
            </div>

            <div className="text-xs font-bold text-white tracking-tight">NeuroInsight</div>
            <div className="text-[10px] text-[#08D9F2] font-semibold mt-0.5">Multimodal AI for Alzheimer's Research</div>
            <div className="text-[9px] text-slate-400 mt-2 pt-2 border-t border-[#0B2B55]/80">
              Investigational use only
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
