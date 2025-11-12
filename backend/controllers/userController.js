const { listOtherUsers } = require('../services/userService');

async function listUsers(req, res) {
  try {
    const users = await listOtherUsers(req.user.id);
    res.json(users);
  } catch (err) {
    console.error('Users retrieval error:', err);
    res.status(500).json({ error: 'Failed to retrieve users' });
  }
}

module.exports = { listUsers };