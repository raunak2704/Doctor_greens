import React, { useCallback, useMemo, useState } from 'react';
import { AuthContext, type AuthContextValue, type DemoUser } from './authContextObject';

// Demo-only authentication flag. This must be replaced with real authentication before launch.
const AUTH_STORAGE_KEY = 'doctor_greens_demo_logged_in';

const DEMO_USER: DemoUser = {
  name: 'Demo User',
  shortName: 'Demo',
  email: 'demo@example.com',
};

function readLoggedInFlag(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(AUTH_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(readLoggedInFlag);

  const login = useCallback(() => {
    setIsLoggedIn(true);
    try {
      // Store only the boolean logged-in flag; never store passwords or credentials.
      window.localStorage.setItem(AUTH_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage errors (e.g. private browsing or quota limits)
    }
  }, []);

  const logout = useCallback(() => {
    setIsLoggedIn(false);
    try {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      isLoggedIn,
      user: isLoggedIn ? DEMO_USER : null,
      login,
      logout,
    }),
    [isLoggedIn, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
