/**
 * services/message.service.js — Message business logic
 * Sits between controllers/socket handlers and the model layer.
 */

const { v4: uuidv4 } = require('uuid');
const MessageModel = require('../models/message.model');

const MessageService = {
  /**
   * Retrieve chat history.
   * @param {number} limit
   * @returns {Array}
   */
  getHistory(limit = 100) {
    return MessageModel.findAll(limit);
  },

  /**
   * Create and persist a new message.
   * @param {{ username: string, text: string }} payload
   * @returns {{ id: string, username: string, text: string, createdAt: string }}
   */
  createMessage({ username, text }) {
    if (!username || typeof username !== 'string' || username.trim() === '') {
      throw new Error('Username is required');
    }
    if (!text || typeof text !== 'string' || text.trim() === '') {
      throw new Error('Message text is required');
    }

    const message = {
      id: uuidv4(),
      username: username.trim(),
      text: text.trim(),
      createdAt: new Date().toISOString(),
    };

    return MessageModel.create(message);
  },
};

module.exports = MessageService;
