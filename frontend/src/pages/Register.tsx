import {useState, useEffect, type FormEvent} from 'react';
import {Link, useNavigate, useLocation} from 'react-router-dom';
import {useAuth} from '../context/AuthContext';
import {AuthShell, Field, SubmitButton} from '../components/auth/AuthShell';

export default function Register() {
  const {register, isAuthenticated} = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acknowledged, setAcknowledged] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // If already logged in, redirect to dashboard
  useEffect(() => {
    if (isAuthenticated && location.pathname !== '/dashboard') {
      navigate('/dashboard', {replace: true});
    }
  }, [isAuthenticated, navigate, location.pathname]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleanName = fullName.trim();
    const cleanEmail = email.trim();

    if (!cleanName || cleanName.length < 2) {
      setError('Please provide your full name (at least 2 characters).');
      return;
    }
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setError('Please provide a valid institutional or research email address.');
      return;
    }
    if (password.length < 10) {
      setError('Use at least 10 characters for your password.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match. Please re-enter matching passwords.');
      return;
    }
    if (!acknowledged) {
      setError('Please acknowledge that NeuroInsight is an investigational research platform.');
      return;
    }

    setLoading(true);
    try {
      await register({
        full_name: cleanName,
        email: cleanEmail,
        password,
      });
      navigate('/dashboard', {replace: true});
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Registration failed. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell wide title="Create Research Account" intro="Use NeuroInsight to analyse MRI, amyloid PET and clinical data together." back={{to: '/login', label: 'Sign In Instead'}} error={error}>
      <form onSubmit={handleSubmit} className="space-y-5">
        <Field id="fullName" label="Full Name" type="text" autoComplete="name" value={fullName} onChange={setFullName} placeholder="Your full name" />
        <Field id="email" label="Institutional Email Address" type="email" autoComplete="email" value={email} onChange={setEmail} placeholder="researcher@university.edu" />
        <div className="grid sm:grid-cols-2 gap-5 sm:gap-4">
          <Field id="reg-password" label="Password" type={showPassword ? 'text' : 'password'} autoComplete="new-password" value={password} onChange={setPassword}
            placeholder="At least 10 characters" reveal={{shown: showPassword, toggle: () => setShowPassword(!showPassword), name: 'password'}} />
          <Field id="confirmPassword" label="Confirm Password" type={showConfirmPassword ? 'text' : 'password'} autoComplete="new-password" value={confirmPassword} onChange={setConfirmPassword}
            placeholder="Repeat password" reveal={{shown: showConfirmPassword, toggle: () => setShowConfirmPassword(!showConfirmPassword), name: 'confirm password'}} />
        </div>
        <label className="flex items-start gap-3 cursor-pointer select-none">
          <input type="checkbox" required checked={acknowledged} onChange={(e) => setAcknowledged(e.target.checked)} className="w-5 h-5 mt-0.5 shrink-0 accent-accent" />
          <span className="text-[0.9375rem] text-ink-2 leading-relaxed">
            I understand that NeuroInsight is an investigational research prototype for academic evaluation and does not possess regulatory clearance as an autonomous diagnostic device.
          </span>
        </label>
        <SubmitButton loading={loading} busy="Creating Account...">Create Account</SubmitButton>
      </form>
      <p className="text-center text-[0.9375rem] text-ink-2">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-accent hover:underline underline-offset-4">Sign in</Link>
      </p>
    </AuthShell>
  );
}
