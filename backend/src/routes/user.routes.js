/**
 * routes/user.routes.js — Express routes for users
 */

const express = require('express');
const UserController = require('../controllers/user.controller');

const router = express.Router();

// GET /api/users/online
router.get('/online', UserController.getOnlineUsers);

module.exports = router;
