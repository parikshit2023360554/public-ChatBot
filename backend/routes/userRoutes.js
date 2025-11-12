const express = require('express');
const router = express.Router();
const { listUsers } = require('../controllers/userController');
const { authenticateToken } = require('../middlewares/auth');

router.get('/users', authenticateToken, listUsers);

module.exports = router;