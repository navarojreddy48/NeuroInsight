import type {ReactNode} from 'react';
import {Navigate, useLocation} from 'react-router-dom';
import {useAuth} from '../../context/AuthContext';
import {Loader2} from 'lucide-react';
import {Backdrop} from '../Shell';

interface ProtectedRouteProps {
  children?: ReactNode;
}

export default function ProtectedRoute({children}: ProtectedRouteProps) {
  const {isAuthenticated, isLoading} = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-ink-2">
        <Backdrop />
        <Loader2 size={28} className="animate-spin text-accent" />
        <div>Checking your sign-in...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    // Redirect unauthenticated user to /login and preserve intended destination
    return <Navigate to="/login" state={{from: location}} replace />;
  }

  return children ? <>{children}</> : null;
}
