import React, { useState, useEffect } from 'react';
import { useProducts } from '../context/ProductContext';
import { useCustomOrders } from '../context/CustomOrderContext';
import './AdminDashboard.css';

// Custom Orders Section Component
const CustomOrdersSection = ({ customOrders = [], sendQuote, reloadOrders }) => {
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [quotePrice, setQuotePrice] = useState('');
  const [filter, setFilter] = useState('all'); // 'all', 'pending', 'quoted', 'confirmed'

  const filteredOrders = (customOrders || []).filter(order => {
    if (filter === 'all') return true;
    return order.status === filter;
  });

  const handleSendQuote = (e) => {
    e.preventDefault();
    if (!selectedOrder || !quotePrice) return;
    
    sendQuote(selectedOrder.id, parseFloat(quotePrice));
    setSelectedOrder(null);
    setQuotePrice('');
    alert('✅ Quote sent successfully!');
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: { label: '⏳ Pending', class: 'status-pending' },
      quoted: { label: '💰 Quoted', class: 'status-quoted' },
      confirmed: { label: '✅ Confirmed', class: 'status-confirmed' },
      completed: { label: '🎉 Completed', class: 'status-completed' },
      cancelled: { label: '❌ Cancelled', class: 'status-cancelled' }
    };
    return badges[status] || badges.pending;
  };

  return (
    <div className="custom-orders-section">
      {/* Debug Info */}
      <div style={{
        background: '#f0f0f0',
        padding: '15px',
        marginBottom: '20px',
        borderRadius: '8px',
        fontFamily: 'monospace',
        fontSize: '12px'
      }}>
        <strong>Debug Info:</strong><br/>
        customOrders prop length: {(customOrders || []).length}<br/>
        customOrders prop: {JSON.stringify(customOrders || [], null, 2).substring(0, 200)}...<br/>
        <div style={{ marginTop: '10px', display: 'flex', gap: '10px' }}>
          <button 
            onClick={() => {
              const stored = localStorage.getItem('crochet_custom_orders');
              alert('LocalStorage: ' + (stored || 'empty'));
              console.log('Manual check - localStorage:', stored);
            }}
            style={{
              padding: '5px 10px',
              background: '#4CAF50',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Check LocalStorage
          </button>
          <button 
            onClick={() => {
              if (reloadOrders) {
                reloadOrders();
                alert('Orders reloaded from localStorage!');
              }
            }}
            style={{
              padding: '5px 10px',
              background: '#2196F3',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            🔄 Reload Orders
          </button>
        </div>
      </div>
      
      {/* Filter Tabs */}
      <div className="filter-tabs">
        <button 
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All ({(customOrders || []).length})
        </button>
        <button 
          className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
          onClick={() => setFilter('pending')}
        >
          Pending ({(customOrders || []).filter(o => o.status === 'pending').length})
        </button>
        <button 
          className={`filter-btn ${filter === 'quoted' ? 'active' : ''}`}
          onClick={() => setFilter('quoted')}
        >
          Quoted ({(customOrders || []).filter(o => o.status === 'quoted').length})
        </button>
        <button 
          className={`filter-btn ${filter === 'confirmed' ? 'active' : ''}`}
          onClick={() => setFilter('confirmed')}
        >
          Confirmed ({(customOrders || []).filter(o => o.status === 'confirmed').length})
        </button>
      </div>

      {/* Orders List */}
      <div className="orders-grid">
        {filteredOrders.length === 0 ? (
          <div className="empty-state">
            <p>📭 No custom orders {filter !== 'all' ? `with status: ${filter}` : 'yet'}</p>
          </div>
        ) : (
          filteredOrders.map(order => {
            const badge = getStatusBadge(order.status);
            return (
              <div key={order.id} className="order-card">
                <div className="order-header">
                  <h3>Order #{order.id}</h3>
                  <span className={`status-badge ${badge.class}`}>{badge.label}</span>
                </div>
                
                <div className="order-details">
                  <div className="detail-row">
                    <strong>Customer:</strong> {order.userName}
                  </div>
                  <div className="detail-row">
                    <strong>Email:</strong> {order.userEmail}
                  </div>
                  <div className="detail-row">
                    <strong>Phone:</strong> {order.userPhone}
                  </div>
                  <div className="detail-row">
                    <strong>Product Type:</strong> {order.productType}
                  </div>
                  <div className="detail-row">
                    <strong>Description:</strong>
                    <p className="description-text">{order.description}</p>
                  </div>
                  {order.preferredColors && (
                    <div className="detail-row">
                      <strong>Colors:</strong> {order.preferredColors}
                    </div>
                  )}
                  {order.size && (
                    <div className="detail-row">
                      <strong>Size:</strong> {order.size}
                    </div>
                  )}
                  <div className="detail-row">
                    <strong>Quantity:</strong> {order.quantity}
                  </div>
                  {order.budget && (
                    <div className="detail-row">
                      <strong>Budget:</strong> ₹{order.budget}
                    </div>
                  )}
                  {order.deadline && (
                    <div className="detail-row">
                      <strong>Deadline:</strong> {new Date(order.deadline).toLocaleDateString()}
                    </div>
                  )}
                  {order.imageData && (
                    <div className="detail-row">
                      <strong>Reference Image:</strong>
                      <img 
                        src={order.imageData} 
                        alt="Customer reference" 
                        className="order-image"
                      />
                    </div>
                  )}
                  <div className="detail-row">
                    <strong>Submitted:</strong> {new Date(order.createdAt).toLocaleString()}
                  </div>
                  {order.quotedPrice && (
                    <div className="detail-row highlight">
                      <strong>Quoted Price:</strong> ₹{order.quotedPrice}
                    </div>
                  )}
                </div>

                {order.status === 'pending' && (
                  <button 
                    className="btn-quote"
                    onClick={() => setSelectedOrder(order)}
                  >
                    💰 Send Quote
                  </button>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Quote Modal */}
      {selectedOrder && (
        <div className="modal-overlay" onClick={() => setSelectedOrder(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>💰 Send Quote for Order #{selectedOrder.id}</h2>
            <p><strong>Customer:</strong> {selectedOrder.userName}</p>
            <p><strong>Product:</strong> {selectedOrder.productType}</p>
            {selectedOrder.budget && (
              <p><strong>Customer Budget:</strong> ₹{selectedOrder.budget}</p>
            )}
            
            <form onSubmit={handleSendQuote}>
              <div className="form-group">
                <label>Your Price Quote (₹)</label>
                <input
                  type="number"
                  step="0.01"
                  min="1"
                  value={quotePrice}
                  onChange={(e) => setQuotePrice(e.target.value)}
                  placeholder="Enter your price"
                  required
                  autoFocus
                />
              </div>
              
              <div className="modal-actions">
                <button type="submit" className="btn-submit">
                  Send Quote
                </button>
                <button 
                  type="button" 
                  className="btn-cancel"
                  onClick={() => setSelectedOrder(null)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// Confirmed Orders Section Component
const ConfirmedOrdersSection = ({ confirmedOrders = [], markAsCompleted, markAsCancelled }) => {
  const [selectedOrder, setSelectedOrder] = useState(null);

  const handleComplete = (orderId) => {
    if (window.confirm('Mark this order as completed?')) {
      markAsCompleted(orderId);
      alert('✅ Order marked as completed!');
    }
  };

  const handleCancel = (orderId) => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      markAsCancelled(orderId);
      alert('❌ Order cancelled');
    }
  };

  return (
    <div className="confirmed-orders-section">
      <div className="section-header">
        <h2>✅ Confirmed Orders</h2>
        <p>Orders that customers have confirmed and are ready to be fulfilled</p>
      </div>

      {confirmedOrders.length === 0 ? (
        <div className="empty-state">
          <p>📭 No confirmed orders yet</p>
          <small>Orders will appear here when customers confirm their quotes</small>
        </div>
      ) : (
        <div className="orders-grid">
          {confirmedOrders.map(order => (
            <div key={order.id} className="order-card confirmed">
              <div className="order-header">
                <h3>Order #{order.id}</h3>
                <span className="status-badge status-confirmed">✅ Confirmed</span>
              </div>
              
              <div className="order-details">
                <div className="detail-row highlight">
                  <strong>💰 Order Amount:</strong> 
                  <span className="price-large">₹{order.quotedPrice}</span>
                </div>
                
                <div className="detail-row">
                  <strong>Customer:</strong> {order.userName}
                </div>
                <div className="detail-row">
                  <strong>Email:</strong> {order.userEmail}
                </div>
                <div className="detail-row">
                  <strong>Phone:</strong> {order.userPhone}
                </div>
                <div className="detail-row">
                  <strong>Product Type:</strong> {order.productType}
                </div>
                <div className="detail-row">
                  <strong>Description:</strong>
                  <p className="description-text">{order.description}</p>
                </div>
                {order.preferredColors && (
                  <div className="detail-row">
                    <strong>Colors:</strong> {order.preferredColors}
                  </div>
                )}
                {order.size && (
                  <div className="detail-row">
                    <strong>Size:</strong> {order.size}
                  </div>
                )}
                <div className="detail-row">
                  <strong>Quantity:</strong> {order.quantity}
                </div>
                {order.deadline && (
                  <div className="detail-row">
                    <strong>⏰ Deadline:</strong> {new Date(order.deadline).toLocaleDateString()}
                  </div>
                )}
                {order.imageData && (
                  <div className="detail-row">
                    <strong>Reference Image:</strong>
                    <img 
                      src={order.imageData} 
                      alt="Customer reference" 
                      className="order-image"
                      onClick={() => setSelectedOrder(order)}
                      style={{ cursor: 'pointer' }}
                    />
                  </div>
                )}
                <div className="detail-row">
                  <strong>Confirmed On:</strong> {new Date(order.confirmedAt).toLocaleString()}
                </div>
                <div className="detail-row">
                  <strong>Ordered On:</strong> {new Date(order.createdAt).toLocaleDateString()}
                </div>
              </div>

              <div className="order-actions">
                <button 
                  className="btn-complete"
                  onClick={() => handleComplete(order.id)}
                >
                  🎉 Mark as Completed
                </button>
                <button 
                  className="btn-cancel-order"
                  onClick={() => handleCancel(order.id)}
                >
                  ❌ Cancel Order
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Image Modal */}
      {selectedOrder && selectedOrder.imageData && (
        <div className="modal-overlay" onClick={() => setSelectedOrder(null)}>
          <div className="modal-content image-modal" onClick={(e) => e.stopPropagation()}>
            <h2>Reference Image - Order #{selectedOrder.id}</h2>
            <img 
              src={selectedOrder.imageData} 
              alt="Customer reference" 
              style={{ maxWidth: '100%', maxHeight: '70vh', objectFit: 'contain' }}
            />
            <button 
              className="btn-close"
              onClick={() => setSelectedOrder(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const AdminDashboard = () => {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const { orders: customOrders = [], sendQuote, markAsCompleted, markAsCancelled } = useCustomOrders();
  
  const [activeTab, setActiveTab] = useState('products'); // 'products', 'custom-orders', or 'confirmed-orders'
  const [manualOrders, setManualOrders] = useState([]);
  
  // Force reload orders from localStorage
  const reloadOrders = () => {
    const stored = localStorage.getItem('crochet_custom_orders');
    if (stored) {
      const parsed = JSON.parse(stored);
      setManualOrders(parsed);
      console.log('Manually reloaded orders:', parsed);
    }
  };
  
  // Auto-reload when tab changes to custom-orders or confirmed-orders
  useEffect(() => {
    if (activeTab === 'custom-orders' || activeTab === 'confirmed-orders') {
      reloadOrders();
    }
  }, [activeTab]);
  
  // Force check localStorage on tab change
  useEffect(() => {
    if (activeTab === 'custom-orders' || activeTab === 'confirmed-orders') {
      const storedOrders = localStorage.getItem('crochet_custom_orders');
      console.log('Raw localStorage value:', storedOrders);
      if (storedOrders) {
        const parsed = JSON.parse(storedOrders);
        console.log('Parsed orders from localStorage:', parsed);
        console.log('Number of orders in localStorage:', parsed.length);
      }
    }
  }, [activeTab]);
  
  // Debug logging
  useEffect(() => {
    console.log('AdminDashboard - Custom Orders:', customOrders);
    console.log('AdminDashboard - Custom Orders Length:', customOrders?.length || 0);
  }, [customOrders]);
  
  // Use manualOrders if available, otherwise use context orders
  const displayOrders = manualOrders.length > 0 ? manualOrders : customOrders;
  
  // Static categories data
  const staticCategories = [
    { id: 1, name: 'Sweaters & Cardigans', description: 'Cozy sweaters and cardigans for all seasons' },
    { id: 2, name: 'Amigurumi', description: 'Cute crochet toys and characters' },
    { id: 3, name: 'Home Decor', description: 'Beautiful pieces for your home' },
    { id: 4, name: 'Baby Items', description: 'Soft and safe items for babies' },
    { id: 5, name: 'Accessories', description: 'Hats, bags, and other accessories' }
  ];

  // Static products data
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
      name: 'Cozy Sweater Pattern',
      description: 'Warm oversized sweater with modern design',
      price: 1899.00,
      category_id: 1,
      stock_quantity: 60,
      difficulty_level: 'Advanced',
      pattern_type: 'Clothing',
      materials_needed: 'Chunky yarn, 6mm hook',
      image_url: '/images/products/c6.jpg'
    },
    {
      id: 7,
      name: 'Floral Market Bag',
      description: 'Sturdy and stylish bag with flower motifs',
      price: 699.00,
      category_id: 5,
      stock_quantity: 120,
      difficulty_level: 'Beginner',
      pattern_type: 'Bag',
      materials_needed: 'Cotton yarn, 4mm hook',
      image_url: '/images/products/c7.jpg'
    },
    {
      id: 8,
      name: 'Cute Bunny Amigurumi',
      description: 'Adorable plush bunny toy pattern',
      price: 1249.00,
      category_id: 2,
      stock_quantity: 75,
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
      difficulty_level: 'Intermediate',
      pattern_type: 'Bag',
      materials_needed: 'Mixed yarn, leather strap, beads',
      image_url: '/images/products/c10.jpg'
    }
  ];

  const [categories, setCategories] = useState(staticCategories);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category_id: '',
    difficulty_level: 'Beginner',
    pattern_type: '',
    materials_needed: '',
    stock_quantity: '',
    image_url: ''
  });

  useEffect(() => {
    console.log('✅ Admin Dashboard loaded with static data');
  }, []);

  // CREATE - Add new product
  const handleCreate = (e) => {
    e.preventDefault();
    try {
      const newProductData = {
        name: formData.name,
        description: formData.description,
        price: parseFloat(formData.price),
        category_id: parseInt(formData.category_id),
        stock_quantity: parseInt(formData.stock_quantity),
        difficulty_level: formData.difficulty_level,
        pattern_type: formData.pattern_type,
        materials_needed: formData.materials_needed,
        image_url: formData.image_url
      };

      addProduct(newProductData);
      resetForm();
      setShowAddForm(false);
      alert('✅ Product added successfully!');
    } catch (error) {
      console.error('Error adding product:', error);
      alert('❌ Error adding product');
    }
  };

  // UPDATE - Edit existing product
  const handleUpdate = (e) => {
    e.preventDefault();
    try {
      const updatedData = {
        name: formData.name,
        description: formData.description,
        price: parseFloat(formData.price),
        category_id: parseInt(formData.category_id),
        stock_quantity: parseInt(formData.stock_quantity),
        difficulty_level: formData.difficulty_level,
        pattern_type: formData.pattern_type,
        materials_needed: formData.materials_needed,
        image_url: formData.image_url
      };

      updateProduct(editingProduct.id, updatedData);
      resetForm();
      setEditingProduct(null);
      alert('✅ Product updated successfully!');
    } catch (error) {
      console.error('Error updating product:', error);
      alert('❌ Error updating product');
    }
  };

  // DELETE - Remove product
  const handleDelete = (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        deleteProduct(productId);
        alert('✅ Product deleted successfully!');
      } catch (error) {
        console.error('Error deleting product:', error);
        alert('❌ Error deleting product');
      }
    }
  };

  // Form helpers
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      category_id: product.category_id?.toString() || '',
      difficulty_level: product.difficulty_level,
      pattern_type: product.pattern_type || '',
      materials_needed: product.materials_needed || '',
      stock_quantity: product.stock_quantity?.toString() || '0',
      image_url: product.image_url || ''
    });
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      category_id: '',
      difficulty_level: 'Beginner',
      pattern_type: '',
      materials_needed: '',
      stock_quantity: '',
      image_url: ''
    });
  };

  const getCategoryName = (categoryId) => {
    const category = categories.find(cat => cat.id === categoryId);
    return category ? category.name : 'Unknown';
  };

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1> Admin Dashboard</h1>
        <p>Manage your crochet products and custom orders</p>
        <div className="status-badge">
          <span className="status-dot active"></span>
          Live Mode - Changes sync instantly
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="dashboard-tabs">
        <button 
          className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
          onClick={() => setActiveTab('products')}
        >
          📦 Products ({products.length})
        </button>
        <button 
          className={`tab-btn ${activeTab === 'custom-orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('custom-orders')}
        >
          🎨 Custom Orders ({(displayOrders && displayOrders.filter(o => o.status === 'pending').length) || 0} pending)
        </button>
        <button 
          className={`tab-btn ${activeTab === 'confirmed-orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('confirmed-orders')}
        >
          ✅ Confirmed Orders ({(displayOrders && displayOrders.filter(o => o.status === 'confirmed').length) || 0})
        </button>
      </div>

      {/* Products Tab Content */}
      {activeTab === 'products' && (
        <>
          {/* CRUD Operations Summary */}
          <div className="crud-summary">
            <div className="crud-card create">
              <h3>➕ CREATE</h3>
              <p>Add new products</p>
              <span>Click "Add Product" below</span>
            </div>
            <div className="crud-card read">
              <h3>📖 READ</h3>
              <p>View all products</p>
              <span>{products.length} products loaded</span>
            </div>
            <div className="crud-card update">
              <h3>✏️ UPDATE</h3>
              <p>Edit product details</p>
              <span>Click edit on any product</span>
            </div>
            <div className="crud-card delete">
              <h3>🗑️ DELETE</h3>
              <p>Remove products</p>
              <span>Click delete on any product</span>
            </div>
          </div>

          {/* Add/Edit Form */}
          {(showAddForm || editingProduct) && (
            <div className="form-overlay">
              <div className="product-form">
                <h2>{editingProduct ? '✏️ Edit Product' : '➕ Add New Product'}</h2>
                <form onSubmit={editingProduct ? handleUpdate : handleCreate}>
              <div className="form-row">
                <input
                  type="text"
                  name="name"
                  placeholder="Product Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
                <input
                  type="number"
                  name="price"
                  placeholder="Price in ₹ (Indian Rupees)"
                  step="0.01"
                  value={formData.price}
                  onChange={handleInputChange}
                  required
                  min="0"
                />
              </div>
              
              <textarea
                name="description"
                placeholder="Product Description"
                value={formData.description}
                onChange={handleInputChange}
                rows="3"
                required
              />
              
              <div className="form-row">
                <select
                  name="category_id"
                  value={formData.category_id}
                  onChange={handleInputChange}
                  required
                  style={{ 
                    padding: '10px', 
                    border: '1px solid #ddd', 
                    borderRadius: '5px',
                    background: 'white',
                    color: '#333'
                  }}
                >
                  <option value="" disabled>Please select a category</option>
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id.toString()}>{cat.name}</option>
                  ))}
                </select>
                
                <select
                  name="difficulty_level"
                  value={formData.difficulty_level}
                  onChange={handleInputChange}
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>
              
              <div className="form-row">
                <input
                  type="text"
                  name="pattern_type"
                  placeholder="Pattern Type (e.g., Blanket, Toy)"
                  value={formData.pattern_type}
                  onChange={handleInputChange}
                />
                <input
                  type="number"
                  name="stock_quantity"
                  placeholder="Stock Quantity"
                  value={formData.stock_quantity}
                  onChange={handleInputChange}
                  min="0"
                />
              </div>
              
              <input
                type="text"
                name="materials_needed"
                placeholder="Materials Needed"
                value={formData.materials_needed}
                onChange={handleInputChange}
              />
              
              <input
                type="text"
                name="image_url"
                placeholder="Image URL (e.g., /images/products/c1.jpg)"
                value={formData.image_url}
                onChange={handleInputChange}
              />
              
              <div className="form-actions">
                <button type="submit" className="btn-primary">
                  {editingProduct ? '💾 Update Product' : '➕ Add Product'}
                </button>
                <button 
                  type="button" 
                  className="btn-secondary"
                  onClick={() => {
                    setShowAddForm(false);
                    setEditingProduct(null);
                    resetForm();
                  }}
                >
                  ❌ Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
          )}

          {/* Products Table */}
          <div className="products-section">
          <div className="section-header">
            <h2>📦 Products ({products.length})</h2>
            <button 
              className="btn-add"
              onClick={() => setShowAddForm(true)}
            >
              ➕ Add Product
            </button>
          </div>

          <div className="table-container">
            <table className="products-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Price (₹)</th>
                  <th>Category</th>
                  <th>Difficulty</th>
                  <th>Type</th>
                  <th>Stock</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map(product => (
                  <tr key={product.id}>
                    <td>{product.id}</td>
                    <td>
                      {product.image_url ? (
                        <img 
                          src={product.image_url} 
                          alt={product.name}
                          style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '5px' }}
                        />
                      ) : (
                        <div style={{ width: '50px', height: '50px', background: '#eee', borderRadius: '5px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px' }}>No Image</div>
                      )}
                    </td>
                    <td>{product.name}</td>
                    <td>₹{product.price}</td>
                    <td>
                      <span className="category-badge">
                        {getCategoryName(product.category_id)}
                      </span>
                    </td>
                    <td>
                      <span className={`difficulty ${product.difficulty_level?.toLowerCase()}`}>
                        {product.difficulty_level}
                      </span>
                    </td>
                    <td>{product.pattern_type}</td>
                    <td>{product.stock_quantity}</td>
                    <td>
                      <div className="action-buttons">
                        <button 
                          className="btn-edit"
                          onClick={() => handleEdit(product)}
                        >
                          ✏️ Edit
                        </button>
                        <button 
                          className="btn-delete"
                          onClick={() => handleDelete(product.id)}
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          </div>
        </>
      )}

      {/* Custom Orders Tab Content */}
      {activeTab === 'custom-orders' && (
        <CustomOrdersSection 
          customOrders={displayOrders} 
          sendQuote={sendQuote}
          reloadOrders={reloadOrders}
        />
      )}

      {/* Confirmed Orders Tab Content */}
      {activeTab === 'confirmed-orders' && (
        <ConfirmedOrdersSection 
          confirmedOrders={displayOrders.filter(order => order.status === 'confirmed')}
          markAsCompleted={markAsCompleted}
          markAsCancelled={markAsCancelled}
        />
      )}
    </div>
  );
};

export default AdminDashboard;