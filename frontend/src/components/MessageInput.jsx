/**
 * components/MessageInput.jsx — Message compose bar
 */

import React, { useState, useRef, useCallback } from 'react';

const styles = {
  wrapper: {
    padding: '12px 20px 16px',
    borderTop: '1px solid var(--color-border)',
    background: 'rgba(13,15,26,0.85)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    flexShrink: 0,
  },
  form: {
    display: 'flex',
    gap: '10px',
    alignItems: 'flex-end',
  },
  inputWrapper: {
    flex: 1,
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    background: 'var(--color-bg-elevated)',
    border: '1px solid var(--color-border)',
    borderRadius: '24px',
    transition: 'border-color var(--transition-fast), box-shadow var(--transition-fast)',
    overflow: 'hidden',
  },
  input: {
    flex: 1,
    background: 'transparent',
    border: 'none',
    outline: 'none',
    color: 'var(--color-text-primary)',
    fontSize: 'var(--font-size-sm)',
    fontFamily: 'var(--font-base)',
    padding: '12px 16px',
    resize: 'none',
    lineHeight: 1.5,
    maxHeight: '120px',
    minHeight: '44px',
  },
  charCount: (isNear) => ({
    fontSize: '10px',
    color: isNear ? 'var(--color-warning)' : 'var(--color-text-muted)',
    padding: '0 12px 0 0',
    whiteSpace: 'nowrap',
    flexShrink: 0,
    transition: 'color var(--transition-fast)',
  }),
  sendBtn: (canSend) => ({
    width: '46px',
    height: '46px',
    borderRadius: '50%',
    border: 'none',
    cursor: canSend ? 'pointer' : 'not-allowed',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '18px',
    flexShrink: 0,
    transition: 'all var(--transition-fast)',
    background: canSend
      ? 'var(--gradient-brand)'
      : 'var(--color-bg-elevated)',
    boxShadow: canSend ? '0 4px 15px rgba(124,58,237,0.4)' : 'none',
    transform: canSend ? 'scale(1)' : 'scale(0.95)',
    opacity: canSend ? 1 : 0.5,
  }),
  hint: {
    fontSize: '11px',
    color: 'var(--color-text-muted)',
    marginTop: '6px',
    paddingLeft: '4px',
  },
};

const MAX_CHARS = 1000;

export default function MessageInput({ onSend, onTyping, onStopTyping, disabled }) {
  const [text, setText] = useState('');
  const inputRef = useRef(null);

  const canSend = text.trim().length > 0 && !disabled && text.length <= MAX_CHARS;
  const isNearLimit = text.length > MAX_CHARS * 0.85;

  const handleChange = useCallback((e) => {
    const val = e.target.value;
    setText(val);
    if (val.trim()) {
      onTyping?.();
    } else {
      onStopTyping?.();
    }
    // Auto-resize textarea
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`;
  }, [onTyping, onStopTyping]);

  const handleSubmit = useCallback((e) => {
    e?.preventDefault();
    if (!canSend) return;
    onSend(text);
    setText('');
    onStopTyping?.();
    // Reset textarea height
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
    }
    inputRef.current?.focus();
  }, [canSend, text, onSend, onStopTyping]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  }, [handleSubmit]);

  return (
    <div style={styles.wrapper}>
      <form style={styles.form} onSubmit={handleSubmit}>
        <div
          style={styles.inputWrapper}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = 'var(--color-accent-1)';
            e.currentTarget.style.boxShadow = '0 0 0 3px rgba(124,58,237,0.15)';
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = 'var(--color-border)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          <textarea
            ref={inputRef}
            id="message-input"
            value={text}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder={disabled ? 'Connecting...' : 'Type a message... (Enter to send)'}
            disabled={disabled}
            maxLength={MAX_CHARS + 50}
            rows={1}
            style={styles.input}
            aria-label="Message input"
          />
          {text.length > 0 && (
            <span style={styles.charCount(isNearLimit)}>
              {text.length}/{MAX_CHARS}
            </span>
          )}
        </div>

        <button
          type="submit"
          id="send-button"
          disabled={!canSend}
          style={styles.sendBtn(canSend)}
          aria-label="Send message"
          onMouseEnter={(e) => {
            if (canSend) e.currentTarget.style.transform = 'scale(1.08)';
          }}
          onMouseLeave={(e) => {
            if (canSend) e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          ➤
        </button>
      </form>
      <p style={styles.hint}>Shift+Enter for new line</p>
    </div>
  );
}
