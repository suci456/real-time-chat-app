/**
 * socket/socketHandler.js — All Socket.io real-time event logic
 *
 * Events (Client → Server):
 *   user:join      { username }               — User joins the chat room
 *   message:send   { text }                   — Client sends a message
 *   typing:start   {}                         — User started typing
 *   typing:stop    {}                         — User stopped typing
 *
 * Events (Server → Client):
 *   user:joined    { user, onlineUsers }       — Broadcast new user
 *   user:left      { username, onlineUsers }   — Broadcast user left
 *   online:users   { users }                  — Initial online user list
 *   message:new    { message }                — Broadcast new message
 *   typing:update  { typingUsers }            — Who is currently typing
 *   error          { message }                — Error feedback to sender
 */

const { Server } = require('socket.io');
const { v4: uuidv4 } = require('uuid');
const MessageService = require('../services/message.service');
const UserModel = require('../models/user.model');
const logger = require('../utils/logger');

// In-memory typing state: Map<socketId, username>
const typingUsers = new Map();

/**
 * Broadcasts the current typing users list to all connected sockets.
 * @param {Server} io
 */
function broadcastTyping(io) {
  io.emit('typing:update', { typingUsers: Array.from(typingUsers.values()) });
}

/**
 * Initializes the Socket.io server and registers all event handlers.
 * @param {import('http').Server} httpServer
 */
function initSocket(httpServer) {
  const io = new Server(httpServer, {
    cors: {
      origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
      methods: ['GET', 'POST'],
      credentials: true,
    },
    pingTimeout: 60000,
    pingInterval: 25000,
  });

  io.on('connection', (socket) => {
    logger.info(`🔌 Socket connected: ${socket.id}`);

    // ─── user:join ─────────────────────────────────────────────────────────
    socket.on('user:join', ({ username }) => {
      if (!username || typeof username !== 'string' || username.trim() === '') {
        socket.emit('error', { message: 'Invalid username' });
        return;
      }

      const cleanName = username.trim();
      socket.data.username = cleanName;

      // Upsert user in DB (marks them online)
      UserModel.upsert({ id: uuidv4(), username: cleanName, socketId: socket.id });

      // Send initial online users list to the joining client
      const onlineUsers = UserModel.findAllOnline();
      socket.emit('online:users', { users: onlineUsers });

      // Broadcast to all that this user joined
      io.emit('user:joined', {
        user: { username: cleanName },
        onlineUsers,
      });

      logger.info(`👤 User joined: ${cleanName} (${socket.id})`);
    });

    // ─── message:send ───────────────────────────────────────────────────────
    socket.on('message:send', ({ text }) => {
      const username = socket.data.username;

      if (!username) {
        socket.emit('error', { message: 'You must join before sending messages' });
        return;
      }

      try {
        const message = MessageService.createMessage({ username, text });

        // Clear typing state on message send
        typingUsers.delete(socket.id);
        broadcastTyping(io);

        // Broadcast to all connected clients
        io.emit('message:new', { message });
        logger.info(`💬 Message from ${username}: ${text.substring(0, 50)}`);
      } catch (err) {
        socket.emit('error', { message: err.message });
        logger.error(`message:send error: ${err.message}`);
      }
    });

    // ─── typing:start ───────────────────────────────────────────────────────
    socket.on('typing:start', () => {
      const username = socket.data.username;
      if (!username) return;

      typingUsers.set(socket.id, username);
      broadcastTyping(io);
    });

    // ─── typing:stop ────────────────────────────────────────────────────────
    socket.on('typing:stop', () => {
      typingUsers.delete(socket.id);
      broadcastTyping(io);
    });

    // ─── disconnect ─────────────────────────────────────────────────────────
    socket.on('disconnect', (reason) => {
      const username = socket.data.username;

      // Clean up typing state
      typingUsers.delete(socket.id);
      broadcastTyping(io);

      if (username) {
        UserModel.setOffline(socket.id);
        const onlineUsers = UserModel.findAllOnline();
        io.emit('user:left', { username, onlineUsers });
        logger.info(`👋 User left: ${username} (${socket.id}) — Reason: ${reason}`);
      } else {
        logger.info(`🔌 Socket disconnected (no user): ${socket.id}`);
      }
    });

    // ─── error ──────────────────────────────────────────────────────────────
    socket.on('error', (err) => {
      logger.error(`Socket error on ${socket.id}: ${err.message}`);
    });
  });

  logger.info('✅ Socket.io initialized');
  return io;
}

module.exports = { initSocket };
