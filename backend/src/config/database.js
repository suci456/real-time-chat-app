/**
 * config/database.js — sql.js (pure-JS SQLite) database configuration
 * sql.js requires no native compilation — works on any Node.js version/platform.
 * The DB is loaded into memory and persisted to a file on every write.
 */

const path = require('path');
const fs = require('fs');
const logger = require('../utils/logger');

const DB_PATH = process.env.DB_PATH
  ? path.resolve(process.env.DB_PATH)
  : path.resolve(__dirname, '../../chat.db');

let db = null;
let SQL = null;

/**
 * Initialise sql.js and load (or create) the database.
 * Must be awaited before using getDb().
 */
async function initDatabase() {
  const initSqlJs = require('sql.js');
  SQL = await initSqlJs();

  if (fs.existsSync(DB_PATH)) {
    const fileBuffer = fs.readFileSync(DB_PATH);
    db = new SQL.Database(fileBuffer);
    logger.info(`✅ SQLite database loaded from: ${DB_PATH}`);
  } else {
    db = new SQL.Database();
    logger.info(`✅ New SQLite database created at: ${DB_PATH}`);
  }

  // Create schema
  db.run(`
    CREATE TABLE IF NOT EXISTS messages (
      id        TEXT PRIMARY KEY,
      username  TEXT NOT NULL,
      text      TEXT NOT NULL,
      createdAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS users (
      id        TEXT PRIMARY KEY,
      username  TEXT NOT NULL UNIQUE,
      socketId  TEXT,
      online    INTEGER NOT NULL DEFAULT 0,
      lastSeen  TEXT
    );
  `);

  persistDb(); // Save initial schema to disk
}

/**
 * Write the in-memory DB to disk synchronously.
 * Called after every write operation.
 */
function persistDb() {
  if (!db) return;
  const data = db.export();
  const buffer = Buffer.from(data);
  fs.writeFileSync(DB_PATH, buffer);
}

/**
 * Returns the database instance.
 * @returns {import('sql.js').Database}
 */
function getDb() {
  if (!db) throw new Error('Database not initialized. Call initDatabase() first.');
  return db;
}

module.exports = { getDb, initDatabase, persistDb };
