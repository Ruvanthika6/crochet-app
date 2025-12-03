const { pool } = require('../config/database');

class Cart {
  // Get cart items for a user
  static async getByUserId(userId) {
    try {
      const [rows] = await pool.execute(`
        SELECT c.*, p.name, p.price, p.image_url, p.stock_quantity,
               (c.quantity * p.price) as subtotal
        FROM cart c
        LEFT JOIN products p ON c.product_id = p.id
        WHERE c.user_id = ? AND p.is_active = true
        ORDER BY c.created_at DESC
      `, [userId]);
      return rows;
    } catch (error) {
      throw new Error(`Error getting cart items: ${error.message}`);
    }
  }

  // Add item to cart
  static async addItem(userId, productId, quantity = 1) {
    try {
      // Check if product exists and is active
      const [productRows] = await pool.execute(
        'SELECT id, stock_quantity FROM products WHERE id = ? AND is_active = true',
        [productId]
      );

      if (productRows.length === 0) {
        throw new Error('Product not found or inactive');
      }

      const product = productRows[0];
      
      if (product.stock_quantity < quantity) {
        throw new Error('Insufficient stock');
      }

      // Check if item already exists in cart
      const [existingRows] = await pool.execute(
        'SELECT id, quantity FROM cart WHERE user_id = ? AND product_id = ?',
        [userId, productId]
      );

      if (existingRows.length > 0) {
        // Update existing item
        const newQuantity = existingRows[0].quantity + quantity;
        
        if (product.stock_quantity < newQuantity) {
          throw new Error('Insufficient stock for requested quantity');
        }

        await pool.execute(
          'UPDATE cart SET quantity = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ? AND product_id = ?',
          [newQuantity, userId, productId]
        );
      } else {
        // Add new item
        await pool.execute(
          'INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)',
          [userId, productId, quantity]
        );
      }

      return await this.getByUserId(userId);
    } catch (error) {
      throw new Error(`Error adding item to cart: ${error.message}`);
    }
  }

  // Update cart item quantity
  static async updateQuantity(userId, productId, quantity) {
    try {
      if (quantity <= 0) {
        return await this.removeItem(userId, productId);
      }

      // Check stock availability
      const [productRows] = await pool.execute(
        'SELECT stock_quantity FROM products WHERE id = ? AND is_active = true',
        [productId]
      );

      if (productRows.length === 0) {
        throw new Error('Product not found or inactive');
      }

      if (productRows[0].stock_quantity < quantity) {
        throw new Error('Insufficient stock');
      }

      await pool.execute(
        'UPDATE cart SET quantity = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ? AND product_id = ?',
        [quantity, userId, productId]
      );

      return await this.getByUserId(userId);
    } catch (error) {
      throw new Error(`Error updating cart item: ${error.message}`);
    }
  }

  // Remove item from cart
  static async removeItem(userId, productId) {
    try {
      await pool.execute(
        'DELETE FROM cart WHERE user_id = ? AND product_id = ?',
        [userId, productId]
      );

      return await this.getByUserId(userId);
    } catch (error) {
      throw new Error(`Error removing cart item: ${error.message}`);
    }
  }

  // Clear entire cart
  static async clear(userId) {
    try {
      await pool.execute('DELETE FROM cart WHERE user_id = ?', [userId]);
      return { message: 'Cart cleared successfully' };
    } catch (error) {
      throw new Error(`Error clearing cart: ${error.message}`);
    }
  }

  // Get cart summary (total items and amount)
  static async getSummary(userId) {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          COUNT(*) as total_items,
          SUM(c.quantity) as total_quantity,
          SUM(c.quantity * p.price) as total_amount
        FROM cart c
        LEFT JOIN products p ON c.product_id = p.id
        WHERE c.user_id = ? AND p.is_active = true
      `, [userId]);

      return rows[0];
    } catch (error) {
      throw new Error(`Error getting cart summary: ${error.message}`);
    }
  }
}

module.exports = Cart;