const { pool } = require('../config/database');

class Order {
  // Get all orders
  static async getAll() {
    try {
      const [rows] = await pool.execute(`
        SELECT o.*, u.name as user_name, u.email as user_email
        FROM orders o
        LEFT JOIN users u ON o.user_id = u.id
        ORDER BY o.created_at DESC
      `);
      return rows;
    } catch (error) {
      throw new Error(`Error getting orders: ${error.message}`);
    }
  }

  // Get order by ID with items
  static async getById(id) {
    try {
      // Get order details
      const [orderRows] = await pool.execute(`
        SELECT o.*, u.name as user_name, u.email as user_email
        FROM orders o
        LEFT JOIN users u ON o.user_id = u.id
        WHERE o.id = ?
      `, [id]);

      if (orderRows.length === 0) {
        return null;
      }

      const order = orderRows[0];

      // Get order items
      const [itemRows] = await pool.execute(`
        SELECT oi.*, p.name as product_name, p.image_url
        FROM order_items oi
        LEFT JOIN products p ON oi.product_id = p.id
        WHERE oi.order_id = ?
      `, [id]);

      order.items = itemRows;
      return order;
    } catch (error) {
      throw new Error(`Error getting order: ${error.message}`);
    }
  }

  // Get orders by user ID
  static async getByUserId(userId) {
    try {
      const [rows] = await pool.execute(`
        SELECT o.*, 
               (SELECT COUNT(*) FROM order_items WHERE order_id = o.id) as item_count
        FROM orders o
        WHERE o.user_id = ?
        ORDER BY o.created_at DESC
      `, [userId]);
      return rows;
    } catch (error) {
      throw new Error(`Error getting user orders: ${error.message}`);
    }
  }

  // Create new order
  static async create(orderData) {
    const connection = await pool.getConnection();
    
    try {
      await connection.beginTransaction();

      const { user_id, items, shipping_address, payment_method = 'cash_on_delivery' } = orderData;

      // Calculate total amount
      let total_amount = 0;
      for (const item of items) {
        const [productRows] = await connection.execute(
          'SELECT price, stock_quantity FROM products WHERE id = ?',
          [item.product_id]
        );
        
        if (productRows.length === 0) {
          throw new Error(`Product with ID ${item.product_id} not found`);
        }

        const product = productRows[0];
        
        if (product.stock_quantity < item.quantity) {
          throw new Error(`Insufficient stock for product ID ${item.product_id}`);
        }

        total_amount += product.price * item.quantity;
      }

      // Create order
      const [orderResult] = await connection.execute(
        'INSERT INTO orders (user_id, total_amount, shipping_address, payment_method) VALUES (?, ?, ?, ?)',
        [user_id, total_amount, shipping_address, payment_method]
      );

      const orderId = orderResult.insertId;

      // Create order items and update stock
      for (const item of items) {
        // Add order item
        await connection.execute(
          'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, (SELECT price FROM products WHERE id = ?))',
          [orderId, item.product_id, item.quantity, item.product_id]
        );

        // Update product stock
        await connection.execute(
          'UPDATE products SET stock_quantity = stock_quantity - ? WHERE id = ?',
          [item.quantity, item.product_id]
        );
      }

      // Clear user's cart
      await connection.execute('DELETE FROM cart WHERE user_id = ?', [user_id]);

      await connection.commit();
      return await this.getById(orderId);
    } catch (error) {
      await connection.rollback();
      throw new Error(`Error creating order: ${error.message}`);
    } finally {
      connection.release();
    }
  }

  // Update order status
  static async updateStatus(id, status) {
    try {
      const validStatuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
      if (!validStatuses.includes(status)) {
        throw new Error('Invalid status');
      }

      await pool.execute(
        'UPDATE orders SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
        [status, id]
      );

      return await this.getById(id);
    } catch (error) {
      throw new Error(`Error updating order status: ${error.message}`);
    }
  }

  // Update payment status
  static async updatePaymentStatus(id, payment_status) {
    try {
      const validStatuses = ['pending', 'paid', 'failed'];
      if (!validStatuses.includes(payment_status)) {
        throw new Error('Invalid payment status');
      }

      await pool.execute(
        'UPDATE orders SET payment_status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
        [payment_status, id]
      );

      return await this.getById(id);
    } catch (error) {
      throw new Error(`Error updating payment status: ${error.message}`);
    }
  }

  // Get order statistics
  static async getStats() {
    try {
      const [stats] = await pool.execute(`
        SELECT 
          COUNT(*) as total_orders,
          SUM(total_amount) as total_revenue,
          AVG(total_amount) as average_order_value,
          COUNT(CASE WHEN status = 'pending' THEN 1 END) as pending_orders,
          COUNT(CASE WHEN status = 'delivered' THEN 1 END) as delivered_orders
        FROM orders
      `);

      return stats[0];
    } catch (error) {
      throw new Error(`Error getting order stats: ${error.message}`);
    }
  }
}

module.exports = Order;