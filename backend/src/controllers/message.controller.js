/**
 * controllers/message.controller.js — REST API handlers for messages
 */

const MessageService = require('../services/message.service');
const logger = require('../utils/logger');

const MessageController = {
  /**
   * GET /api/messages
   * Returns the last N messages from chat history.
   */
  getHistory(req, res) {
    try {
      const limit = parseInt(req.query.limit) || 100;
      const messages = MessageService.getHistory(limit);
      res.json({ success: true, data: messages, count: messages.length });
    } catch (err) {
      logger.error(`getHistory error: ${err.message}`);
      res.status(500).json({ success: false, error: err.message });
    }
  },

  /**
   * POST /api/messages
   * REST fallback for sending a message (also saved to DB).
   */
  sendMessage(req, res) {
    try {
      const { username, text } = req.body;
      const message = MessageService.createMessage({ username, text });
      res.status(201).json({ success: true, data: message });
    } catch (err) {
      logger.error(`sendMessage error: ${err.message}`);
      const status = err.message.includes('required') ? 400 : 500;
      res.status(status).json({ success: false, error: err.message });
    }
  },
};

module.exports = MessageController;
