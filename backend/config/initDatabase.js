const mysql = require('mysql2/promise');
require('dotenv').config();

async function initializeDatabase() {
  let connection;
  
  try {
    // Connect to MySQL server (without database)
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      port: process.env.DB_PORT || 3306
    });

    console.log('📦 Creating database and tables...');

    // Create database
    await connection.execute(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME || 'crochet_shop'}`);
    await connection.query(`USE ${process.env.DB_NAME || 'crochet_shop'}`);  // Use query instead of execute

    // Create Users table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        phone VARCHAR(20),
        address TEXT,
        role ENUM('customer', 'admin') DEFAULT 'customer',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    // Create Categories table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS categories (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        description TEXT,
        image_url VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    // Create Products table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(200) NOT NULL,
        description TEXT,
        price DECIMAL(10, 2) NOT NULL,
        category_id INT,
        stock_quantity INT DEFAULT 0,
        image_url VARCHAR(255),
        difficulty_level ENUM('Beginner', 'Intermediate', 'Advanced') DEFAULT 'Beginner',
        pattern_type VARCHAR(100),
        materials_needed TEXT,
        is_active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
      )
    `);

    // Create Orders table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS orders (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        total_amount DECIMAL(10, 2) NOT NULL,
        status ENUM('pending', 'confirmed', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
        shipping_address TEXT NOT NULL,
        payment_method VARCHAR(50),
        payment_status ENUM('pending', 'paid', 'failed') DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )
    `);

    // Create Order Items table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS order_items (
        id INT AUTO_INCREMENT PRIMARY KEY,
        order_id INT NOT NULL,
        product_id INT NOT NULL,
        quantity INT NOT NULL,
        price DECIMAL(10, 2) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
        FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
      )
    `);

    // Create Cart table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS cart (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        product_id INT NOT NULL,
        quantity INT NOT NULL DEFAULT 1,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
        UNIQUE KEY unique_user_product (user_id, product_id)
      )
    `);

    // Insert sample categories
    await connection.execute(`
      INSERT IGNORE INTO categories (name, description) VALUES
      ('Sweaters & Cardigans', 'Cozy sweaters and cardigans for all seasons'),
      ('Amigurumi', 'Cute crochet toys and characters'),
      ('Home Decor', 'Beautiful pieces for your home'),
      ('Baby Items', 'Soft and safe items for babies'),
      ('Accessories', 'Hats, bags, and other accessories')
    `);

    // Insert sample products
    // Insert sample products with images
    await connection.execute(`
      INSERT IGNORE INTO products (name, description, price, category_id, stock_quantity, difficulty_level, pattern_type, materials_needed, image_url) VALUES
      ('Summer Lace Shawl Pattern', 'Light and elegant shawl perfect for warm evenings', 1299.00, 5, 100, 'Intermediate', 'Shawl', 'DK weight yarn, 4.5mm hook', '/images/products/c1.jpg'),
      ('Cozy Afghan Blanket Pattern', 'Traditional granny square design in modern colors', 999.00, 3, 100, 'Beginner', 'Blanket', 'Worsted weight yarn, 5mm hook', '/images/products/c2.jpg'),
      ('Baby Cardigan Set Pattern', 'Adorable cardigan with matching hat and booties', 1549.00, 4, 100, 'Advanced', 'Baby Wear', 'Baby yarn, 3.5mm hook, buttons', '/images/products/c3.jpg'),
      ('Amigurumi Teddy Bear Kit', 'Complete kit to make a cute teddy bear', 2199.00, 2, 50, 'Intermediate', 'Toy', 'Cotton yarn, fiberfill, safety eyes', '/images/products/c4.jpg'),
      ('Boho Wall Hanging Pattern', 'Modern macrame-style wall decoration', 899.00, 3, 100, 'Beginner', 'Decor', 'Cotton cord, wooden dowel', '/images/products/c5.jpg'),
      ('Chunky Knit Sweater Pattern', 'Oversized cozy sweater for winter warmth', 1799.00, 1, 75, 'Intermediate', 'Sweater', 'Bulky weight yarn, 6mm hook', '/images/products/c6.jpg'),
      ('Delicate Doily Set', 'Vintage-inspired decorative doilies set of 3', 699.00, 3, 120, 'Advanced', 'Home Decor', 'Thread crochet, 1.5mm hook', '/images/products/c7.jpg'),
      ('Kids Unicorn Amigurumi', 'Magical unicorn toy pattern with rainbow mane', 1899.00, 2, 60, 'Intermediate', 'Toy', 'Acrylic yarn, safety eyes, fiberfill', '/images/products/c8.jpg'),
      ('Lacy Summer Top', 'Breathable crochet top perfect for beach days', 1399.00, 5, 85, 'Advanced', 'Clothing', 'Cotton blend yarn, 3.5mm hook', '/images/products/c9.jpg'),
      ('Boho Crossbody Bag', 'Trendy handmade bag with fringe details', 1649.00, 5, 90, 'Beginner', 'Accessory', 'T-shirt yarn, 8mm hook', '/images/products/c10.jpg')
    `);

    console.log('✅ Database and tables created successfully!');
    console.log('✅ Sample data inserted!');
    
  } catch (error) {
    console.error('❌ Error initializing database:', error);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

// Run if called directly
if (require.main === module) {
  initializeDatabase();
}

module.exports = { initializeDatabase };