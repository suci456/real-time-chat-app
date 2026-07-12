/**
 * pages/Chat.jsx — Main chat room page
 */

import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useMessages } from '../hooks/useMessages';
import Header from '../components/Header';
import MessageList from '../components/MessageList';
import MessageInput from '../components/MessageInput';
import UserList from '../components/UserList';

const styles = {
  page: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  body: {
    flex: 1,
    display: 'flex',
    overflow: 'hidden',
    minHeight: 0,
  },
  chatArea: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    minWidth: 0,
  },
  connectionBanner: (show) => ({
    display: show ? 'flex' : 'none',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    padding: '8px 16px',
    background: 'rgba(245,158,11,0.12)',
    borderBottom: '1px solid rgba(245,158,11,0.2)',
    color: 'var(--color-warning)',
    fontSize: 'var(--font-size-sm)',
    flexShrink: 0,
  }),
};

export default function Chat() {
  const { username } = useAuth();

  const {
    messages,
    typingUsers,
    onlineUsers,
    sendMessage,
    handleTyping,
    stopTyping,
    isLoadingHistory,
    historyError,
    isConnected,
  } = useMessages();

  // Filter out current user from typing list
  const othersTyping = typingUsers.filter((u) => u !== username);

  return (
    <div style={styles.page}>
      <Header />

      {/* Reconnecting banner */}
      <div style={styles.connectionBanner(!isConnected)}>
        <span style={{ animation: 'pulse 1.5s ease infinite' }}>⚡</span>
        Reconnecting to server...
      </div>

      <div style={styles.body}>
        {/* Main chat column */}
        <div style={styles.chatArea}>
          <MessageList
            messages={messages}
            typingUsers={othersTyping}
            currentUsername={username}
            isLoadingHistory={isLoadingHistory}
            historyError={historyError}
          />
          <MessageInput
            onSend={sendMessage}
            onTyping={handleTyping}
            onStopTyping={stopTyping}
            disabled={!isConnected}
          />
        </div>

        {/* Online users sidebar */}
        <UserList users={onlineUsers} currentUsername={username} />
      </div>
    </div>
  );
}
