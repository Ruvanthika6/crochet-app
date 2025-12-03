const express = require('express');
const router = express.Router();
const UserController = require('../controllers/userController');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

// Public routes
router.post('/register', UserController.register);
router.post('/login', UserController.login);

// Protected routes
router.get('/profile', authenticateToken, UserController.getProfile);
router.put('/profile', authenticateToken, UserController.updateProfile);
router.post('/change-password', authenticateToken, UserController.changePassword);

// Admin only routes
router.get('/', authenticateToken, requireAdmin, UserController.getAllUsers);
router.get('/:id', authenticateToken, requireAdmin, UserController.getUserById);
router.put('/:id', authenticateToken, requireAdmin, UserController.updateUser);
router.delete('/:id', authenticateToken, requireAdmin, UserController.deleteUser);

module.exports = router;