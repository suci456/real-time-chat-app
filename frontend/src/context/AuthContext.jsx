/**
 * context/AuthContext.jsx — Username / session state
 * Provides the current username and a setter across the app.
 */

import React, { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [username, setUsernameState] = useState(
    () => sessionStorage.getItem('chat_username') || null
  );

  const login = useCallback((name) => {
    const trimmed = name.trim();
    sessionStorage.setItem('chat_username', trimmed);
    setUsernameState(trimmed);
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem('chat_username');
    setUsernameState(null);
  }, []);

  return (
    <AuthContext.Provider value={{ username, login, logout, isLoggedIn: !!username }}>
      {children}
    </AuthContext.Provider>
  );
}

/**
 * Hook to consume the AuthContext.
 * @returns {{ username: string|null, login: Function, logout: Function, isLoggedIn: boolean }}
 */
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
