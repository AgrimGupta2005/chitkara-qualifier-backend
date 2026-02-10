const express = require('express');
const router = express.Router();
const bfhlController = require('../controllers/bfhlController');

// GET /health
router.get('/health', bfhlController.handleHealthGet);

// POST /bfhl
router.post('/bfhl', bfhlController.handleBfhlPost);

module.exports = router;
