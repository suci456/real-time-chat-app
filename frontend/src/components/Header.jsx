/**
 * components/Header.jsx — App top bar
 */

import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import { disconnectSocket } from '../services/socket';

const styles = {
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 24px',
    height: '64px',
    borderBottom: '1px solid var(--color-border)',
    background: 'rgba(13,15,26,0.85)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    flexShrink: 0,
    position: 'relative',
    zIndex: 10,
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  logo: {
    width: '36px',
    height: '36px',
    borderRadius: '10px',
    background: 'var(--gradient-brand)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '18px',
    boxShadow: '0 4px 15px rgba(124,58,237,0.4)',
    flexShrink: 0,
  },
  brandName: {
    fontSize: 'var(--font-size-lg)',
    fontWeight: 700,
    background: 'var(--gradient-brand)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    backgroundSize: '200% auto',
    animation: 'gradientShift 4s linear infinite',
  },
  right: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
  },
  statusDot: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: 'var(--font-size-sm)',
    color: 'var(--color-text-secondary)',
  },
  dot: (connected) => ({
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: connected ? 'var(--color-online)' : 'var(--color-offline)',
    boxShadow: connected ? '0 0 6px var(--color-online)' : 'none',
    transition: 'all var(--transition-base)',
  }),
  userBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '6px 12px',
    background: 'var(--color-bg-glass)',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-full)',
  },
  username: {
    fontSize: 'var(--font-size-sm)',
    fontWeight: 500,
    color: 'var(--color-text-primary)',
  },
  logoutBtn: {
    background: 'rgba(239,68,68,0.12)',
    border: '1px solid rgba(239,68,68,0.25)',
    color: '#ef4444',
    borderRadius: 'var(--radius-sm)',
    padding: '6px 14px',
    fontSize: 'var(--font-size-sm)',
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'all var(--transition-fast)',
    fontFamily: 'var(--font-base)',
  },
};

export default function Header() {
  const { username, logout } = useAuth();
  const { isConnected } = useSocket();

  const handleLogout = () => {
    disconnectSocket();
    logout();
  };

  return (
    <header style={styles.header}>
      <div style={styles.brand}>
        <div style={styles.logo}>💬</div>
        <span style={styles.brandName}>ChatSphere</span>
      </div>

      <div style={styles.right}>
        <div style={styles.statusDot}>
          <span style={styles.dot(isConnected)} />
          <span>{isConnected ? 'Connected' : 'Connecting...'}</span>
        </div>

        {username && (
          <div style={styles.userBadge}>
            <span style={{ fontSize: '14px' }}>👤</span>
            <span style={styles.username}>{username}</span>
          </div>
        )}

        <button
          style={styles.logoutBtn}
          onClick={handleLogout}
          onMouseEnter={(e) => {
            e.target.style.background = 'rgba(239,68,68,0.22)';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'rgba(239,68,68,0.12)';
          }}
        >
          Leave
        </button>
      </div>
    </header>
  );
}
