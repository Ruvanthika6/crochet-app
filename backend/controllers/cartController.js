const Cart = require('../models/Cart');

class CartController {
  // Get user's cart
  static async getCart(req, res) {
    try {
      const userId = req.user.id;
      const cartItems = await Cart.getByUserId(userId);
      const summary = await Cart.getSummary(userId);
      
      res.json({
        success: true,
        data: {
          items: cartItems,
          summary: summary
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Add item to cart
  static async addToCart(req, res) {
    try {
      const { product_id, quantity = 1 } = req.body;
      const userId = req.user.id;
      
      if (!product_id) {
        return res.status(400).json({
          success: false,
          message: 'Product ID is required'
        });
      }

      if (quantity <= 0) {
        return res.status(400).json({
          success: false,
          message: 'Quantity must be greater than 0'
        });
      }

      const cartItems = await Cart.addItem(userId, product_id, quantity);
      const summary = await Cart.getSummary(userId);
      
      res.json({
        success: true,
        data: {
          items: cartItems,
          summary: summary
        },
        message: 'Item added to cart successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  // Update cart item quantity
  static async updateCartItem(req, res) {
    try {
      const { product_id } = req.params;
      const { quantity } = req.body;
      const userId = req.user.id;
      
      if (quantity < 0) {
        return res.status(400).json({
          success: false,
          message: 'Quantity cannot be negative'
        });
      }

      const cartItems = await Cart.updateQuantity(userId, product_id, quantity);
      const summary = await Cart.getSummary(userId);
      
      res.json({
        success: true,
        data: {
          items: cartItems,
          summary: summary
        },
        message: 'Cart item updated successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  // Remove item from cart
  static async removeFromCart(req, res) {
    try {
      const { product_id } = req.params;
      const userId = req.user.id;
      
      const cartItems = await Cart.removeItem(userId, product_id);
      const summary = await Cart.getSummary(userId);
      
      res.json({
        success: true,
        data: {
          items: cartItems,
          summary: summary
        },
        message: 'Item removed from cart successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Clear entire cart
  static async clearCart(req, res) {
    try {
      const userId = req.user.id;
      const result = await Cart.clear(userId);
      
      res.json({
        success: true,
        data: {
          items: [],
          summary: {
            total_items: 0,
            total_quantity: 0,
            total_amount: 0
          }
        },
        message: result.message
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Get cart summary only
  static async getCartSummary(req, res) {
    try {
      const userId = req.user.id;
      const summary = await Cart.getSummary(userId);
      
      res.json({
        success: true,
        data: summary
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = CartController;