import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { storage, STORAGE_KEYS } from '../utils/storage';

interface AuthState {
  token: string | null;
  email: string | null;
}

interface AuthContextValue extends AuthState {
  login: (token: string, email: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function readInitial(): AuthState {
  return {
    token: storage.get<string>(STORAGE_KEYS.ROtoken),
    email: storage.get<string>(STORAGE_KEYS.ROemail),
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>(readInitial);

  const login = useCallback((token: string, email: string) => {
    storage.set(STORAGE_KEYS.ROtoken, token);
    storage.set(STORAGE_KEYS.ROemail, email);
    storage.set(STORAGE_KEYS.loggedIn, 'true');
    setState({ token, email });
  }, []);

  const logout = useCallback(() => {
    storage.remove(STORAGE_KEYS.ROtoken);
    storage.remove(STORAGE_KEYS.ROemail);
    storage.remove(STORAGE_KEYS.loggedIn);
    setState({ token: null, email: null });
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({ ...state, login, logout, isAuthenticated: !!state.token }),
    [state, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
