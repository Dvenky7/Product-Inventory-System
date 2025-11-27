const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { allowRoles } = require('../middleware/roleMiddleware');
const {
  listCategories,
  createCategoryHandler,
  updateCategoryHandler,
  deleteCategoryHandler,
} = require('../controllers/categoryController');

router.get('/', protect, listCategories);
router.post('/', protect, allowRoles('ADMIN'), createCategoryHandler);
router.put('/:id', protect, allowRoles('ADMIN'), updateCategoryHandler);
router.delete('/:id', protect, allowRoles('ADMIN'), deleteCategoryHandler);

module.exports = router;
