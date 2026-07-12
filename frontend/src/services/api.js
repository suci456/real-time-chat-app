/**
 * services/api.js — Axios REST API client
 * Centralizes all HTTP calls to the backend.
 */

import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: `${API_URL}/api`,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// Response interceptor for error logging
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const msg = error.response?.data?.error || error.message || 'Network error';
    console.error('[API Error]', msg);
    return Promise.reject(new Error(msg));
  }
);

export const MessageAPI = {
  /**
   * Fetch chat history from the backend.
   * @param {number} limit
   * @returns {Promise<Array>}
   */
  getHistory: async (limit = 100) => {
    const res = await api.get(`/messages?limit=${limit}`);
    return res.data.data;
  },

  /**
   * REST fallback: send a message.
   * @param {{ username: string, text: string }} payload
   * @returns {Promise<Object>}
   */
  sendMessage: async ({ username, text }) => {
    const res = await api.post('/messages', { username, text });
    return res.data.data;
  },
};

export const UserAPI = {
  /**
   * Fetch currently online users.
   * @returns {Promise<Array>}
   */
  getOnlineUsers: async () => {
    const res = await api.get('/users/online');
    return res.data.data;
  },
};

export default api;
