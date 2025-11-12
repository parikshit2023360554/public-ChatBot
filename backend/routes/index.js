const express = require('express');
const router = express.Router();
const { health, root } = require('../controllers/healthController');

router.get('/api/health', health);
router.get('/', root);

router.use('/api', require('./authRoutes'));
router.use('/api', require('./userRoutes'));
router.use('/api', require('./dmRoutes'));
router.use('/api', require('./messageRoutes'));

module.exports = router;