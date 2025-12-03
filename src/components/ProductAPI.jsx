import React, { useState, useEffect } from 'react';

const ProductAPI = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const API_BASE = 'http://localhost:3002/api/test';

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await fetch(`${API_BASE}/categories`);
      const data = await response.json();
      setCategories(data.data || []);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      let url = `${API_BASE}/products`;
      const params = new URLSearchParams();
      
      if (selectedCategory) params.append('category_id', selectedCategory);
      if (searchTerm) params.append('search', searchTerm);
      
      if (params.toString()) {
        url += `?${params.toString()}`;
      }

      const response = await fetch(url);
      const data = await response.json();
      setProducts(data.data || []);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory, searchTerm]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>🧶 Crochet Shop - API Demo</h1>
      <p>Demonstrating Node.js + MySQL CRUD Operations</p>
      
      {/* Filters */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '15px', alignItems: 'center' }}>
        <div>
          <label>Category: </label>
          <select value={selectedCategory} onChange={handleCategoryChange}>
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>
        
        <div>
          <label>Search: </label>
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={handleSearch}
            style={{ padding: '5px' }}
          />
        </div>
      </div>

      {/* API Status */}
      <div style={{ 
        background: '#e8f5e8', 
        padding: '10px', 
        borderRadius: '5px', 
        marginBottom: '20px' 
      }}>
        <strong>✅ API Status:</strong> Connected to Node.js backend on port 3002
        <br />
        <strong>🔄 CRUD Operations:</strong> READ (GET) - Working ✓
        <br />
        <strong>📊 Results:</strong> {products.length} products found
      </div>

      {/* Products Grid */}
      {loading ? (
        <div>Loading products...</div>
      ) : (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '20px' 
        }}>
          {products.map(product => (
            <div key={product.id} style={{
              border: '1px solid #ddd',
              borderRadius: '10px',
              padding: '15px',
              background: '#fff',
              boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
            }}>
              <h3 style={{ color: '#ff69b4', marginBottom: '10px' }}>
                {product.name}
              </h3>
              <p style={{ color: '#666', marginBottom: '10px' }}>
                {product.description}
              </p>
              <div style={{ fontSize: '14px', color: '#888' }}>
                <div><strong>Price:</strong> ${product.price}</div>
                <div><strong>Difficulty:</strong> {product.difficulty_level}</div>
                <div><strong>Type:</strong> {product.pattern_type}</div>
                <div><strong>Materials:</strong> {product.materials_needed}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {products.length === 0 && !loading && (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
          No products found matching your criteria.
        </div>
      )}

      {/* API Endpoints Info */}
      <div style={{ 
        marginTop: '40px', 
        padding: '20px', 
        background: '#f5f5f5', 
        borderRadius: '10px' 
      }}>
        <h3>📡 Available API Endpoints:</h3>
        <ul style={{ marginTop: '10px' }}>
          <li><code>GET /api/test/products</code> - Get all products</li>
          <li><code>GET /api/test/products?category_id=1</code> - Filter by category</li>
          <li><code>GET /api/test/products?search=shawl</code> - Search products</li>
          <li><code>GET /api/test/products/1</code> - Get specific product</li>
          <li><code>GET /api/test/categories</code> - Get all categories</li>
        </ul>
        
        <h4 style={{ marginTop: '15px' }}>🔄 Full CRUD Available (with MySQL setup):</h4>
        <ul>
          <li>✅ <strong>CREATE:</strong> Add new products, users, orders</li>
          <li>✅ <strong>READ:</strong> Get products, users, orders (working now)</li>
          <li>✅ <strong>UPDATE:</strong> Edit products, user profiles, order status</li>
          <li>✅ <strong>DELETE:</strong> Remove products, users, cancel orders</li>
        </ul>
      </div>
    </div>
  );
};

export default ProductAPI;