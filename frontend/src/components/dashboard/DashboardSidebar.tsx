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
      {mobileOpen && <div className="fixed inset-0 bg-ink/35 backdrop-blur-sm z-40 lg:hidden" onClick={onCloseMobile} />}
      <aside
        className={`glass fixed z-50 lg:z-30 top-3 lg:top-[5.75rem] bottom-3 left-3 w-64 p-3 flex flex-col overflow-y-auto transition-[translate,visibility] duration-300 lg:translate-x-0 lg:visible print:hidden ${
          mobileOpen ? 'glass-solid translate-x-0' : 'invisible -translate-x-[110%]'
        }`}
      >
        <div className="flex lg:hidden items-center justify-between pl-3 pb-2">
          <span className="font-semibold">Menu</span>
          <button onClick={onCloseMobile} className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-white/70" aria-label="Close Sidebar"><X size={20} /></button>
        </div>
        <nav className="space-y-1" aria-label="Clinical Navigation">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.name} to={item.path} onClick={onCloseMobile} aria-current={item.active ? 'page' : undefined}
                className={`flex items-center gap-3 px-3.5 py-3 rounded-[1.1rem] text-[0.9375rem] transition-colors ${
                  item.active ? 'font-semibold bg-white/90 shadow-[inset_0_1px_0_#fff,0_2px_8px_-2px_rgb(24_34_52/0.22)]' : 'text-ink-2 hover:text-ink hover:bg-white/50'
                }`}>
                <Icon size={19} strokeWidth={1.9} className={`shrink-0 ${item.active ? 'text-accent' : 'text-ink-3'}`} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
        <p className="mt-auto px-3.5 pt-6 pb-2 text-sm text-ink-3 leading-relaxed">Research use only. Results are not a diagnosis.</p>
      </aside>
    </>
  );
}
