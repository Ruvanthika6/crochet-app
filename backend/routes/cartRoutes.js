const express = require('express');
const router = express.Router();
const CartController = require('../controllers/cartController');
const { authenticateToken } = require('../middleware/auth');

// All cart routes require authentication
router.get('/', authenticateToken, CartController.getCart);
router.post('/add', authenticateToken, CartController.addToCart);
router.put('/:product_id', authenticateToken, CartController.updateCartItem);
router.delete('/:product_id', authenticateToken, CartController.removeFromCart);
router.delete('/', authenticateToken, CartController.clearCart);
router.get('/summary', authenticateToken, CartController.getCartSummary);

module.exports = router;