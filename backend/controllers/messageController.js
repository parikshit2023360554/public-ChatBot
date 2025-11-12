const { createMessage, deleteOwnMessage, getAllMessages, getMyMessages } = require('../services/messageService');

async function postMessage(req, res) {
  const { content } = req.body;
  if (!content || content.length === 0) {
    return res.status(400).json({ error: 'Message content is required' });
  }
  if (content.length > 250) {
    return res.status(400).json({ error: 'Message cannot exceed 250 characters' });
  }
  try {
    await createMessage(req.user.id, content);
    res.json({ message: 'Message submitted' });
  } catch (err) {
    console.error('Message posting error:', err);
    res.status(500).json({ error: 'Failed to submit message' });
  }
}

async function deleteMessage(req, res) {
  const messageId = req.params.id;
  try {
    const ok = await deleteOwnMessage(req.user.id, messageId);
    if (!ok) return res.status(404).json({ error: 'Message not found or not authorized' });
    res.json({ message: 'Message deleted successfully' });
  } catch (err) {
    console.error('Delete message error:', err);
    res.status(500).json({ error: 'Failed to delete message' });
  }
}

async function listMessages(req, res) {
  try {
    const messages = await getAllMessages();
    res.json(messages);
  } catch (err) {
    console.error('Message retrieval error:', err);
    res.status(500).json({ error: 'Failed to retrieve messages' });
  }
}

async function listMyMessages(req, res) {
  try {
    const messages = await getMyMessages(req.user.id);
    res.json(messages);
  } catch (err) {
    console.error('My messages retrieval error:', err);
    res.status(500).json({ error: 'Failed to retrieve my messages' });
  }
}

module.exports = { postMessage, deleteMessage, listMessages, listMyMessages };