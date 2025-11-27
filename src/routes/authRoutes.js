const express = require('express');
const router = express.Router();
const { login, logout, getProfile } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/login', login);
router.post('/logout', protect, logout);
router.get('/me', protect, getProfile);

module.exports = router;
