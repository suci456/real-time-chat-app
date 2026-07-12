/**
 * pages/Login.jsx — Username entry / dummy auth screen
 */

import React, { useState, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';

const styles = {
  page: {
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    position: 'relative',
    overflow: 'hidden',
  },
  orbs: {
    position: 'absolute',
    inset: 0,
    pointerEvents: 'none',
    overflow: 'hidden',
    zIndex: 0,
  },
  orb1: {
    position: 'absolute',
    top: '-10%',
    left: '-5%',
    width: '500px',
    height: '500px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(124,58,237,0.2) 0%, transparent 70%)',
    filter: 'blur(40px)',
  },
  orb2: {
    position: 'absolute',
    bottom: '-15%',
    right: '-5%',
    width: '600px',
    height: '600px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%)',
    filter: 'blur(40px)',
  },
  card: {
    position: 'relative',
    zIndex: 1,
    width: '100%',
    maxWidth: '440px',
    background: 'rgba(20,23,40,0.85)',
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    border: '1px solid var(--color-border-strong)',
    borderRadius: '24px',
    padding: '48px 40px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)',
    animation: 'scaleIn 400ms ease both',
  },
  logoWrapper: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: '28px',
  },
  logo: {
    width: '72px',
    height: '72px',
    borderRadius: '20px',
    background: 'var(--gradient-brand)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '36px',
    boxShadow: '0 8px 30px rgba(124,58,237,0.45), 0 0 0 8px rgba(124,58,237,0.08)',
  },
  title: {
    textAlign: 'center',
    fontSize: 'var(--font-size-2xl)',
    fontWeight: 700,
    marginBottom: '8px',
    background: 'var(--gradient-brand)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  subtitle: {
    textAlign: 'center',
    color: 'var(--color-text-secondary)',
    fontSize: 'var(--font-size-sm)',
    marginBottom: '36px',
    lineHeight: 1.6,
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  label: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    fontSize: 'var(--font-size-sm)',
    fontWeight: 500,
    color: 'var(--color-text-secondary)',
  },
  inputWrapper: {
    position: 'relative',
  },
  input: {
    width: '100%',
    background: 'var(--color-bg-elevated)',
    border: '1px solid var(--color-border)',
    borderRadius: '12px',
    padding: '13px 16px 13px 44px',
    color: 'var(--color-text-primary)',
    fontSize: 'var(--font-size-md)',
    fontFamily: 'var(--font-base)',
    outline: 'none',
    transition: 'border-color var(--transition-fast), box-shadow var(--transition-fast)',
    boxSizing: 'border-box',
  },
  inputIcon: {
    position: 'absolute',
    left: '14px',
    top: '50%',
    transform: 'translateY(-50%)',
    fontSize: '18px',
    pointerEvents: 'none',
  },
  error: {
    padding: '10px 14px',
    background: 'rgba(239,68,68,0.1)',
    border: '1px solid rgba(239,68,68,0.25)',
    borderRadius: '10px',
    color: '#ef4444',
    fontSize: 'var(--font-size-sm)',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  submitBtn: {
    padding: '14px',
    background: 'var(--gradient-brand)',
    border: 'none',
    borderRadius: '12px',
    color: '#fff',
    fontSize: 'var(--font-size-md)',
    fontWeight: 600,
    fontFamily: 'var(--font-base)',
    cursor: 'pointer',
    boxShadow: '0 4px 20px rgba(124,58,237,0.45)',
    transition: 'all var(--transition-fast)',
    marginTop: '4px',
    letterSpacing: '0.02em',
  },
  features: {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    marginTop: '28px',
    flexWrap: 'wrap',
  },
  feature: {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    fontSize: 'var(--font-size-xs)',
    color: 'var(--color-text-muted)',
  },
};

const FEATURES = [
  { icon: '⚡', label: 'Real-time' },
  { icon: '🔒', label: 'Secure' },
  { icon: '💾', label: 'Persistent' },
];

export default function Login() {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (name) => {
    const trimmed = name.trim();
    if (!trimmed) return 'Please enter a username';
    if (trimmed.length < 2) return 'Username must be at least 2 characters';
    if (trimmed.length > 30) return 'Username must be 30 characters or less';
    if (!/^[a-zA-Z0-9_\- ]+$/.test(trimmed))
      return 'Username can only contain letters, numbers, spaces, _ and -';
    return null;
  };

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    const validationError = validate(username);
    if (validationError) {
      setError(validationError);
      return;
    }
    setIsSubmitting(true);
    // Small delay for UX feel
    await new Promise((r) => setTimeout(r, 300));
    login(username.trim());
  }, [username, login]);

  const handleChange = (e) => {
    setUsername(e.target.value);
    if (error) setError('');
  };

  return (
    <div style={styles.page}>
      <div style={styles.orbs}>
        <div style={styles.orb1} />
        <div style={styles.orb2} />
      </div>

      <div style={styles.card}>
        <div style={styles.logoWrapper}>
          <div style={styles.logo}>💬</div>
        </div>

        <h1 style={styles.title}>ChatSphere</h1>
        <p style={styles.subtitle}>
          Enter your username to join the real-time global chat room.
          No account needed.
        </p>

        <form style={styles.form} onSubmit={handleSubmit} noValidate>
          <label style={styles.label}>
            Username
            <div style={styles.inputWrapper}>
              <span style={styles.inputIcon}>👤</span>
              <input
                id="username-input"
                type="text"
                value={username}
                onChange={handleChange}
                placeholder="e.g. Alice, Bob_42..."
                autoFocus
                autoComplete="off"
                style={styles.input}
                onFocus={(e) => {
                  e.target.style.borderColor = 'var(--color-accent-1)';
                  e.target.style.boxShadow = '0 0 0 3px rgba(124,58,237,0.15)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'var(--color-border)';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
          </label>

          {error && (
            <div style={styles.error} role="alert">
              ⚠️ {error}
            </div>
          )}

          <button
            id="join-button"
            type="submit"
            style={styles.submitBtn}
            disabled={isSubmitting}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 8px 30px rgba(124,58,237,0.55)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 20px rgba(124,58,237,0.45)';
            }}
          >
            {isSubmitting ? '⏳ Joining...' : '🚀 Join Chat'}
          </button>
        </form>

        <div style={styles.features}>
          {FEATURES.map(({ icon, label }) => (
            <div key={label} style={styles.feature}>
              <span>{icon}</span>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
