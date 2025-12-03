const Order = require('../models/Order');

class OrderController {
  // Get all orders (admin only)
  static async getAllOrders(req, res) {
    try {
      const orders = await Order.getAll();
      res.json({
        success: true,
        data: orders,
        count: orders.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Get order by ID
  static async getOrderById(req, res) {
    try {
      const { id } = req.params;
      const order = await Order.getById(id);
      
      if (!order) {
        return res.status(404).json({
          success: false,
          message: 'Order not found'
        });
      }

      // Check if user can access this order
      if (req.user.role !== 'admin' && order.user_id !== req.user.id) {
        return res.status(403).json({
          success: false,
          message: 'Access denied'
        });
      }

      res.json({
        success: true,
        data: order
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Get user's orders
  static async getUserOrders(req, res) {
    try {
      const userId = req.user.id;
      const orders = await Order.getByUserId(userId);
      
      res.json({
        success: true,
        data: orders,
        count: orders.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Create new order
  static async createOrder(req, res) {
    try {
      const { items, shipping_address, payment_method } = req.body;
      const user_id = req.user.id;
      
      // Validation
      if (!items || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'Order must contain at least one item'
        });
      }

      if (!shipping_address) {
        return res.status(400).json({
          success: false,
          message: 'Shipping address is required'
        });
      }

      // Validate each item
      for (const item of items) {
        if (!item.product_id || !item.quantity || item.quantity <= 0) {
          return res.status(400).json({
            success: false,
            message: 'Each item must have a valid product_id and quantity'
          });
        }
      }

      const orderData = {
        user_id,
        items,
        shipping_address,
        payment_method: payment_method || 'cash_on_delivery'
      };

      const order = await Order.create(orderData);
      
      res.status(201).json({
        success: true,
        data: order,
        message: 'Order created successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  // Update order status (admin only)
  static async updateOrderStatus(req, res) {
    try {
      const { id } = req.params;
      const { status } = req.body;
      
      if (!status) {
        return res.status(400).json({
          success: false,
          message: 'Status is required'
        });
      }

      const order = await Order.updateStatus(id, status);
      
      if (!order) {
        return res.status(404).json({
          success: false,
          message: 'Order not found'
        });
      }

      res.json({
        success: true,
        data: order,
        message: 'Order status updated successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  // Update payment status (admin only)
  static async updatePaymentStatus(req, res) {
    try {
      const { id } = req.params;
      const { payment_status } = req.body;
      
      if (!payment_status) {
        return res.status(400).json({
          success: false,
          message: 'Payment status is required'
        });
      }

      const order = await Order.updatePaymentStatus(id, payment_status);
      
      if (!order) {
        return res.status(404).json({
          success: false,
          message: 'Order not found'
        });
      }

      res.json({
        success: true,
        data: order,
        message: 'Payment status updated successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  // Get order statistics (admin only)
  static async getOrderStats(req, res) {
    try {
      const stats = await Order.getStats();
      
      res.json({
        success: true,
        data: stats
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Cancel order
  static async cancelOrder(req, res) {
    try {
      const { id } = req.params;
      const order = await Order.getById(id);
      
      if (!order) {
        return res.status(404).json({
          success: false,
          message: 'Order not found'
        });
      }

      // Check if user can cancel this order
      if (req.user.role !== 'admin' && order.user_id !== req.user.id) {
        return res.status(403).json({
          success: false,
          message: 'Access denied'
        });
      }

      // Check if order can be cancelled
      if (['shipped', 'delivered'].includes(order.status)) {
        return res.status(400).json({
          success: false,
          message: 'Cannot cancel order that has been shipped or delivered'
        });
      }

      const updatedOrder = await Order.updateStatus(id, 'cancelled');
      
      res.json({
        success: true,
        data: updatedOrder,
        message: 'Order cancelled successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = OrderController;