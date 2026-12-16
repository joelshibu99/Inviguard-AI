import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import {
  clearAuth,
  getStoredUser,
  getToken,
  setStoredUser,
  setToken,
} from '../api/tokenStorage';
import type { AuthUser, Role } from '../types';

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

interface AuthContextValue extends AuthState {
  login: (
    username: string,
    password: string,
    role: Role,
  ) => Promise<{ ok: boolean; error?: string }>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const DUMMY_USERS: Record<string, AuthUser & { password: string }> = {
  INV001: {
    id: 'inv-001',
    username: 'INV001',
    name: 'Ananya Rao',
    role: 'invigilator',
    designation: 'Assistant Professor',
    department: 'Computer Science',
    phone: '9999999999',
    email: 'ananya.rao@inviguard.local',
    password: 'demo123',
  },
  ADM001: {
    id: 'adm-001',
    username: 'ADM001',
    name: 'Vikram Iyer',
    role: 'admin',
    designation: 'Exam Coordinator',
    department: 'Examinations',
    phone: '8888888888',
    email: 'vikram.iyer@inviguard.local',
    password: 'demo123',
  },
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    token: null,
    isLoading: true,
    isAuthenticated: false,
  });

  const loadStoredAuth = useCallback(async () => {
    try {
      const [token, user] = await Promise.all([getToken(), getStoredUser()]);
      setState({
        user: user as AuthUser | null,
        token,
        isLoading: false,
        isAuthenticated: !!(token && user),
      });
    } catch {
      setState({
        user: null,
        token: null,
        isLoading: false,
        isAuthenticated: false,
      });
    }
  }, []);

  useEffect(() => {
    loadStoredAuth();
  }, [loadStoredAuth]);

  const login = useCallback(
    async (username: string, password: string, role: Role) => {
      const id = username.trim().toUpperCase();
      const pwd = password.trim();
      if (!id || !pwd) {
        return { ok: false, error: 'Enter your ID and password' };
      }
      const dummy = DUMMY_USERS[id];
      if (!dummy || dummy.password !== pwd || dummy.role !== role) {
        return { ok: false, error: 'Invalid ID or password' };
      }
      const user: AuthUser = {
        id: dummy.id,
        username: dummy.username,
        name: dummy.name,
        role: dummy.role,
        designation: dummy.designation,
        department: dummy.department,
        phone: dummy.phone,
        email: dummy.email,
      };
      const token = `inviguard-${dummy.id}`;
      await Promise.all([setToken(token), setStoredUser(user)]);
      setState({ user, token, isLoading: false, isAuthenticated: true });
      return { ok: true };
    },
    [],
  );

  const logout = useCallback(async () => {
    await clearAuth();
    setState({
      token: null,
      user: null,
      isLoading: false,
      isAuthenticated: false,
    });
  }, []);

  const value: AuthContextValue = {
    ...state,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
