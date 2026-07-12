/**
 * components/UserList.jsx — Online users sidebar
 */

import React from 'react';
import { getInitials, getUserColor } from '../utils/timeFormat';

const styles = {
  sidebar: {
    width: '220px',
    flexShrink: 0,
    display: 'flex',
    flexDirection: 'column',
    borderLeft: '1px solid var(--color-border)',
    background: 'rgba(13,15,26,0.5)',
    overflow: 'hidden',
  },
  header: {
    padding: '16px 16px 12px',
    borderBottom: '1px solid var(--color-border)',
  },
  title: {
    fontSize: 'var(--font-size-xs)',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    color: 'var(--color-text-muted)',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  count: {
    background: 'var(--gradient-brand)',
    color: '#fff',
    fontSize: '10px',
    fontWeight: 700,
    padding: '1px 6px',
    borderRadius: 'var(--radius-full)',
  },
  list: {
    flex: 1,
    overflowY: 'auto',
    padding: '8px',
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  userItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '8px 10px',
    borderRadius: 'var(--radius-md)',
    transition: 'background var(--transition-fast)',
    cursor: 'default',
  },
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
    boxShadow: `0 2px 8px ${color}40`,
  }),
  userInfo: {
    flex: 1,
    minWidth: 0,
  },
  userName: {
    fontSize: 'var(--font-size-sm)',
    fontWeight: 500,
    color: 'var(--color-text-primary)',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  onlineBadge: {
    fontSize: '10px',
    color: 'var(--color-online)',
    display: 'flex',
    alignItems: 'center',
    gap: '3px',
  },
  emptyState: {
    padding: '20px 16px',
    textAlign: 'center',
    color: 'var(--color-text-muted)',
    fontSize: 'var(--font-size-sm)',
  },
};

export default function UserList({ users = [], currentUsername }) {
  return (
    <aside style={styles.sidebar}>
      <div style={styles.header}>
        <div style={styles.title}>
          <span>Online</span>
          {users.length > 0 && <span style={styles.count}>{users.length}</span>}
        </div>
      </div>

      <div style={styles.list}>
        {users.length === 0 ? (
          <div style={styles.emptyState}>No users online</div>
        ) : (
          users.map((user) => {
            const color = getUserColor(user.username);
            const isCurrentUser = user.username === currentUsername;
            return (
              <div
                key={user.id || user.username}
                style={styles.userItem}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--color-bg-glass)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                <div style={styles.avatar(color)}>
                  {getInitials(user.username)}
                </div>
                <div style={styles.userInfo}>
                  <div style={styles.userName}>
                    {user.username}{isCurrentUser ? ' (you)' : ''}
                  </div>
                  <div style={styles.onlineBadge}>
                    <span style={{
                      width: '6px', height: '6px', borderRadius: '50%',
                      background: 'var(--color-online)', display: 'inline-block'
                    }} />
                    Online
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
}
