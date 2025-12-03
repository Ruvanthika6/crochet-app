const express = require('express');
const router = express.Router();
const OrderController = require('../controllers/orderController');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

// Protected routes (authenticated users)
router.get('/my-orders', authenticateToken, OrderController.getUserOrders);
router.post('/', authenticateToken, OrderController.createOrder);
router.get('/:id', authenticateToken, OrderController.getOrderById);
router.patch('/:id/cancel', authenticateToken, OrderController.cancelOrder);

// Admin only routes
router.get('/', authenticateToken, requireAdmin, OrderController.getAllOrders);
router.patch('/:id/status', authenticateToken, requireAdmin, OrderController.updateOrderStatus);
router.patch('/:id/payment-status', authenticateToken, requireAdmin, OrderController.updatePaymentStatus);
router.get('/admin/stats', authenticateToken, requireAdmin, OrderController.getOrderStats);

module.exports = router;