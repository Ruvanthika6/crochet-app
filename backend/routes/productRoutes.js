const express = require('express');
const router = express.Router();
const ProductController = require('../controllers/productController');
const { authenticateToken, requireAdmin, optionalAuth } = require('../middleware/auth');

// Public routes
router.get('/', ProductController.getAllProducts);
router.get('/:id', ProductController.getProductById);
router.get('/category/:categoryId', ProductController.getProductsByCategory);

// Protected routes (admin only)
router.post('/', authenticateToken, requireAdmin, ProductController.createProduct);
router.put('/:id', authenticateToken, requireAdmin, ProductController.updateProduct);
router.delete('/:id', authenticateToken, requireAdmin, ProductController.deleteProduct);
router.patch('/:id/stock', authenticateToken, requireAdmin, ProductController.updateStock);

module.exports = router;