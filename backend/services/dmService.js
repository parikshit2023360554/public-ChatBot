const pool = require('./db');

async function resolveRecipient(toEmailOrUsername) {
  const [recipients] = await pool.query('SELECT id FROM users WHERE email = ? OR username = ?', [toEmailOrUsername, toEmailOrUsername]);
  return recipients[0]?.id;
}

async function sendDM(senderId, recipientId, content) {
  await pool.query('INSERT INTO private_messages (sender_id, recipient_id, content) VALUES (?, ?, ?)', [senderId, recipientId, content]);
}

async function getConversation(aId, bId) {
  const [rows] = await pool.query(
    `SELECT id, sender_id, recipient_id, content, created_at
     FROM private_messages
     WHERE (sender_id = ? AND recipient_id = ?) OR (sender_id = ? AND recipient_id = ?)
     ORDER BY created_at ASC`,
    [aId, bId, bId, aId]
  );
  return rows;
}

async function markRead(userId, otherUserId) {
  await pool.query(
    `INSERT INTO dm_read_state (user_id, other_user_id, last_read_at)
     VALUES (?, ?, NOW())
     ON DUPLICATE KEY UPDATE last_read_at = NOW()`,
    [userId, otherUserId]
  );
}

async function getUnreadCounts(userId) {
  const [rows] = await pool.query(
    `SELECT u.id AS other_user_id, u.username,
            COALESCE(COUNT(pm.id), 0) AS unread_count
     FROM users u
     LEFT JOIN dm_read_state r
       ON r.user_id = ? AND r.other_user_id = u.id
     LEFT JOIN private_messages pm
       ON pm.recipient_id = ? AND pm.sender_id = u.id
      AND (r.last_read_at IS NULL OR pm.created_at > r.last_read_at)
     WHERE u.id <> ?
     GROUP BY u.id, u.username
     ORDER BY u.username ASC`,
    [userId, userId, userId]
  );
  return rows;
}

module.exports = {
  resolveRecipient,
  sendDM,
  getConversation,
  markRead,
  getUnreadCounts,
};