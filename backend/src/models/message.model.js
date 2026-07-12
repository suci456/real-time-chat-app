/**
 * models/message.model.js — Message database operations (sql.js)
 */

const { getDb, persistDb } = require('../config/database');

const MessageModel = {
  /**
   * Fetch the most recent N messages ordered ascending (oldest first).
   * @param {number} limit
   * @returns {Array}
   */
  findAll(limit = 100) {
    const db = getDb();
    const stmt = db.prepare(
      `SELECT id, username, text, createdAt FROM messages ORDER BY createdAt DESC LIMIT :limit`
    );
    stmt.bind({ ':limit': limit });

    const rows = [];
    while (stmt.step()) {
      rows.push(stmt.getAsObject());
    }
    stmt.free();

    return rows.reverse(); // oldest → newest for display
  },

  /**
   * Persist a new message.
   * @param {{ id: string, username: string, text: string, createdAt: string }} message
   * @returns {{ id: string, username: string, text: string, createdAt: string }}
   */
  create({ id, username, text, createdAt }) {
    const db = getDb();
    db.run(
      `INSERT INTO messages (id, username, text, createdAt) VALUES (?, ?, ?, ?)`,
      [id, username, text, createdAt]
    );
    persistDb();
    return { id, username, text, createdAt };
  },
};

module.exports = MessageModel;
