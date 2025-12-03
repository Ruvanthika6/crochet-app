import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { useAuth } from '../context/AuthContext';

const Products = () => {
  const { products: contextProducts } = useProducts();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  
  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);
  
  // Static products data as fallback (for API)
  const staticProducts = [
    {
      id: 1,
      name: 'Summer Lace Shawl Pattern',
      description: 'Light and elegant shawl perfect for warm evenings',
      price: 1299.00,
      category_id: 5,
      stock_quantity: 100,
      difficulty_level: 'Intermediate',
      pattern_type: 'Shawl',
      materials_needed: 'DK weight yarn, 4.5mm hook',
      image_url: '/images/products/c1.jpg'
    },
    {
      id: 2,
      name: 'Cozy Afghan Blanket Pattern',
      description: 'Traditional granny square design in modern colors',
      price: 999.00,
      category_id: 3,
      stock_quantity: 100,
      difficulty_level: 'Beginner',
      pattern_type: 'Blanket',
      materials_needed: 'Worsted weight yarn, 5mm hook',
      image_url: '/images/products/c2.jpg'
    },
    {
      id: 3,
      name: 'Baby Cardigan Set Pattern',
      description: 'Adorable cardigan with matching hat and booties',
      price: 1549.00,
      category_id: 4,
      stock_quantity: 100,
      difficulty_level: 'Advanced',
      pattern_type: 'Baby Wear',
      materials_needed: 'Baby yarn, 3.5mm hook, buttons',
      image_url: '/images/products/c3.jpg'
    },
    {
      id: 4,
      name: 'Amigurumi Teddy Bear Kit',
      description: 'Complete kit to make a cute teddy bear',
      price: 2199.00,
      category_id: 2,
      stock_quantity: 50,
      difficulty_level: 'Intermediate',
      pattern_type: 'Toy',
      materials_needed: 'Cotton yarn, fiberfill, safety eyes',
      image_url: '/images/products/c4.jpg'
    },
    {
      id: 5,
      name: 'Boho Wall Hanging Pattern',
      description: 'Modern macrame-style wall decoration',
      price: 899.00,
      category_id: 3,
      stock_quantity: 100,
      difficulty_level: 'Beginner',
      pattern_type: 'Decor',
      materials_needed: 'Cotton cord, wooden dowel',
      image_url: '/images/products/c5.jpg'
    },
    {
      id: 6,
      name: 'Chunky Knit Sweater Pattern',
      description: 'Oversized cozy sweater for winter warmth',
      price: 1799.00,
      category_id: 1,
      stock_quantity: 75,
      difficulty_level: 'Intermediate',
      pattern_type: 'Sweater',
      materials_needed: 'Bulky weight yarn, 6mm hook',
      image_url: '/images/products/c6.jpg'
    },
    {
      id: 7,
      name: 'Delicate Doily Set',
      description: 'Vintage-inspired decorative doilies set of 3',
      price: 699.00,
      category_id: 3,
      stock_quantity: 120,
      difficulty_level: 'Advanced',
      pattern_type: 'Home Decor',
      materials_needed: 'Thread crochet, 1.5mm hook',
      image_url: '/images/products/c7.jpg'
    },
    {
      id: 8,
      name: 'Kids Unicorn Amigurumi',
      description: 'Magical unicorn toy pattern with rainbow mane',
      price: 1899.00,
      category_id: 2,
      stock_quantity: 60,
      difficulty_level: 'Intermediate',
      pattern_type: 'Toy',
      materials_needed: 'Acrylic yarn, safety eyes, fiberfill',
      image_url: '/images/products/c8.jpg'
    },
    {
      id: 9,
      name: 'Lacy Summer Top',
      description: 'Breathable crochet top perfect for beach days',
      price: 1399.00,
      category_id: 5,
      stock_quantity: 85,
      difficulty_level: 'Advanced',
      pattern_type: 'Clothing',
      materials_needed: 'Cotton blend yarn, 3.5mm hook',
      image_url: '/images/products/c9.jpg'
    },
    {
      id: 10,
      name: 'Boho Crossbody Bag',
      description: 'Trendy handmade bag with fringe details',
      price: 1649.00,
      category_id: 5,
      stock_quantity: 90,
      difficulty_level: 'Beginner',
      pattern_type: 'Accessory',
      materials_needed: 'T-shirt yarn, 8mm hook',
      image_url: '/images/products/c10.jpg'
    }
  ];

  const staticCategories = [
    { id: 1, name: 'Sweaters & Cardigans' },
    { id: 2, name: 'Amigurumi' },
    { id: 3, name: 'Home Decor' },
    { id: 4, name: 'Baby Items' },
    { id: 5, name: 'Accessories' }
  ];

  const [products, setProducts] = useState(staticProducts);
  const [categories, setCategories] = useState(staticCategories);
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);

  console.log('Products State:', products);
  console.log('Products Length:', products?.length);

  const API_BASE = 'http://localhost:3003/api/test'; // Using test API

  // Update products when context changes
  useEffect(() => {
    if (contextProducts && contextProducts.length > 0) {
      setProducts(contextProducts);
    } else {
      // Ensure we always have products displayed
      setProducts(staticProducts);
    }
  }, [contextProducts]);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, [selectedCategory, searchTerm]);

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
      
      if (!response.ok) {
        throw new Error('API not available');
      }
      
      const data = await response.json();
      
      if (data.data && data.data.length > 0) {
        setProducts(data.data);
      } else {
        // If API returns empty, use fallback
        const fallbackProducts = contextProducts && contextProducts.length > 0 ? contextProducts : staticProducts;
        setProducts(fallbackProducts);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      // Always ensure we have products - use context or static
      const fallbackProducts = contextProducts && contextProducts.length > 0 ? contextProducts : staticProducts;
      setProducts(fallbackProducts);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch(`${API_BASE}/categories`);
      const data = await response.json();
      setCategories(data.data || staticCategories);
    } catch (error) {
      console.error('Error fetching categories:', error);
      setCategories(staticCategories); // Use static data as fallback
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory, searchTerm]);

  // ADD TO CART (CREATE operation for cart)
  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      // UPDATE cart quantity
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      // CREATE new cart item
      setCart([...cart, { ...product, quantity: 1 }]);
    }
    alert(`${product.name} added to cart!`);
  };

  // UPDATE cart quantity
  const updateCartQuantity = (productId, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(productId);
      return;
    }
    setCart(cart.map(item =>
      item.id === productId
        ? { ...item, quantity: newQuantity }
        : item
    ));
  };

  // DELETE from cart
  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  // Filter products on client side as well
  const getFilteredProducts = () => {
    console.log('getFilteredProducts - products:', products);
    console.log('getFilteredProducts - products length:', products?.length);
    
    let filtered = products;
    
    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(p => p.category_id === parseInt(selectedCategory));
    }
    
    // Filter by search term
    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(search) || 
        p.description.toLowerCase().includes(search)
      );
    }
    
    console.log('getFilteredProducts - filtered:', filtered);
    return filtered;
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ 
          fontSize: '2.5em', 
          background: 'linear-gradient(135deg, #ff69b4, #ff1493)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '10px'
        }}>🧶 Crochet Products</h1>
        <p style={{ color: '#666', fontSize: '1.1em' }}>Discover our handcrafted collection</p>
      </div>

      {/* Shopping Cart Summary */}
      {cart.length > 0 && (
        <div style={{
          background: 'linear-gradient(135deg, #ffffff, #fff5f9)',
          padding: '25px',
          borderRadius: '15px',
          marginBottom: '30px',
          border: '2px solid #ff69b4',
          boxShadow: '0 4px 15px rgba(255, 105, 180, 0.2)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ color: '#ff69b4', margin: 0 }}>🛒 Shopping Cart ({getTotalItems()} items)</h3>
            <button
              onClick={() => {
                navigate('/checkout', { state: { cart } });
              }}
              style={{
                background: 'linear-gradient(135deg, #4CAF50, #45a049)',
                color: 'white',
                border: 'none',
                padding: '12px 30px',
                borderRadius: '25px',
                fontWeight: 'bold',
                fontSize: '1em',
                cursor: 'pointer',
                boxShadow: '0 4px 15px rgba(76, 175, 80, 0.3)',
                transition: 'transform 0.2s ease'
              }}
              onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
              onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
            >
              Proceed to Checkout →
            </button>
          </div>
          <div style={{ marginTop: '10px' }}>
            {cart.map(item => (
              <div key={item.id} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '5px',
                padding: '5px',
                background: 'white',
                borderRadius: '5px'
              }}>
                <span>{item.name}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <button 
                    onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                    style={{ background: '#ff9800', color: 'white', border: 'none', padding: '2px 8px', borderRadius: '3px' }}
                  >
                    ➖
                  </button>
                  <span>{item.quantity}</span>
                  <button 
                    onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                    style={{ background: '#4CAF50', color: 'white', border: 'none', padding: '2px 8px', borderRadius: '3px' }}
                  >
                    ➕
                  </button>
                  <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    style={{ background: '#f44336', color: 'white', border: 'none', padding: '2px 8px', borderRadius: '3px' }}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
            <div style={{ textAlign: 'right', marginTop: '10px', fontSize: '1.2em', fontWeight: 'bold' }}>
              Total: ₹{getTotalPrice()}
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div style={{ 
        marginBottom: '30px', 
        display: 'flex', 
        gap: '20px', 
        alignItems: 'center',
        flexWrap: 'wrap',
        background: 'white',
        padding: '20px',
        borderRadius: '12px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
      }}>
        <div style={{ flex: '1', minWidth: '200px' }}>
          <label style={{ fontWeight: '600', color: '#555', marginRight: '10px' }}>Category:</label>
          <select 
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
            style={{ 
              padding: '10px 15px',
              borderRadius: '8px',
              border: '2px solid #e0e0e0',
              fontSize: '1em',
              cursor: 'pointer',
              minWidth: '150px'
            }}
          >
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>
        
        <div style={{ flex: '1', minWidth: '200px' }}>
          <label style={{ fontWeight: '600', color: '#555', marginRight: '10px' }}>Search:</label>
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ 
              padding: '10px 15px',
              borderRadius: '8px',
              border: '2px solid #e0e0e0',
              fontSize: '1em',
              minWidth: '200px'
            }}
          />
        </div>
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
          {getFilteredProducts().map(product => (
            <div key={product.id} style={{
              border: '1px solid #ddd',
              borderRadius: '10px',
              padding: '15px',
              background: '#fff',
              boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
              overflow: 'hidden'
            }}>
              {/* Product Image */}
              {product.image_url && (
                <img 
                  src={product.image_url} 
                  alt={product.name}
                  style={{
                    width: '100%',
                    height: '250px',
                    objectFit: 'cover',
                    borderRadius: '8px',
                    marginBottom: '15px'
                  }}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300x250/ff69b4/ffffff?text=Crochet+Product';
                  }}
                />
              )}
              
              <h3 style={{ color: '#ff69b4', marginBottom: '10px' }}>
                {product.name}
              </h3>
              <p style={{ color: '#666', marginBottom: '10px' }}>
                {product.description}
              </p>
              <div style={{ fontSize: '14px', color: '#888', marginBottom: '15px' }}>
                <div><strong>Price:</strong> <span style={{ fontSize: '18px', color: '#4CAF50', fontWeight: 'bold' }}>₹{product.price}</span></div>
                <div><strong>Difficulty:</strong> 
                  <span style={{
                    padding: '2px 8px',
                    borderRadius: '10px',
                    fontSize: '12px',
                    marginLeft: '5px',
                    background: product.difficulty_level === 'Beginner' ? '#e8f5e8' : 
                               product.difficulty_level === 'Intermediate' ? '#fff3cd' : '#f8d7da',
                    color: product.difficulty_level === 'Beginner' ? '#2e7d2e' : 
                           product.difficulty_level === 'Intermediate' ? '#856404' : '#721c24'
                  }}>
                    {product.difficulty_level}
                  </span>
                </div>
                <div><strong>Type:</strong> {product.pattern_type}</div>
                <div><strong>Materials:</strong> {product.materials_needed}</div>
              </div>
              
              <button
                onClick={() => addToCart(product)}
                style={{
                  background: 'linear-gradient(135deg, #ff69b4, #ff1493)',
                  color: 'white',
                  border: 'none',
                  padding: '10px 20px',
                  borderRadius: '25px',
                  cursor: 'pointer',
                  width: '100%',
                  fontWeight: 'bold',
                  transition: 'transform 0.3s ease'
                }}
                onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
              >
                🛒 Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}

      {products.length === 0 && !loading && (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
          No products found matching your criteria.
        </div>
      )}
    </div>
  );
};

export default Products;
