const mysql = require('mysql2/promise');

// Test different password combinations
const passwords = ['', 'root', 'password', 'password123', 'admin', 'mysql', '123456', 'root123'];

async function findWorkingPassword() {
  console.log('🔍 Testing MySQL passwords...\n');
  
  for (const pwd of passwords) {
    try {
      console.log(`Testing: "${pwd || '(no password)'}"`);
      
      const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: pwd,
        port: 3306
      });
      
      console.log('✅ SUCCESS! This password works!');
      console.log(`🔧 Update your .env file with: DB_PASSWORD=${pwd}\n`);
      
      await connection.end();
      return pwd;
      
    } catch (error) {
      console.log(`❌ "${pwd || '(empty)'}": ${error.message.substring(0, 50)}...`);
    }
  }
  
  console.log('\n❌ No common passwords worked.');
  console.log('💡 Try these solutions:');
  console.log('1. In MySQL Workbench: Server → Users and Privileges');
  console.log('2. Check/reset your root password');
  console.log('3. Create a new user for this project');
}

findWorkingPassword();