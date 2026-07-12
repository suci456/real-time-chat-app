/**
 * components/MessageList.jsx — Scrollable message feed with history
 */

import React, { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';

const styles = {
  container: {
    flex: 1,
    overflowY: 'auto',
    padding: '16px 20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  loadingState: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    gap: '12px',
    color: 'var(--color-text-muted)',
  },
  spinner: {
    width: '32px',
    height: '32px',
    border: '3px solid var(--color-border)',
    borderTop: '3px solid var(--color-accent-1)',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  },
  errorState: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px 16px',
    background: 'rgba(239,68,68,0.08)',
    border: '1px solid rgba(239,68,68,0.2)',
    borderRadius: 'var(--radius-md)',
    color: '#ef4444',
    fontSize: 'var(--font-size-sm)',
    margin: '8px 0',
  },
  emptyState: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    gap: '12px',
    color: 'var(--color-text-muted)',
    textAlign: 'center',
    padding: '40px',
  },
  emptyIcon: {
    fontSize: '48px',
    opacity: 0.5,
  },
  emptyText: {
    fontSize: 'var(--font-size-md)',
    fontWeight: 500,
  },
  emptySubtext: {
    fontSize: 'var(--font-size-sm)',
    color: 'var(--color-text-muted)',
  },
  dateDivider: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    margin: '8px 0',
  },
  dividerLine: {
    flex: 1,
    height: '1px',
    background: 'var(--color-border)',
  },
  dividerLabel: {
    fontSize: '11px',
    color: 'var(--color-text-muted)',
    fontWeight: 500,
    whiteSpace: 'nowrap',
  },
  bottomAnchor: {
    height: '1px',
    flexShrink: 0,
  },
};

// Insert CSS for spinner
const spinnerStyle = document.createElement('style');
spinnerStyle.textContent = `@keyframes spin { to { transform: rotate(360deg); } }`;
document.head.appendChild(spinnerStyle);

/**
 * Groups messages by date for divider rendering.
 */
function groupMessagesByDate(messages) {
  const groups = [];
  let currentDate = null;

  messages.forEach((msg) => {
    const date = new Date(msg.createdAt).toLocaleDateString('en-US', {
      weekday: 'long', month: 'long', day: 'numeric',
    });
    if (date !== currentDate) {
      groups.push({ type: 'date', label: date });
      currentDate = date;
    }
    groups.push({ type: 'message', data: msg });
  });

  return groups;
}

export default function MessageList({
  messages = [],
  typingUsers = [],
  currentUsername,
  isLoadingHistory,
  historyError,
}) {
  const bottomRef = useRef(null);
  const containerRef = useRef(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typingUsers]);

  if (isLoadingHistory) {
    return (
      <div style={{ ...styles.container, ...styles.loadingState }}>
        <div style={styles.spinner} />
        <span>Loading chat history...</span>
      </div>
    );
  }

  const items = groupMessagesByDate(messages);

  return (
    <div style={styles.container} ref={containerRef}>
      {historyError && (
        <div style={styles.errorState}>
          ⚠️ Could not load history: {historyError}
        </div>
      )}

      {messages.length === 0 && !historyError ? (
        <div style={styles.emptyState}>
          <span style={styles.emptyIcon}>💬</span>
          <span style={styles.emptyText}>No messages yet</span>
          <span style={styles.emptySubtext}>
            Be the first to say something!
          </span>
        </div>
      ) : (
        items.map((item, idx) =>
          item.type === 'date' ? (
            <div key={`date-${idx}`} style={styles.dateDivider}>
              <div style={styles.dividerLine} />
              <span style={styles.dividerLabel}>{item.label}</span>
              <div style={styles.dividerLine} />
            </div>
          ) : (
            <MessageBubble
              key={item.data.id}
              message={item.data}
              isMine={item.data.username === currentUsername}
            />
          )
        )
      )}

      {typingUsers.length > 0 && (
        <TypingIndicator typingUsers={typingUsers} />
      )}

      <div ref={bottomRef} style={styles.bottomAnchor} />
    </div>
  );
}
