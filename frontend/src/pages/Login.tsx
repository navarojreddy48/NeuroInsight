import {useState, useEffect, type FormEvent} from 'react';
import {Link, useNavigate, useLocation} from 'react-router-dom';
import {Mail, Lock, Eye, EyeOff, ArrowRight, AlertCircle, Loader2, ShieldCheck} from 'lucide-react';
import {useAuth} from '../context/AuthContext';

export default function Login() {
  const {login, isAuthenticated} = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // If already logged in, redirect to destination or dashboard
  useEffect(() => {
    if (isAuthenticated) {
      const target = (location.state as {from?: {pathname?: string}} | null)?.from?.pathname || '/dashboard';
      if (location.pathname !== target) {
        navigate(target, {replace: true});
      }
    }
  }, [isAuthenticated, navigate, location.pathname, location.state]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleanEmail = email.trim();
    if (!cleanEmail) {
      setError('Please enter your email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setLoading(true);
    try {
      await login({email: cleanEmail, password}, rememberMe);
      const target = (location.state as {from?: {pathname?: string}} | null)?.from?.pathname || '/dashboard';
      navigate(target, {replace: true});
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Invalid email or password.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#06152F] text-white flex flex-col justify-between selection:bg-[#08D9F2] selection:text-[#06152F]">
      {/* Background Neural Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#0B2B55_1px,transparent_1px)] [background-size:24px_24px] opacity-35 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[450px] h-[450px] bg-[#078BFF]/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-[#08D9F2]/10 rounded-full blur-[90px] pointer-events-none" />

      {/* Top Header / Branding */}
      <header className="px-6 lg:px-12 py-6 relative z-10 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3.5 group cursor-pointer">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0B2B55] to-[#06152F] border border-[#08D9F2]/40 flex items-center justify-center text-[#08D9F2] shadow-lg group-hover:border-[#08D9F2] transition-all">
            <svg viewBox="0 0 24 24" className="w-5 h-5 group-hover:scale-105 transition-transform" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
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
            <span className="text-xs font-bold tracking-wider text-slate-400 uppercase -mt-0.5">
              Explainable Multimodal AI
            </span>
          </div>
        </Link>

        <Link
          to="/"
          className="text-xs font-semibold text-slate-400 hover:text-white transition-colors"
        >
          Back to Home
        </Link>
      </header>

      {/* Main Form Container */}
      <main className="flex-1 flex items-center justify-center px-4 py-8 relative z-10">
        <div className="w-full max-w-md bg-[#071A36] rounded-3xl border border-[#0B2B55] p-8 shadow-2xl space-y-6">
          
          {/* Form Header */}
          <div className="space-y-1.5 text-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B2B55]/70 border border-[#08D9F2]/30 text-xs font-bold text-[#08D9F2] uppercase tracking-wider mb-2">
              <ShieldCheck size={13} />
              <span>Researcher Sign In</span>
            </div>
            <h1 className="text-2xl font-extrabold text-white tracking-tight">
              Welcome back
            </h1>
            <p className="text-xs text-slate-300">
              Sign in to access your clinical research dashboard and models
            </p>
          </div>

          {/* Error Banner */}
          {error && (
            <div className="p-3.5 rounded-xl bg-rose-950/50 border border-rose-800/80 flex items-start gap-2.5 text-rose-200 text-xs animate-in fade-in duration-150">
              <AlertCircle size={16} className="text-rose-400 shrink-0 mt-0.5" />
              <div className="leading-snug">{error}</div>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Email Field */}
            <div className="space-y-1.5">
              <label htmlFor="email" className="block text-xs font-bold text-slate-200">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail size={16} />
                </div>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@institution.edu"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#06152F] border border-[#0B2B55] focus:border-[#08D9F2] focus:ring-1 focus:ring-[#08D9F2] rounded-xl text-sm text-white placeholder-slate-500 transition-colors outline-hidden"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <label htmlFor="password" className="block text-xs font-bold text-slate-200">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock size={16} />
                </div>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 bg-[#06152F] border border-[#0B2B55] focus:border-[#08D9F2] focus:ring-1 focus:ring-[#08D9F2] rounded-xl text-sm text-white placeholder-slate-500 transition-colors outline-hidden"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-white transition-colors cursor-pointer"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Remember Me Toggle */}
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded bg-[#06152F] border-[#0B2B55] text-[#078BFF] focus:ring-0 focus:ring-offset-0"
                />
                <span className="text-xs text-slate-300">Keep me signed in</span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 bg-[#08D9F2] hover:bg-[#078BFF] text-[#06152F] hover:text-white font-extrabold text-sm rounded-xl shadow-lg shadow-[#08D9F2]/20 hover:shadow-[#078BFF]/40 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight size={16} strokeWidth={2.5} />
                </>
              )}
            </button>
          </form>

          {/* Link to Register */}
          <div className="text-center pt-2 border-t border-[#0B2B55]">
            <p className="text-xs text-slate-300">
              Don't have an account?{' '}
              <Link to="/register" className="font-bold text-[#08D9F2] hover:underline">
                Create one
              </Link>
            </p>
          </div>

        </div>
      </main>

      {/* Simple Footer */}
      <footer className="py-4 text-center text-xs text-slate-300 relative z-10 border-t border-[#0B2B55]/50">
        NeuroInsight Investigational Research Platform &copy; 2026. For academic evaluation only.
      </footer>
    </div>
  );
}
