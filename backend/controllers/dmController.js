const { resolveRecipient, sendDM, getConversation, markRead, getUnreadCounts } = require('../services/dmService');

async function sendDirectMessage(req, res) {
  const { toEmail, toId, content } = req.body;
  if (!content || content.length === 0) {
    return res.status(400).json({ error: 'Message content is required' });
  }
  if (content.length > 500) {
    return res.status(400).json({ error: 'Message cannot exceed 500 characters' });
  }
  try {
    let recipientId = toId;
    if (!recipientId) {
      if (!toEmail) {
        return res.status(400).json({ error: 'Recipient is required' });
      }
      recipientId = await resolveRecipient(toEmail);
      if (!recipientId) {
        return res.status(404).json({ error: 'Recipient not found' });
      }
    }
    if (recipientId === req.user.id) {
      return res.status(400).json({ error: 'Cannot message yourself' });
    }
    await sendDM(req.user.id, recipientId, content);
    res.json({ message: 'Direct message sent' });
  } catch (err) {
    console.error('DM send error:', err);
    res.status(500).json({ error: 'Failed to send direct message' });
  }
}

async function getDMConversation(req, res) {
  const otherUserId = parseInt(req.params.userId, 10);
  if (!otherUserId) {
    return res.status(400).json({ error: 'Invalid user id' });
  }
  try {
    const messages = await getConversation(req.user.id, otherUserId);
    res.json(messages);
  } catch (err) {
    console.error('Conversation retrieval error:', err);
    res.status(500).json({ error: 'Failed to retrieve conversation' });
  }
}

async function markConversationRead(req, res) {
  const otherUserId = parseInt(req.params.userId, 10);
  if (!otherUserId) {
    return res.status(400).json({ error: 'Invalid user id' });
  }
  try {
    await markRead(req.user.id, otherUserId);
    res.json({ message: 'Conversation marked as read' });
  } catch (err) {
    console.error('Mark read error:', err);
    res.status(500).json({ error: 'Failed to mark conversation as read' });
  }
}

async function unreadCounts(req, res) {
  try {
    const rows = await getUnreadCounts(req.user.id);
    res.json(rows);
  } catch (err) {
    console.error('Unread counts error:', err);
    res.status(500).json({ error: 'Failed to retrieve unread counts' });
  }
}

module.exports = { sendDirectMessage, getDMConversation, markConversationRead, unreadCounts };