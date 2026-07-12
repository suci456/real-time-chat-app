/**
 * routes/message.routes.js — Express routes for messages
 */

const express = require('express');
const MessageController = require('../controllers/message.controller');

const router = express.Router();

// GET /api/messages?limit=100
router.get('/', MessageController.getHistory);

// POST /api/messages
router.post('/', MessageController.sendMessage);

module.exports = router;
