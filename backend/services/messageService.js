const pool = require('./db');

async function createMessage(userId, content) {
  await pool.query('INSERT INTO messages (user_id, content) VALUES (?, ?)', [userId, content]);
}

async function deleteOwnMessage(userId, messageId) {
  const [messages] = await pool.query('SELECT * FROM messages WHERE id = ? AND user_id = ?', [messageId, userId]);
  if (messages.length === 0) return false;
  await pool.query('DELETE FROM messages WHERE id = ?', [messageId]);
  return true;
}

async function getAllMessages() {
  const [rows] = await pool.query(
    'SELECT messages.id, messages.content, messages.created_at, COALESCE(users.username, users.email) as author FROM messages JOIN users ON messages.user_id = users.id ORDER BY messages.created_at DESC'
  );
  return rows;
}

async function getMyMessages(userId) {
  const [rows] = await pool.query(
    'SELECT messages.id, messages.content, messages.created_at FROM messages WHERE user_id = ? ORDER BY created_at DESC',
    [userId]
  );
  return rows;
}

module.exports = {
  createMessage,
  deleteOwnMessage,
  getAllMessages,
  getMyMessages,
};