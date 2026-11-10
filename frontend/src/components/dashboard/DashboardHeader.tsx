import {useState, useEffect, useRef} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {
  Menu,
  Bell,
  CheckCircle2,
  RefreshCw,
  LogOut,
  ChevronDown,
  Activity,
  Info,
  User
} from 'lucide-react';
import {fetchHealth} from '../../services/api';
import type {ServiceHealth} from '../../types';
import {useAuth} from '../../context/AuthContext';

interface DashboardHeaderProps {
  onOpenMobile: () => void;
}

export default function DashboardHeader({onOpenMobile}: DashboardHeaderProps) {
  const {user, logout} = useAuth();
  const navigate = useNavigate();

  const [engineState, setEngineState] = useState<'checking' | 'ready' | 'offline'>('checking');
  const [healthData, setHealthData] = useState<ServiceHealth | null>(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const displayName = user?.full_name || 'Dr. Navaroj Reddy';
  const displayRole = user?.role ? (user.role === 'researcher' ? 'Research Investigator' : user.role) : 'Research User';
  const displayEmail = user?.email || 'operator@neuroinsight.local';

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
    const interval = setInterval(checkServiceHealth, 30000);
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
    <header className="fixed top-0 left-0 right-0 h-16 bg-[#071A36] border-b border-[#0B2B55] px-4 sm:px-6 flex items-center justify-between z-40 select-none">
      {/* Left: Mobile Toggle & Brand Logo */}
      <div className="flex items-center gap-4">
        <button
          onClick={onOpenMobile}
          className="lg:hidden text-slate-300 hover:text-white p-1.5 rounded-lg border border-[#0B2B55]"
          aria-label="Toggle navigation"
        >
          <Menu size={20} />
        </button>

        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0B2B55] to-[#071A36] border border-[#08D9F2]/60 flex items-center justify-center text-[#08D9F2] shadow-sm shadow-[#08D9F2]/30 group-hover:border-[#08D9F2] transition-colors">
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 4.5a2.5 2.5 0 0 0-4.96-.46 2.5 2.5 0 0 0-1.98 3 2.5 2.5 0 0 0-1.32 4.24 3 3 0 0 0 .34 5.58 2.5 2.5 0 0 0 2.96 3.08A2.5 2.5 0 0 0 12 19.5a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 12 4.5Z" />
              <path d="M12 4.5v15" stroke="#078BFF" />
              <path d="M16 8.5l-8 7" stroke="#08D9F2" strokeWidth="1.5" />
              <path d="M8 8.5l8 7" stroke="#08D9F2" strokeWidth="1.5" />
            </svg>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="text-lg font-extrabold tracking-tight text-white flex items-center">
              Neuro<span className="text-[#08D9F2]">Insight</span>
            </span>
            <span className="text-slate-500 font-normal">|</span>
            <span className="hidden sm:inline-block text-xs font-semibold text-slate-300">
              AI for Brain Health
            </span>
          </div>
        </Link>
      </div>

      {/* Right: Engine Status, Notifications & Dr. Navaroj Reddy Profile */}
      <div className="flex items-center gap-3 sm:gap-5">
        
        {/* Backend Engine Status Pill */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B2B55]/70 border border-[#08D9F2]/25 text-xs">
          {engineState === 'checking' && (
            <>
              <RefreshCw size={12} className="animate-spin text-amber-400" />
              <span className="font-semibold text-amber-300 text-[11px]">Connecting Engine...</span>
            </>
          )}
          {engineState === 'ready' && (
            <>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
              <span className="font-bold text-emerald-300 text-[11px]">Engine Ready</span>
            </>
          )}
          {engineState === 'offline' && (
            <>
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              <span className="font-bold text-rose-300 text-[11px]">Engine Offline</span>
            </>
          )}
        </div>

        {/* Notifications Icon with Red Dot */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="relative p-2 text-slate-300 hover:text-white hover:bg-[#0B2B55] rounded-xl transition-colors"
            aria-label="Notifications"
          >
            <Bell size={19} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#EF4444] rounded-full ring-2 ring-[#071A36]" />
          </button>

          {notificationsOpen && (
            <div className="absolute right-0 mt-3 w-80 bg-white rounded-2xl border border-[#DFE9F5] shadow-xl p-4 z-50 animate-in fade-in duration-150">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                <h4 className="text-xs font-bold text-[#142B4E] uppercase tracking-wider">
                  System Notifications
                </h4>
                <span className="text-[10px] text-slate-400">Live Status</span>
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
                    <div className="text-[11px] text-slate-500">Paired MRI/PET inference service active.</div>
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
            className="flex items-center gap-3 py-1 px-2 rounded-xl hover:bg-[#0B2B55]/70 transition-colors text-white"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#0B2B55] to-[#078BFF] border border-[#08D9F2]/50 text-white flex items-center justify-center shadow-xs">
              <User size={16} className="text-white" />
            </div>
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-xs font-bold text-white leading-tight">{displayName}</span>
              <span className="text-[10px] font-medium text-slate-400">{displayRole}</span>
            </div>
            <ChevronDown size={14} className="text-slate-400 hidden sm:block" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl border border-[#DFE9F5] shadow-xl p-3 z-50 animate-in fade-in duration-150 space-y-1">
              <div className="px-3 py-2 border-b border-slate-100 mb-1">
                <div className="text-xs font-bold text-[#142B4E]">{displayName}</div>
                <div className="text-[10px] text-slate-400 font-mono truncate">{displayEmail}</div>
              </div>

              <Link
                to="/about"
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-600 hover:text-[#078BFF] hover:bg-[#F3F7FD] transition-colors"
              >
                <Info size={14} />
                <span>About Platform</span>
              </Link>

              <button
                type="button"
                onClick={async () => {
                  setProfileOpen(false);
                  await logout();
                  navigate('/', {replace: true});
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer text-left"
              >
                <LogOut size={14} />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}
