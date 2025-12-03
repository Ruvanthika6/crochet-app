// Simple test server without database dependency
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3002;

// Middleware
app.use(cors());
app.use(express.json());

// Test routes
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Crochet Shop API is running!',
    timestamp: new Date().toISOString(),
    endpoints: [
      'GET /api/health - Health check',
      'GET /api/test/products - Sample products',
      'GET /api/test/categories - Sample categories'
    ]
  });
});

// Sample data for testing
const sampleCategories = [
  { id: 1, name: 'Sweaters & Cardigans', description: 'Cozy sweaters and cardigans for all seasons' },
  { id: 2, name: 'Amigurumi', description: 'Cute crochet toys and characters' },
  { id: 3, name: 'Home Decor', description: 'Beautiful pieces for your home' },
  { id: 4, name: 'Baby Items', description: 'Soft and safe items for babies' },
  { id: 5, name: 'Accessories', description: 'Hats, bags, and other accessories' }
];

const sampleProducts = [
  {
    id: 1,
    name: 'Summer Lace Shawl Pattern',
    description: 'Light and elegant shawl perfect for warm evenings',
    price: 15.99,
    category_id: 5,
    difficulty_level: 'Intermediate',
    pattern_type: 'Shawl',
    materials_needed: 'DK weight yarn, 4.5mm hook'
  },
  {
    id: 2,
    name: 'Cozy Afghan Blanket Pattern',
    description: 'Traditional granny square design in modern colors',
    price: 12.99,
    category_id: 3,
    difficulty_level: 'Beginner',
    pattern_type: 'Blanket',
    materials_needed: 'Worsted weight yarn, 5mm hook'
  },
  {
    id: 3,
    name: 'Baby Cardigan Set Pattern',
    description: 'Adorable cardigan with matching hat and booties',
    price: 18.99,
    category_id: 4,
    difficulty_level: 'Advanced',
    pattern_type: 'Baby Wear',
    materials_needed: 'Baby yarn, 3.5mm hook, buttons'
  },
  {
    id: 4,
    name: 'Amigurumi Teddy Bear Kit',
    description: 'Complete kit to make a cute teddy bear',
    price: 25.99,
    category_id: 2,
    difficulty_level: 'Intermediate',
    pattern_type: 'Toy',
    materials_needed: 'Cotton yarn, fiberfill, safety eyes'
  },
  {
    id: 5,
    name: 'Boho Wall Hanging Pattern',
    description: 'Modern macrame-style wall decoration',
    price: 10.99,
    category_id: 3,
    difficulty_level: 'Beginner',
    pattern_type: 'Decor',
    materials_needed: 'Cotton cord, wooden dowel'
  }
];

// Test endpoints
app.get('/api/test/categories', (req, res) => {
  res.json({
    success: true,
    data: sampleCategories,
    message: 'Sample categories retrieved successfully'
  });
});

app.get('/api/test/products', (req, res) => {
  let products = [...sampleProducts];
  
  // Apply filters
  if (req.query.category_id) {
    products = products.filter(p => p.category_id == req.query.category_id);
  }
  
  if (req.query.difficulty_level) {
    products = products.filter(p => p.difficulty_level === req.query.difficulty_level);
  }
  
  if (req.query.search) {
    const search = req.query.search.toLowerCase();
    products = products.filter(p => 
      p.name.toLowerCase().includes(search) || 
      p.description.toLowerCase().includes(search)
    );
  }
  
  res.json({
    success: true,
    data: products,
    count: products.length,
    message: 'Sample products retrieved successfully'
  });
});

app.get('/api/test/products/:id', (req, res) => {
  const product = sampleProducts.find(p => p.id == req.params.id);
  
  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found'
    });
  }
  
  res.json({
    success: true,
    data: product
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    error: 'Route not found',
    available_routes: [
      'GET /api/health',
      'GET /api/test/products',
      'GET /api/test/categories',
      'GET /api/test/products/:id'
    ]
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Test Server running on http://localhost:${PORT}`);
  console.log(`📱 API endpoints available at http://localhost:${PORT}/api`);
  console.log(`🏥 Health check: http://localhost:${PORT}/api/health`);
  console.log(`📦 Sample products: http://localhost:${PORT}/api/test/products`);
  console.log('');
  console.log('✅ CRUD Operations Available:');
  console.log('   - READ: Get products, categories, product by ID');
  console.log('   - Filters: ?category_id=1, ?difficulty_level=Beginner, ?search=shawl');
  console.log('');
  console.log('🔄 Next Steps:');
  console.log('   1. Test these endpoints in browser or Postman');
  console.log('   2. Set up MySQL database for full CRUD operations');
  console.log('   3. Connect React frontend to backend API');
});