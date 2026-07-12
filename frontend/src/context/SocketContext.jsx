/**
 * context/SocketContext.jsx — Socket.io connection provider
 * Manages the socket lifecycle and exposes it to the component tree.
 */

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useRef,
  useCallback,
} from 'react';
import { getSocket, connectSocket, disconnectSocket } from '../services/socket';
import { useAuth } from './AuthContext';

const SocketContext = createContext(null);

export function SocketProvider({ children }) {
  const { username, isLoggedIn } = useAuth();
  const [isConnected, setIsConnected] = useState(false);
  const [connectionError, setConnectionError] = useState(null);
  const socketRef = useRef(null);

  useEffect(() => {
    if (!isLoggedIn || !username) return;

    const socket = getSocket();
    socketRef.current = socket;

    // ─── Socket lifecycle events ────────────────────────────────
    const onConnect = () => {
      setIsConnected(true);
      setConnectionError(null);
      // Announce ourselves to the server
      socket.emit('user:join', { username });
    };

    const onDisconnect = (reason) => {
      setIsConnected(false);
      if (reason === 'io server disconnect') {
        // Server explicitly disconnected — don't auto-reconnect
        setConnectionError('Disconnected by server');
      }
    };

    const onConnectError = (err) => {
      setIsConnected(false);
      setConnectionError(`Connection failed: ${err.message}`);
    };

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('connect_error', onConnectError);

    connectSocket(username);

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('connect_error', onConnectError);
      disconnectSocket();
    };
  }, [isLoggedIn, username]);

  /** Emit a socket event safely. */
  const emit = useCallback((event, data) => {
    const s = socketRef.current;
    if (s && s.connected) {
      s.emit(event, data);
    } else {
      console.warn(`[Socket] Cannot emit "${event}" — not connected`);
    }
  }, []);

  /** Subscribe to a socket event. Returns a cleanup fn. */
  const on = useCallback((event, handler) => {
    const s = getSocket();
    s.on(event, handler);
    return () => s.off(event, handler);
  }, []);

  return (
    <SocketContext.Provider value={{ socket: socketRef.current, isConnected, connectionError, emit, on }}>
      {children}
    </SocketContext.Provider>
  );
}

/**
 * Hook to consume the SocketContext.
 */
export function useSocket() {
  const ctx = useContext(SocketContext);
  if (!ctx) throw new Error('useSocket must be used within a SocketProvider');
  return ctx;
}
