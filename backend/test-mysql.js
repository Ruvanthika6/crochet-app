// Simple MySQL connection test
const mysql = require('mysql2/promise');
require('dotenv').config();

async function testMySQLConnection() {
  console.log('🔍 Testing MySQL Connection...');
  console.log('Host:', process.env.DB_HOST);
  console.log('User:', process.env.DB_USER);
  console.log('Port:', process.env.DB_PORT);
  
  try {
    // Test connection to MySQL server (without specific database)
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      port: process.env.DB_PORT || 3306
    });

    console.log('✅ MySQL Server connection successful!');
    
    // Test if database exists
    try {
      await connection.execute(`USE ${process.env.DB_NAME || 'crochet_shop'}`);
      console.log('✅ Database exists and accessible!');
    } catch (dbError) {
      console.log('⚠️  Database does not exist yet - will be created during initialization');
    }
    
    await connection.end();
    return true;
    
  } catch (error) {
    console.error('❌ MySQL connection failed:');
    console.error('Error Code:', error.code);
    console.error('Error Message:', error.message);
    
    if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.log('\n🔧 Fix: Check your MySQL username and password in .env file');
    } else if (error.code === 'ECONNREFUSED') {
      console.log('\n🔧 Fix: Make sure MySQL Server is running');
      console.log('   - Windows: Start MySQL service in Services');
      console.log('   - Or install MySQL Server from: https://dev.mysql.com/downloads/');
    }
    
    return false;
  }
}

// Run the test
testMySQLConnection();