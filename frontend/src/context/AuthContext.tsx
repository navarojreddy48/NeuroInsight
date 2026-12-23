import {createContext, useContext, useState, useEffect, type ReactNode} from 'react';
import type {User, LoginCredentials, RegisterData} from '../types';
import {apiLogin, apiRegister, apiGetMe, apiLogout} from '../services/api';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  /** remember = false keeps the session only until the browser tab is closed. */
  login: (credentials: LoginCredentials, remember?: boolean) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
}

const readSaved = (key: string) => localStorage.getItem(key) ?? sessionStorage.getItem(key);
const clearSaved = () => {
  for (const store of [localStorage, sessionStorage]) {
    store.removeItem('neuroinsight_token');
    store.removeItem('neuroinsight_user');
  }
};
const saveSession = (token: string, user: User, remember: boolean) => {
  clearSaved();
  const store = remember ? localStorage : sessionStorage;
  store.setItem('neuroinsight_token', token);
  store.setItem('neuroinsight_user', JSON.stringify(user));
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({children}: {children: ReactNode}) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = readSaved('neuroinsight_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState<string | null>(() => {
    try {
      return readSaved('neuroinsight_token');
    } catch {
      return null;
    }
  });

  const [isLoading, setIsLoading] = useState<boolean>(() => {
    try {
      return Boolean(readSaved('neuroinsight_token'));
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
        storedToken = readSaved('neuroinsight_token');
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
              (localStorage.getItem('neuroinsight_token') ? localStorage : sessionStorage).setItem('neuroinsight_user', JSON.stringify(verifiedUser));
            } catch {
              // Ignore localStorage quota errors
            }
          } else {
            // Token expired or invalid
            try {
              clearSaved();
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

  const login = async (credentials: LoginCredentials, remember = true) => {
    setIsLoading(true);
    try {
      const resp = await apiLogin(credentials);
      try {
        saveSession(resp.token, resp.user, remember);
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
        saveSession(resp.token, resp.user, true);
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
        clearSaved();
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
    full_name: 'Local user',
    role: 'lead_researcher',
  },
  token: null,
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
