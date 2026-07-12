/**
 * App.jsx — Root application component
 * Sets up providers and handles routing between Login and Chat.
 */

import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SocketProvider } from './context/SocketContext';
import Login from './pages/Login';
import Chat from './pages/Chat';

/** Inner component that reads auth state after providers mount */
function AppRouter() {
  const { isLoggedIn } = useAuth();

  if (!isLoggedIn) {
    return <Login />;
  }

  return (
    <SocketProvider>
      <Chat />
    </SocketProvider>
  );
}

/** Root: wraps the whole app in providers */
export default function App() {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  );
}
