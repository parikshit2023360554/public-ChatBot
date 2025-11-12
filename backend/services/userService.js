const pool = require('./db');
const bcrypt = require('bcryptjs');

async function findUserByEmail(email) {
  const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
  return rows[0];
}

async function findUserByUsername(username) {
  const [rows] = await pool.query('SELECT id FROM users WHERE username = ?', [username]);
  return rows[0];
}

async function createUser(email, username, password) {
  const password_hash = await bcrypt.hash(password, 10);
  await pool.query('INSERT INTO users (email, username, password_hash) VALUES (?, ?, ?)', [email, username, password_hash]);
}

async function listOtherUsers(currentUserId) {
  const [rows] = await pool.query('SELECT id, username FROM users WHERE id <> ?', [currentUserId]);
  return rows;
}

module.exports = {
  findUserByEmail,
  findUserByUsername,
  createUser,
  listOtherUsers,
};