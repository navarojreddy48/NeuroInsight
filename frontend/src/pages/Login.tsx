import {useState, useEffect, type FormEvent} from 'react';
import {Link, useNavigate, useLocation} from 'react-router-dom';
import {useAuth} from '../context/AuthContext';
import {AuthShell, Field, SubmitButton} from '../components/auth/AuthShell';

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
    <AuthShell title="Welcome back" intro="Sign in to open your analyses and run new ones." back={{to: '/', label: 'Back to Home'}} error={error}>
      <form onSubmit={handleSubmit} className="space-y-5">
        <Field id="email" label="Email Address" type="email" autoComplete="email" value={email} onChange={setEmail} placeholder="name@institution.edu" />
        <Field id="password" label="Password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" value={password} onChange={setPassword}
          placeholder="Your password" reveal={{shown: showPassword, toggle: () => setShowPassword(!showPassword), name: 'password'}} />
        <label className="flex items-center gap-3 py-1 cursor-pointer select-none">
          <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} className="w-5 h-5 accent-accent" />
          <span className="text-[0.9375rem] text-ink-2">Keep me signed in</span>
        </label>
        <SubmitButton loading={loading} busy="Signing in...">Sign In</SubmitButton>
      </form>
      <p className="text-center text-[0.9375rem] text-ink-2">
        Don't have an account?{' '}
        <Link to="/register" className="font-semibold text-accent hover:underline underline-offset-4">Create one</Link>
      </p>
    </AuthShell>
  );
}
