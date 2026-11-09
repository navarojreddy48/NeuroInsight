import {useState, useEffect, useRef} from 'react';
import {
  Menu,
  Bell,
  CheckCircle2,
  RefreshCw,
  LogOut,
  ChevronDown,
  Activity,
  Info
} from 'lucide-react';
import {Link} from 'react-router-dom';
import {fetchHealth} from '../../services/api';
import type {ServiceHealth} from '../../types';

interface DashboardHeaderProps {
  onOpenMobile: () => void;
}

export default function DashboardHeader({onOpenMobile}: DashboardHeaderProps) {
  const [engineState, setEngineState] = useState<'checking' | 'ready' | 'offline'>('checking');
  const [healthData, setHealthData] = useState<ServiceHealth | null>(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  // Check health on mount and periodically
  const checkServiceHealth = async () => {
    setEngineState('checking');
    const result = await fetchHealth();
    if (result.connected && result.health) {
      setEngineState('ready');
      setHealthData(result.health);
    } else {
      setEngineState('offline');
      setHealthData(null);
    }
  };

  useEffect(() => {
    checkServiceHealth();
    const interval = setInterval(checkServiceHealth, 30000); // Check every 30s
    return () => clearInterval(interval);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotificationsOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="fixed top-0 right-0 left-0 lg:left-64 h-[72px] bg-white border-b border-[#DFE9F5] px-6 lg:px-8 flex items-center justify-between z-30 shadow-xs">
      {/* Left: Mobile Menu Toggle & Breadcrumb */}
      <div className="flex items-center gap-4">
        <button
          onClick={onOpenMobile}
          className="lg:hidden text-slate-500 hover:text-[#078BFF] p-1.5 rounded-lg border border-slate-200"
          aria-label="Toggle navigation"
        >
          <Menu size={20} />
        </button>

        <div className="flex items-center gap-2.5 text-xs">
          <span className="font-semibold text-slate-400">Application</span>
          <span className="text-slate-300">/</span>
          <span className="font-bold text-[#142B4E]">Dashboard</span>
          <span className="hidden sm:inline-flex text-[10px] font-bold text-[#078BFF] bg-[#F3F7FD] px-2 py-0.5 rounded-md border border-[#DFE9F5]">
            Clinical Workspace
          </span>
        </div>
      </div>

      {/* Right: Engine Status, Notifications & Profile */}
      <div className="flex items-center gap-4 sm:gap-6">
        
        {/* Backend Engine Connection Status */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F3F7FD] border border-[#DFE9F5] text-xs">
          {engineState === 'checking' && (
            <>
              <RefreshCw size={12} className="animate-spin text-amber-500" />
              <span className="font-semibold text-amber-700">Connecting...</span>
            </>
          )}
          {engineState === 'ready' && (
            <>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-bold text-emerald-700">Engine Ready</span>
            </>
          )}
          {engineState === 'offline' && (
            <>
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              <span className="font-bold text-rose-600">Engine Offline</span>
            </>
          )}
        </div>

        {/* Notifications Dropdown */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="relative p-2 text-slate-500 hover:text-[#078BFF] hover:bg-[#F3F7FD] rounded-xl transition-colors border border-transparent hover:border-[#DFE9F5]"
            aria-label="Notifications"
          >
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#08D9F2] rounded-full ring-2 ring-white" />
          </button>

          {notificationsOpen && (
            <div className="absolute right-0 mt-3 w-80 bg-white rounded-2xl border border-[#DFE9F5] shadow-xl p-4 z-50 animate-in fade-in duration-150">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                <h4 className="text-xs font-bold text-[#142B4E] uppercase tracking-wider">
                  System Notifications
                </h4>
                <span className="text-[10px] text-slate-400">Live Service Status</span>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="p-2.5 rounded-xl bg-blue-50/60 border border-blue-100 flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-[#078BFF] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#142B4E]">Pipeline Verified</div>
                    <div className="text-[11px] text-slate-500">
                      {healthData?.pipeline_id ? `Active: ${healthData.pipeline_id}` : 'Local tensor preparation verified.'}
                    </div>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-2.5">
                  <Activity size={16} className="text-[#08D9F2] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#142B4E]">Multimodal Ensemble Ready</div>
                    <div className="text-[11px] text-slate-500">Frozen weights loaded. Paired MRI/PET inference active.</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Research User Profile */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-3 pl-2 sm:pl-3 py-1 rounded-xl hover:bg-[#F3F7FD] transition-colors border border-transparent hover:border-[#DFE9F5]"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#0B2B55] to-[#078BFF] text-white font-bold text-xs flex items-center justify-center shadow-xs">
              NR
            </div>
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-xs font-bold text-[#142B4E] leading-tight">Dr. Navaroj Reddy</span>
              <span className="text-[10px] font-semibold text-[#078BFF]">Research User</span>
            </div>
            <ChevronDown size={14} className="text-slate-400 hidden sm:block" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl border border-[#DFE9F5] shadow-xl p-3 z-50 animate-in fade-in duration-150 space-y-1">
              <div className="px-3 py-2 border-b border-slate-100 mb-1">
                <div className="text-xs font-bold text-[#142B4E]">Dr. Navaroj Reddy</div>
                <div className="text-[10px] text-slate-400 font-mono truncate">Research Operator #041</div>
              </div>

              <Link
                to="/about"
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-600 hover:text-[#078BFF] hover:bg-[#F3F7FD] transition-colors"
              >
                <Info size={14} />
                <span>About Platform</span>
              </Link>

              <Link
                to="/"
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-600 hover:text-rose-600 hover:bg-rose-50 transition-colors"
              >
                <LogOut size={14} />
                <span>Return to Landing</span>
              </Link>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}
