/**
 * hooks/useMessages.js — Message state management hook
 * Loads history on mount, subscribes to real-time socket updates.
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { MessageAPI } from '../services/api';
import { useSocket } from '../context/SocketContext';

/**
 * @returns {{
 *   messages: Array,
 *   typingUsers: string[],
 *   onlineUsers: Object[],
 *   sendMessage: (text: string) => void,
 *   isLoadingHistory: boolean,
 *   historyError: string|null,
 * }}
 */
export function useMessages() {
  const [messages, setMessages] = useState([]);
  const [typingUsers, setTypingUsers] = useState([]);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(true);
  const [historyError, setHistoryError] = useState(null);

  const { emit, on, isConnected } = useSocket();
  const typingTimeoutRef = useRef(null);
  const isTypingRef = useRef(false);

  // ─── Load chat history from REST API on mount ──────────────────
  useEffect(() => {
    let cancelled = false;
    setIsLoadingHistory(true);

    MessageAPI.getHistory(100)
      .then((data) => {
        if (!cancelled) {
          setMessages(data);
          setHistoryError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) setHistoryError(err.message);
      })
      .finally(() => {
        if (!cancelled) setIsLoadingHistory(false);
      });

    return () => { cancelled = true; };
  }, []);

  // ─── Subscribe to real-time socket events ─────────────────────
  useEffect(() => {
    // New message broadcast
    const offMessage = on('message:new', ({ message }) => {
      setMessages((prev) => {
        // Avoid duplicate if message was sent by us via REST
        if (prev.some((m) => m.id === message.id)) return prev;
        return [...prev, message];
      });
    });

    // Typing indicator
    const offTyping = on('typing:update', ({ typingUsers: users }) => {
      setTypingUsers(users);
    });

    // Online users updates
    const offUserJoined = on('user:joined', ({ onlineUsers: users }) => {
      setOnlineUsers(users);
    });

    const offUserLeft = on('user:left', ({ onlineUsers: users }) => {
      setOnlineUsers(users);
    });

    const offOnlineUsers = on('online:users', ({ users }) => {
      setOnlineUsers(users);
    });

    return () => {
      offMessage();
      offTyping();
      offUserJoined();
      offUserLeft();
      offOnlineUsers();
    };
  }, [on]);

  // ─── Send a message via Socket.io ─────────────────────────────
  const sendMessage = useCallback((text) => {
    if (!text || !text.trim()) return;
    emit('message:send', { text: text.trim() });

    // Stop typing indicator
    emit('typing:stop');
    isTypingRef.current = false;
    clearTimeout(typingTimeoutRef.current);
  }, [emit]);

  // ─── Typing indicator helpers (exposed for MessageInput) ───────
  const handleTyping = useCallback(() => {
    if (!isTypingRef.current) {
      emit('typing:start');
      isTypingRef.current = true;
    }
    clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      emit('typing:stop');
      isTypingRef.current = false;
    }, 2000);
  }, [emit]);

  const stopTyping = useCallback(() => {
    clearTimeout(typingTimeoutRef.current);
    if (isTypingRef.current) {
      emit('typing:stop');
      isTypingRef.current = false;
    }
  }, [emit]);

  return {
    messages,
    typingUsers,
    onlineUsers,
    sendMessage,
    handleTyping,
    stopTyping,
    isLoadingHistory,
    historyError,
    isConnected,
  };
}
