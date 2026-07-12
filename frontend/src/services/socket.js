/**
 * services/socket.js — Socket.io client singleton
 * Creates and exports a single socket instance for the whole app.
 */

import { io } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

let socket = null;

/**
 * Returns the socket singleton, creating it if it doesn't exist.
 * @returns {import('socket.io-client').Socket}
 */
export function getSocket() {
  if (!socket) {
    socket = io(SOCKET_URL, {
      autoConnect: false,        // We connect manually after username is set
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      timeout: 10000,
    });
  }
  return socket;
}

/**
 * Connects the socket and emits user:join
 * @param {string} username
 */
export function connectSocket(username) {
  const s = getSocket();
  if (!s.connected) {
    s.connect();
  }
  s.emit('user:join', { username });
}

/**
 * Gracefully disconnects the socket.
 */
export function disconnectSocket() {
  if (socket && socket.connected) {
    socket.disconnect();
  }
}
