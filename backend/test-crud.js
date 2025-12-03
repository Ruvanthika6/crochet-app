// Test the full MySQL CRUD operations
const mysql = require('mysql2/promise');
require('dotenv').config();

async function testFullCRUD() {
  console.log('🧪 Testing Full CRUD Operations with MySQL...\n');
  
  try {
    // Connect to database
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || 'root123',
      database: process.env.DB_NAME || 'crochet_shop',
      port: process.env.DB_PORT || 3306
    });
    
    console.log('✅ Connected to MySQL database!');
    
    // TEST 1: READ - Get all products
    console.log('\n📖 READ Operation - Getting all products:');
    const [products] = await connection.execute('SELECT * FROM products LIMIT 3');
    console.log(`Found ${products.length} products:`);
    products.forEach(p => console.log(`- ${p.name} ($${p.price})`));
    
    // TEST 2: CREATE - Add a new product
    console.log('\n➕ CREATE Operation - Adding new product:');
    const [insertResult] = await connection.execute(
      'INSERT INTO products (name, description, price, category_id, difficulty_level) VALUES (?, ?, ?, ?, ?)',
      ['Test Scarf Pattern', 'Beautiful test scarf for demo', 9.99, 1, 'Beginner']
    );
    console.log(`✅ Created product with ID: ${insertResult.insertId}`);
    
    // TEST 3: UPDATE - Update the product we just created
    console.log('\n✏️ UPDATE Operation - Updating product price:');
    await connection.execute(
      'UPDATE products SET price = ? WHERE id = ?',
      [14.99, insertResult.insertId]
    );
    console.log('✅ Updated product price to $14.99');
    
    // TEST 4: READ - Get the updated product
    console.log('\n📖 READ Operation - Getting updated product:');
    const [updatedProduct] = await connection.execute(
      'SELECT * FROM products WHERE id = ?',
      [insertResult.insertId]
    );
    console.log(`Updated product: ${updatedProduct[0].name} - $${updatedProduct[0].price}`);
    
    // TEST 5: DELETE - Remove the test product
    console.log('\n🗑️ DELETE Operation - Removing test product:');
    await connection.execute('DELETE FROM products WHERE id = ?', [insertResult.insertId]);
    console.log('✅ Deleted test product');
    
    // Show categories
    console.log('\n📂 Categories in database:');
    const [categories] = await connection.execute('SELECT * FROM categories');
    categories.forEach(c => console.log(`- ${c.name}: ${c.description}`));
    
    await connection.end();
    
    console.log('\n🎉 ALL CRUD OPERATIONS SUCCESSFUL!');
    console.log('✅ Your MySQL database is working perfectly!');
    console.log('🚀 Ready to run the full API server!');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

testFullCRUD();