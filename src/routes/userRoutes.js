const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { allowRoles } = require('../middleware/roleMiddleware');
const {
  listUsers,
  createManagerHandler,
  blockUserHandler,
} = require('../controllers/userController');

router.get('/', protect, allowRoles('ADMIN'), listUsers);
router.post('/manager', protect, allowRoles('ADMIN'), createManagerHandler);
router.patch('/:id/block', protect, allowRoles('ADMIN'), blockUserHandler);

module.exports = router;
