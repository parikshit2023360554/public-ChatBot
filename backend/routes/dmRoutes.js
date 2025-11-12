const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middlewares/auth');
const { sendDirectMessage, getDMConversation, markConversationRead, unreadCounts } = require('../controllers/dmController');

router.post('/dm', authenticateToken, sendDirectMessage);
router.get('/dm/:userId', authenticateToken, getDMConversation);
router.post('/dm/read/:userId', authenticateToken, markConversationRead);
router.get('/dm/unread-counts', authenticateToken, unreadCounts);

module.exports = router;