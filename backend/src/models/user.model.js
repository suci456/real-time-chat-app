/**
 * models/user.model.js — User database operations (sql.js)
 * Manages online/offline user state in SQLite.
 */

const { getDb, persistDb } = require('../config/database');

/**
 * Helper: run a SELECT and return all matching rows as objects.
 */
function queryAll(db, sql, params = []) {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const rows = [];
  while (stmt.step()) {
    rows.push(stmt.getAsObject());
  }
  stmt.free();
  return rows;
}

/**
 * Helper: run a SELECT and return first matching row as object (or undefined).
 */
function queryOne(db, sql, params = []) {
  const rows = queryAll(db, sql, params);
  return rows[0];
}

const UserModel = {
  /**
   * Upsert a user record; marks them as online.
   */
  upsert({ id, username, socketId }) {
    const db = getDb();
    const now = new Date().toISOString();

    // Check if username exists
    const existing = queryOne(db, `SELECT id FROM users WHERE username = ?`, [username]);

    if (existing) {
      db.run(
        `UPDATE users SET socketId = ?, online = 1, lastSeen = ? WHERE username = ?`,
        [socketId, now, username]
      );
    } else {
      db.run(
        `INSERT INTO users (id, username, socketId, online, lastSeen) VALUES (?, ?, ?, 1, ?)`,
        [id, username, socketId, now]
      );
    }
    persistDb();
  },

  /**
   * Mark a user as offline by their socketId.
   */
  setOffline(socketId) {
    const db = getDb();
    db.run(
      `UPDATE users SET online = 0, lastSeen = ? WHERE socketId = ?`,
      [new Date().toISOString(), socketId]
    );
    persistDb();
  },

  /**
   * Find a user by socketId.
   */
  findBySocketId(socketId) {
    return queryOne(getDb(), `SELECT * FROM users WHERE socketId = ?`, [socketId]);
  },

  /**
   * Get all currently online users.
   */
  findAllOnline() {
    return queryAll(
      getDb(),
      `SELECT id, username, lastSeen FROM users WHERE online = 1`
    );
  },
};

module.exports = UserModel;
