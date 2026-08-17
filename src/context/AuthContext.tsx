/**
 * GreenScan AI – Auth Context
 * Provides global farmer auth state: token, profile, login, signup, logout.
 */
import React, { createContext, useCallback, useContext, useState } from 'react';
import { ApiClient } from '../services/apiClient';

export interface FarmerProfile {
  id: string;
  name: string;
  email: string;
  farmName: string;
  totalFieldsCount: number;
  totalAcres: number;
  unreadNotifications: number;
  avatarEmoji?: string;
}

interface AuthState {
  token: string | null;
  farmer: FarmerProfile | null;
  isAuthenticated: boolean;
}

interface AuthContextValue extends AuthState {
  login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  signup: (name: string, email: string, password: string, farmName: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
  updateProfile: (partial: Partial<FarmerProfile>) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>({
    token: null,
    farmer: null,
    isAuthenticated: false,
  });

  const login = useCallback(async (email: string, password: string) => {
    try {
      const res = await ApiClient.login(email, password);
      if (res?.success && res.data?.token) {
        setAuthState({
          token: res.data.token,
          farmer: { ...res.data.farmer, avatarEmoji: '🧑‍🌾' },
          isAuthenticated: true,
        });
        return { success: true };
      }
      return { success: false, message: res?.message || 'Login failed. Please try again.' };
    } catch {
      return { success: false, message: 'Network error. Check your connection.' };
    }
  }, []);

  const signup = useCallback(async (
    name: string,
    email: string,
    _password: string,
    farmName: string,
  ) => {
    try {
      const res = await ApiClient.signup(name, email, farmName);
      if (res?.success && res.data?.token) {
        setAuthState({
          token: res.data.token,
          farmer: { ...res.data.farmer, avatarEmoji: '🧑‍🌾' },
          isAuthenticated: true,
        });
        return { success: true };
      }
      return { success: false, message: res?.message || 'Registration failed. Please try again.' };
    } catch {
      return { success: false, message: 'Network error. Check your connection.' };
    }
  }, []);

  const logout = useCallback(() => {
    setAuthState({ token: null, farmer: null, isAuthenticated: false });
  }, []);

  const updateProfile = useCallback((partial: Partial<FarmerProfile>) => {
    setAuthState(prev => ({
      ...prev,
      farmer: prev.farmer ? { ...prev.farmer, ...partial } : null,
    }));
  }, []);

  return (
    <AuthContext.Provider value={{ ...authState, login, signup, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) { throw new Error('useAuth must be used within AuthProvider'); }
  return ctx;
};
