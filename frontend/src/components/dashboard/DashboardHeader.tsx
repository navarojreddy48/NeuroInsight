import {useState, useEffect, useRef} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {Menu, Bell, LogOut, ChevronDown, Info, User} from 'lucide-react';
import {fetchHealth} from '../../services/api';
import type {ServiceHealth} from '../../types';
import {useAuth} from '../../context/AuthContext';
import {Logo} from '../Shell';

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

  const displayName = user?.full_name || 'Signed-in user';
  const displayRole = user?.role ? (user.role === 'researcher' ? 'Research Investigator' : user.role) : 'Research User';
  const displayEmail = user?.email || '';

  // Check health on mount and periodically
  const checkServiceHealth = async () => {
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

  const statusItems = [
    {name: 'Analysis service', ok: engineState !== 'offline' && healthData !== null},
    {name: 'Scan processing', ok: Boolean(healthData?.raw_scan_preprocessing)},
    {name: 'Deep-learning network', ok: Boolean(healthData?.hybrid_network)},
    {name: 'CN vs AD model', ok: Boolean(healthData?.regional_models)},
    {name: 'Database', ok: Boolean(healthData?.database_connected)},
  ];
  const problem = engineState !== 'checking' && statusItems.some((item) => !item.ok);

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

  const engine = {
    checking: {dot: 'bg-amber-500 animate-pulse', text: 'Connecting Engine...'},
    ready: {dot: 'bg-cn', text: 'Engine Ready'},
    offline: {dot: 'bg-rose-600', text: 'Engine Offline'},
  }[engineState];

  return (
    <header className="fixed top-3 inset-x-3 z-40 print:hidden">
      <div className="glass glass-bar h-[4.25rem] pl-3 sm:pl-5 pr-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button onClick={onOpenMobile} className="lg:hidden w-11 h-11 flex items-center justify-center rounded-full hover:bg-white/70" aria-label="Toggle navigation"><Menu size={20} /></button>
          <Logo />
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <div className="hidden md:flex items-center gap-2 px-3 text-[0.9375rem] text-ink-2"><span className={`w-2.5 h-2.5 rounded-full ${engine.dot}`} />{engine.text}</div>

          <div className="relative" ref={notifRef}>
            <button onClick={() => setNotificationsOpen(!notificationsOpen)} aria-expanded={notificationsOpen}
              className="relative w-11 h-11 flex items-center justify-center rounded-full text-ink-2 hover:bg-white/70"
              aria-label={problem ? 'System status: something is not working' : 'System status'}>
              <Bell size={20} />
              {problem && <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-rose-600 rounded-full ring-2 ring-white" />}
            </button>
            {notificationsOpen && (
              <div className="glass glass-solid absolute right-0 top-14 w-72 p-5 max-sm:-right-14">
                <h4 className="font-semibold">System status</h4>
                <p className="text-sm text-ink-3 mt-0.5">Checked every 30 seconds</p>
                <ul className="mt-4 space-y-3 text-[0.9375rem]">
                  {statusItems.map((item) => (
                    <li key={item.name} className="flex items-center justify-between gap-3">
                      <span>{item.name}</span>
                      <span className={`font-semibold ${item.ok ? 'text-cn' : 'text-rose-700'}`}>{item.ok ? 'Working' : 'Not working'}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="relative" ref={profileRef}>
            <button onClick={() => setProfileOpen(!profileOpen)} aria-expanded={profileOpen} aria-label={`Account: ${displayName}`}
              className="flex items-center gap-2.5 min-h-11 pl-1.5 pr-1.5 sm:pr-3 rounded-full hover:bg-white/70">
              <span className="w-9 h-9 rounded-full flex items-center justify-center text-white bg-gradient-to-b from-[#6f7b8e] to-[#434d5d] shadow-[inset_0_1px_0_rgb(255_255_255/0.5)]"><User size={17} /></span>
              <span className="hidden sm:flex flex-col text-left leading-tight">
                <span className="text-[0.9375rem] font-semibold">{displayName}</span>
                <span className="text-[0.8125rem] text-ink-3">{displayRole}</span>
              </span>
              <ChevronDown size={15} className="text-ink-3 hidden sm:block" />
            </button>
            {profileOpen && (
              <div className="glass glass-solid absolute right-0 top-14 w-64 p-2">
                <div className="px-3.5 py-3">
                  <div className="font-semibold">{displayName}</div>
                  <div className="text-sm text-ink-3 truncate">{displayEmail}</div>
                </div>
                <Link to="/about-platform" className="flex items-center gap-2.5 px-3.5 py-3 rounded-2xl hover:bg-ink/6"><Info size={17} /><span>About Platform</span></Link>
                <button type="button" className="w-full flex items-center gap-2.5 px-3.5 py-3 rounded-2xl text-rose-700 hover:bg-rose-50"
                  onClick={async () => {
                    setProfileOpen(false);
                    await logout();
                    navigate('/', {replace: true});
                  }}>
                  <LogOut size={17} /><span>Sign Out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
