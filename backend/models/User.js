const { pool } = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
  // Get all users
  static async getAll() {
    try {
      const [rows] = await pool.execute(
        'SELECT id, name, email, phone, address, role, created_at FROM users ORDER BY created_at DESC'
      );
      return rows;
    } catch (error) {
      throw new Error(`Error getting users: ${error.message}`);
    }
  }

  // Get user by ID
  static async getById(id) {
    try {
      const [rows] = await pool.execute(
        'SELECT id, name, email, phone, address, role, created_at FROM users WHERE id = ?',
        [id]
      );
      return rows[0];
    } catch (error) {
      throw new Error(`Error getting user: ${error.message}`);
    }
  }

  // Get user by email
  static async getByEmail(email) {
    try {
      const [rows] = await pool.execute(
        'SELECT * FROM users WHERE email = ?',
        [email]
      );
      return rows[0];
    } catch (error) {
      throw new Error(`Error getting user by email: ${error.message}`);
    }
  }

  // Create new user
  static async create(userData) {
    try {
      const { name, email, password, phone = null, address = null, role = 'customer' } = userData;

      // Check if user already exists
      const existingUser = await this.getByEmail(email);
      if (existingUser) {
        throw new Error('User with this email already exists');
      }

      // Hash password
      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(password, saltRounds);

      const [result] = await pool.execute(
        'INSERT INTO users (name, email, password, phone, address, role) VALUES (?, ?, ?, ?, ?, ?)',
        [name, email, hashedPassword, phone, address, role]
      );

      return await this.getById(result.insertId);
    } catch (error) {
      throw new Error(`Error creating user: ${error.message}`);
    }
  }

  // Update user
  static async update(id, userData) {
    try {
      const setClause = [];
      const params = [];

      // Handle password hashing if provided
      if (userData.password) {
        const saltRounds = 10;
        userData.password = await bcrypt.hash(userData.password, saltRounds);
      }

      Object.keys(userData).forEach(key => {
        if (userData[key] !== undefined) {
          setClause.push(`${key} = ?`);
          params.push(userData[key]);
        }
      });

      if (setClause.length === 0) {
        throw new Error('No data to update');
      }

      params.push(id);
      
      await pool.execute(
        `UPDATE users SET ${setClause.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
        params
      );

      return await this.getById(id);
    } catch (error) {
      throw new Error(`Error updating user: ${error.message}`);
    }
  }

  // Delete user
  static async delete(id) {
    try {
      await pool.execute('DELETE FROM users WHERE id = ?', [id]);
      return { message: 'User deleted successfully' };
    } catch (error) {
      throw new Error(`Error deleting user: ${error.message}`);
    }
  }

  // Verify password
  static async verifyPassword(plainPassword, hashedPassword) {
    try {
      return await bcrypt.compare(plainPassword, hashedPassword);
    } catch (error) {
      throw new Error(`Error verifying password: ${error.message}`);
    }
  }

  // Login user
  static async login(email, password) {
    try {
      const user = await this.getByEmail(email);
      if (!user) {
        throw new Error('User not found');
      }

      const isValidPassword = await this.verifyPassword(password, user.password);
      if (!isValidPassword) {
        throw new Error('Invalid password');
      }

      // Return user without password
      const { password: _, ...userWithoutPassword } = user;
      return userWithoutPassword;
    } catch (error) {
      throw new Error(`Error logging in: ${error.message}`);
    }
  }
}

module.exports = User;