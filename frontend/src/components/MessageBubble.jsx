/**
 * components/MessageBubble.jsx — Individual message display
 */

import React from 'react';
import { formatMessageTime, getInitials, getUserColor } from '../utils/timeFormat';

const styles = {
  wrapper: (isMine) => ({
    display: 'flex',
    flexDirection: isMine ? 'row-reverse' : 'row',
    alignItems: 'flex-end',
    gap: '8px',
    animation: 'fadeIn 200ms ease both',
    padding: '2px 0',
  }),
  avatar: (color) => ({
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    background: color,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px',
    fontWeight: 700,
    color: '#fff',
    flexShrink: 0,
    boxShadow: `0 2px 8px ${color}50`,
    marginBottom: '2px',
  }),
  content: (isMine) => ({
    display: 'flex',
    flexDirection: 'column',
    alignItems: isMine ? 'flex-end' : 'flex-start',
    maxWidth: '70%',
    minWidth: 0,
  }),
  username: {
    fontSize: 'var(--font-size-xs)',
    fontWeight: 600,
    color: 'var(--color-text-secondary)',
    marginBottom: '4px',
    paddingLeft: '4px',
    paddingRight: '4px',
  },
  bubble: (isMine) => ({
    padding: '10px 14px',
    borderRadius: isMine ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
    background: isMine
      ? 'var(--gradient-brand)'
      : 'var(--color-bg-elevated)',
    border: isMine ? 'none' : '1px solid var(--color-border)',
    color: 'var(--color-text-primary)',
    fontSize: 'var(--font-size-sm)',
    lineHeight: 1.55,
    wordBreak: 'break-word',
    boxShadow: isMine
      ? '0 4px 15px rgba(124,58,237,0.35)'
      : 'var(--shadow-sm)',
    position: 'relative',
  }),
  timestamp: {
    fontSize: '10px',
    color: 'var(--color-text-muted)',
    marginTop: '4px',
    paddingLeft: '4px',
    paddingRight: '4px',
  },
};

export default function MessageBubble({ message, isMine }) {
  const avatarColor = getUserColor(message.username);

  return (
    <div style={styles.wrapper(isMine)}>
      {!isMine && (
        <div style={styles.avatar(avatarColor)}>
          {getInitials(message.username)}
        </div>
      )}

      <div style={styles.content(isMine)}>
        {!isMine && (
          <span style={styles.username}>{message.username}</span>
        )}
        <div style={styles.bubble(isMine)}>
          {message.text}
        </div>
        <span style={styles.timestamp}>
          {formatMessageTime(message.createdAt)}
        </span>
      </div>

      {isMine && (
        <div style={{ ...styles.avatar(avatarColor), background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', boxShadow: 'none' }}>
          {getInitials(message.username)}
        </div>
      )}
    </div>
  );
}
