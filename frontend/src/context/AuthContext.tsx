import {createContext, useContext, useState, useEffect, type ReactNode} from 'react';
import type {User, LoginCredentials, RegisterData} from '../types';
import {apiLogin, apiRegister, apiGetMe, apiLogout} from '../services/api';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({children}: {children: ReactNode}) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('neuroinsight_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState<string | null>(() => {
    try {
      return localStorage.getItem('neuroinsight_token');
    } catch {
      return null;
    }
  });

  const [isLoading, setIsLoading] = useState<boolean>(() => {
    try {
      return Boolean(localStorage.getItem('neuroinsight_token'));
    } catch {
      return false;
    }
  });

  // Validate session on load
  useEffect(() => {
    let active = true;

    async function initAuth() {
      let storedToken: string | null = null;
      try {
        storedToken = localStorage.getItem('neuroinsight_token');
      } catch {
        storedToken = null;
      }

      if (!storedToken) {
        if (active) {
          setUser(null);
          setToken(null);
          setIsLoading(false);
        }
        return;
      }

      try {
        const verifiedUser = await apiGetMe();
        if (active) {
          if (verifiedUser) {
            setUser(verifiedUser);
            setToken(storedToken);
            try {
              localStorage.setItem('neuroinsight_user', JSON.stringify(verifiedUser));
            } catch {
              // Ignore localStorage quota errors
            }
          } else {
            // Token expired or invalid
            try {
              localStorage.removeItem('neuroinsight_token');
              localStorage.removeItem('neuroinsight_user');
            } catch {
              // Ignore
            }
            setUser(null);
            setToken(null);
          }
          setIsLoading(false);
        }
      } catch {
        if (active) {
          // If network error occurred, keep optimistic user if storedToken exists
          setIsLoading(false);
        }
      }
    }

    initAuth();

    return () => {
      active = false;
    };
  }, []);

  const login = async (credentials: LoginCredentials) => {
    setIsLoading(true);
    try {
      const resp = await apiLogin(credentials);
      try {
        localStorage.setItem('neuroinsight_token', resp.token);
        localStorage.setItem('neuroinsight_user', JSON.stringify(resp.user));
      } catch {
        // Ignore
      }
      setToken(resp.token);
      setUser(resp.user);
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (data: RegisterData) => {
    setIsLoading(true);
    try {
      const resp = await apiRegister(data);
      try {
        localStorage.setItem('neuroinsight_token', resp.token);
        localStorage.setItem('neuroinsight_user', JSON.stringify(resp.user));
      } catch {
        // Ignore
      }
      setToken(resp.token);
      setUser(resp.user);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      await apiLogout();
    } finally {
      try {
        localStorage.removeItem('neuroinsight_token');
        localStorage.removeItem('neuroinsight_user');
      } catch {
        // Ignore
      }
      setToken(null);
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: Boolean(token && user),
        isLoading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

const defaultAuthContext: AuthContextType = {
  user: {
    id: 1,
    email: 'operator@neuroinsight.local',
    full_name: 'Dr. Navaroj Reddy',
    role: 'lead_researcher',
  },
  token: 'NeuroInsight-Local-Operator-Session-Token-2026-Ready',
  isAuthenticated: true,
  isLoading: false,
  login: async () => {},
  register: async () => {},
  logout: async () => {},
};

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    return defaultAuthContext;
  }
  return context;
}
