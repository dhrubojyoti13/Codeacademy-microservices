import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type { User } from '../types';

type AuthContextValue = {
  user: User | null;
  token: string | null;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function readStoredUser(): User | null {
  try {
    const saved = localStorage.getItem('codeacademy_user');
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem('codeacademy_token')
  );
  const [user, setUser] = useState<User | null>(() => readStoredUser());

  useEffect(() => {
    const syncAuth = () => {
      setToken(localStorage.getItem('codeacademy_token'));
      setUser(readStoredUser());
    };

    window.addEventListener('codeacademy:auth-changed', syncAuth);
    window.addEventListener('storage', syncAuth);
    return () => {
      window.removeEventListener('codeacademy:auth-changed', syncAuth);
      window.removeEventListener('storage', syncAuth);
    };
  }, []);

  function logout() {
    localStorage.removeItem('codeacademy_token');
    localStorage.removeItem('codeacademy_user');
    setToken(null);
    setUser(null);
    window.dispatchEvent(new Event('codeacademy:auth-changed'));
  }

  return (
    <AuthContext.Provider value={{ user, token, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used inside AuthProvider');
  return value;
}
