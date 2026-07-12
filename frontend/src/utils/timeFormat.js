/**
 * utils/timeFormat.js — Timestamp formatting helpers
 */

/**
 * Formats an ISO timestamp to a readable time string.
 * Today's messages show "HH:MM AM/PM", older show "MMM DD, HH:MM AM/PM"
 * @param {string} isoString
 * @returns {string}
 */
export function formatMessageTime(isoString) {
  const date = new Date(isoString);
  const now = new Date();
  const isToday =
    date.getDate() === now.getDate() &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear();

  const timeOpts = { hour: '2-digit', minute: '2-digit', hour12: true };
  const timeStr = date.toLocaleTimeString('en-US', timeOpts);

  if (isToday) return timeStr;

  const dateOpts = { month: 'short', day: 'numeric' };
  const dateStr = date.toLocaleDateString('en-US', dateOpts);
  return `${dateStr}, ${timeStr}`;
}

/**
 * Returns a relative time string like "2 minutes ago".
 * Falls back to formatMessageTime for older messages.
 * @param {string} isoString
 * @returns {string}
 */
export function formatRelativeTime(isoString) {
  const date = new Date(isoString);
  const diffMs = Date.now() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);

  if (diffSec < 10)  return 'just now';
  if (diffSec < 60)  return `${diffSec}s ago`;
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  return formatMessageTime(isoString);
}

/**
 * Returns initials from a username (up to 2 characters).
 * @param {string} username
 * @returns {string}
 */
export function getInitials(username) {
  if (!username) return '?';
  const parts = username.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/**
 * Returns a deterministic HSL avatar color from a username string.
 * @param {string} username
 * @returns {string} CSS color string
 */
export function getUserColor(username) {
  let hash = 0;
  for (let i = 0; i < username.length; i++) {
    hash = username.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = Math.abs(hash) % 360;
  return `hsl(${hue}, 65%, 55%)`;
}
