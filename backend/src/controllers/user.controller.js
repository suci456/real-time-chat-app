/**
 * controllers/user.controller.js — REST API handlers for users
 */

const UserModel = require('../models/user.model');
const logger = require('../utils/logger');

const UserController = {
  /**
   * GET /api/users/online
   * Returns a list of currently online users.
   */
  getOnlineUsers(_req, res) {
    try {
      const users = UserModel.findAllOnline();
      res.json({ success: true, data: users, count: users.length });
    } catch (err) {
      logger.error(`getOnlineUsers error: ${err.message}`);
      res.status(500).json({ success: false, error: err.message });
    }
  },
};

module.exports = UserController;
