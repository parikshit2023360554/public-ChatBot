const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middlewares/auth');
const { postMessage, deleteMessage, listMessages, listMyMessages } = require('../controllers/messageController');

router.post('/messages', authenticateToken, postMessage);
router.delete('/messages/:id', authenticateToken, deleteMessage);
router.get('/messages', listMessages);
router.get('/my-messages', authenticateToken, listMyMessages);

module.exports = router;