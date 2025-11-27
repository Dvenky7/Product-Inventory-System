const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { upload } = require('../middleware/uploadMiddleware');

const {
  listProducts,
  createProductHandler,
  updateProductHandler,
  deleteProductsHandler,
  incrementStock,
  decrementStock,
  getDashboardStats,
} = require('../controllers/productController');

router.get('/', protect, listProducts);
router.post('/', protect, upload.single('image'), createProductHandler);
router.put('/:id', protect, upload.single('image'), updateProductHandler);
router.post('/bulk-delete', protect, deleteProductsHandler);
router.post('/:productId/increment', protect, incrementStock);
router.post('/:productId/decrement', protect, decrementStock);
router.get('/stats/dashboard', protect, getDashboardStats);

module.exports = router;
