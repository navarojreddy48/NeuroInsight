import {
  LayoutDashboard,
  CloudUpload,
  History,
  Database,
  BookOpen,
  ChartNoAxesColumn,
  FileText,
  Info,
  X
} from 'lucide-react';
import {Link, useLocation} from 'react-router-dom';

interface DashboardSidebarProps {
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export default function DashboardSidebar({mobileOpen = false, onCloseMobile}: DashboardSidebarProps) {
  const location = useLocation();

  interface NavItem {
    name: string;
    path: string;
    icon: typeof LayoutDashboard;
    active: boolean;
  }

  const isPredictActive = location.pathname === '/predict' || location.pathname === '/analysis';
  const isDashboardActive = location.pathname === '/dashboard';
  const isHistoryActive = location.pathname === '/history';
  const isDataManagementActive = location.pathname === '/data-management';
  const isResearchActive =
    location.pathname === '/research-methodology' ||
    location.pathname === '/research' ||
    location.pathname === '/methodology';
  const isReportsActive = location.pathname === '/reports';

  const navigationItems: NavItem[] = [
    {
      name: 'Dashboard',
      path: '/dashboard',
      icon: LayoutDashboard,
      active: isDashboardActive,
    },
    {
      name: 'Brain Analysis',
      path: '/predict',
      icon: CloudUpload,
      active: isPredictActive,
    },
    {
      name: 'Analysis History',
      path: '/history',
      icon: History,
      active: isHistoryActive,
    },
    {
      name: 'Data Management',
      path: '/data-management',
      icon: Database,
      active: isDataManagementActive,
    },
    {
      name: 'Model Results',
      path: '/model-results',
      icon: ChartNoAxesColumn,
      active: location.pathname === '/model-results',
    },
    {
      name: 'Research & Methodology',
      path: '/research-methodology',
      icon: BookOpen,
      active: isResearchActive,
    },
    {
      name: 'Reports',
      path: '/reports',
      icon: FileText,
      active: isReportsActive,
    },
    {
      name: 'About Platform',
      path: '/about-platform',
      icon: Info,
      active: location.pathname === '/about-platform',
    },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-[#06152F]/70 backdrop-blur-sm z-30 lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      {/* Main Sidebar Shell */}
      <aside
        className={`fixed top-16 bottom-0 left-0 z-30 w-64 bg-[#071A36] border-r border-[#0B2B55] flex flex-col justify-between transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        } select-none`}
      >
        <div className="p-4 space-y-2">
          {/* Mobile Close Button */}
          <div className="flex lg:hidden items-center justify-between pb-2 border-b border-[#0B2B55]">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Navigation</span>
            <button
              onClick={onCloseMobile}
              className="text-slate-400 hover:text-white p-1 rounded-lg"
              aria-label="Close Sidebar"
            >
              <X size={18} />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5" aria-label="Clinical Navigation">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              if (item.active) {
                return (
                  <div
                    key={item.name}
                    className="flex items-center gap-3.5 px-4 py-2.5 rounded-xl bg-[#078BFF] text-white font-bold text-sm shadow-md shadow-[#078BFF]/30 transition-all"
                  >
                    <Icon size={19} className="text-white shrink-0" strokeWidth={2.2} />
                    <span>{item.name}</span>
                  </div>
                );
              }

              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={onCloseMobile}
                  className="flex items-center gap-3.5 px-4 py-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-[#0B2B55]/70 transition-colors text-sm font-medium group"
                >
                  <Icon size={19} className="text-slate-400 group-hover:text-[#08D9F2] transition-colors shrink-0" strokeWidth={1.8} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Bottom: Neuroscience Branding Panel with Glowing 3D Brain */}
        <div className="p-5 border-t border-[#0B2B55]">
          <div className="relative rounded-2xl p-4 bg-gradient-to-b from-[#0B2B55]/60 to-[#06152F] border border-[#08D9F2]/25 overflow-hidden text-center">
            {/* Ambient Lighting */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#078BFF]/20 rounded-full blur-xl pointer-events-none" />
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-[#08D9F2]/20 rounded-full blur-xl pointer-events-none" />

            {/* Glowing Neural Brain Visual */}
            <div className="w-16 h-16 mx-auto mb-2 relative flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_10px_rgba(8,217,242,0.6)]" fill="none">
                <path
                  d="M50 15 C32 15 20 28 20 45 C20 58 28 68 36 74 C40 80 45 84 50 84 C55 84 60 80 64 74 C72 68 80 58 80 45 C80 28 68 15 50 15 Z"
                  stroke="#078BFF"
                  strokeWidth="2.2"
                  strokeDasharray="4 3"
                  opacity="0.8"
                />
                <path d="M50 18 Q46 35 50 50 Q54 65 50 80" stroke="#08D9F2" strokeWidth="2.2" />
                <circle cx="50" cy="20" r="3" fill="#FFFFFF" />
                <circle cx="32" cy="38" r="2.5" fill="#08D9F2" />
                <circle cx="68" cy="38" r="2.5" fill="#08D9F2" />
                <circle cx="28" cy="52" r="2.5" fill="#078BFF" />
                <circle cx="72" cy="52" r="2.5" fill="#8B5CF6" />
                <circle cx="50" cy="50" r="3" fill="#08D9F2" />
                <circle cx="38" cy="68" r="2.5" fill="#078BFF" />
                <circle cx="62" cy="68" r="2.5" fill="#078BFF" />
                <circle cx="50" cy="78" r="3" fill="#FFFFFF" />
                <line x1="32" y1="38" x2="50" y2="50" stroke="#08D9F2" strokeWidth="1.2" opacity="0.7" />
                <line x1="68" y1="38" x2="50" y2="50" stroke="#08D9F2" strokeWidth="1.2" opacity="0.7" />
                <line x1="28" y1="52" x2="50" y2="50" stroke="#8B5CF6" strokeWidth="1.2" opacity="0.7" />
                <line x1="72" y1="52" x2="50" y2="50" stroke="#8B5CF6" strokeWidth="1.2" opacity="0.7" />
              </svg>
            </div>

            <div className="text-sm font-extrabold text-white tracking-tight">NeuroInsight</div>
            <div className="text-xs text-[#08D9F2] font-semibold mt-0.5">
              Multimodal AI for Alzheimer's Detection
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
