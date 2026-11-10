import type {ReactNode} from 'react';
import {Navigate, useLocation} from 'react-router-dom';
import {useAuth} from '../../context/AuthContext';
import {Loader2} from 'lucide-react';

interface ProtectedRouteProps {
  children?: ReactNode;
}

export default function ProtectedRoute({children}: ProtectedRouteProps) {
  const {isAuthenticated, isLoading} = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#06152F] flex flex-col items-center justify-center text-white space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-[#0B2B55] border border-[#08D9F2]/40 flex items-center justify-center text-[#08D9F2] shadow-lg animate-pulse">
          <Loader2 size={24} className="animate-spin text-[#08D9F2]" />
        </div>
        <div className="text-xs font-semibold text-slate-400">
          Verifying research authorization...
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    // Redirect unauthenticated user to /login and preserve intended destination
    return <Navigate to="/login" state={{from: location}} replace />;
  }

  return children ? <>{children}</> : null;
}
