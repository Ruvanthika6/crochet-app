const { pool } = require('../config/database');

class Product {
  // Get all products with optional filters
  static async getAll(filters = {}) {
    try {
      let query = `
        SELECT p.*, c.name as category_name 
        FROM products p 
        LEFT JOIN categories c ON p.category_id = c.id 
        WHERE p.is_active = true
      `;
      const params = [];

      // Add filters
      if (filters.category_id) {
        query += ' AND p.category_id = ?';
        params.push(filters.category_id);
      }

      if (filters.difficulty_level) {
        query += ' AND p.difficulty_level = ?';
        params.push(filters.difficulty_level);
      }

      if (filters.search) {
        query += ' AND (p.name LIKE ? OR p.description LIKE ?)';
        params.push(`%${filters.search}%`, `%${filters.search}%`);
      }

      query += ' ORDER BY p.created_at DESC';

      if (filters.limit) {
        query += ' LIMIT ?';
        params.push(parseInt(filters.limit));
      }

      const [rows] = await pool.execute(query, params);
      return rows;
    } catch (error) {
      throw new Error(`Error getting products: ${error.message}`);
    }
  }

  // Get product by ID
  static async getById(id) {
    try {
      const [rows] = await pool.execute(
        `SELECT p.*, c.name as category_name 
         FROM products p 
         LEFT JOIN categories c ON p.category_id = c.id 
         WHERE p.id = ? AND p.is_active = true`,
        [id]
      );
      return rows[0];
    } catch (error) {
      throw new Error(`Error getting product: ${error.message}`);
    }
  }

  // Create new product
  static async create(productData) {
    try {
      const {
        name,
        description,
        price,
        category_id,
        stock_quantity = 0,
        image_url = null,
        difficulty_level = 'Beginner',
        pattern_type,
        materials_needed
      } = productData;

      const [result] = await pool.execute(
        `INSERT INTO products 
         (name, description, price, category_id, stock_quantity, image_url, difficulty_level, pattern_type, materials_needed) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [name, description, price, category_id, stock_quantity, image_url, difficulty_level, pattern_type, materials_needed]
      );

      return await this.getById(result.insertId);
    } catch (error) {
      throw new Error(`Error creating product: ${error.message}`);
    }
  }

  // Update product
  static async update(id, productData) {
    try {
      const setClause = [];
      const params = [];

      Object.keys(productData).forEach(key => {
        if (productData[key] !== undefined) {
          setClause.push(`${key} = ?`);
          params.push(productData[key]);
        }
      });

      if (setClause.length === 0) {
        throw new Error('No data to update');
      }

      params.push(id);
      
      await pool.execute(
        `UPDATE products SET ${setClause.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
        params
      );

      return await this.getById(id);
    } catch (error) {
      throw new Error(`Error updating product: ${error.message}`);
    }
  }

  // Delete product (soft delete)
  static async delete(id) {
    try {
      await pool.execute(
        'UPDATE products SET is_active = false, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
        [id]
      );
      return { message: 'Product deleted successfully' };
    } catch (error) {
      throw new Error(`Error deleting product: ${error.message}`);
    }
  }

  // Get products by category
  static async getByCategory(categoryId) {
    try {
      const [rows] = await pool.execute(
        `SELECT p.*, c.name as category_name 
         FROM products p 
         LEFT JOIN categories c ON p.category_id = c.id 
         WHERE p.category_id = ? AND p.is_active = true 
         ORDER BY p.created_at DESC`,
        [categoryId]
      );
      return rows;
    } catch (error) {
      throw new Error(`Error getting products by category: ${error.message}`);
    }
  }

  // Update stock quantity
  static async updateStock(id, quantity) {
    try {
      await pool.execute(
        'UPDATE products SET stock_quantity = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
        [quantity, id]
      );
      return await this.getById(id);
    } catch (error) {
      throw new Error(`Error updating stock: ${error.message}`);
    }
  }
}

module.exports = Product;