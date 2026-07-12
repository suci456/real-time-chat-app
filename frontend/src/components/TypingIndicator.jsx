/**
 * components/TypingIndicator.jsx — Animated typing dots
 */

import React from 'react';

const styles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '4px 0',
    animation: 'fadeIn 200ms ease both',
    minHeight: '32px',
  },
  bubble: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    padding: '8px 14px',
    background: 'var(--color-bg-elevated)',
    border: '1px solid var(--color-border)',
    borderRadius: '18px 18px 18px 4px',
    boxShadow: 'var(--shadow-sm)',
  },
  dot: (delay) => ({
    width: '7px',
    height: '7px',
    borderRadius: '50%',
    background: 'var(--color-text-muted)',
    animation: `bounce 1.2s ease-in-out ${delay}ms infinite`,
    display: 'inline-block',
  }),
  label: {
    fontSize: 'var(--font-size-xs)',
    color: 'var(--color-text-muted)',
    marginLeft: '6px',
    fontStyle: 'italic',
  },
};

export default function TypingIndicator({ typingUsers = [] }) {
  if (typingUsers.length === 0) return null;

  const label =
    typingUsers.length === 1
      ? `${typingUsers[0]} is typing`
      : typingUsers.length === 2
      ? `${typingUsers[0]} and ${typingUsers[1]} are typing`
      : `${typingUsers.length} people are typing`;

  return (
    <div style={styles.container}>
      <div style={styles.bubble}>
        <span style={styles.dot(0)} />
        <span style={styles.dot(160)} />
        <span style={styles.dot(320)} />
      </div>
      <span style={styles.label}>{label}...</span>
    </div>
  );
}
