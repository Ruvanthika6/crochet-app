import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCustomOrders } from '../context/CustomOrderContext';
import '../styles/MyOrders.css';

const MyOrders = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { orders, confirmOrder } = useCustomOrders();
  const [myOrders, setMyOrders] = useState([]);

  useEffect(() => {
    if (!isAuthenticated) {
      alert('Please login to view your orders');
      navigate('/login');
      return;
    }

    // Filter orders for current user
    const userOrders = orders.filter(order => order.userId === user.id);
    setMyOrders(userOrders);
    console.log('User orders:', userOrders);
  }, [isAuthenticated, user, orders, navigate]);

  const handleConfirmOrder = (orderId) => {
    if (window.confirm('Confirm this order? You will proceed to checkout.')) {
      confirmOrder(orderId);
      alert('✅ Order confirmed! Redirecting to checkout...');
      // You can navigate to checkout here if needed
      setTimeout(() => {
        window.location.reload(); // Reload to show updated status
      }, 1000);
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: { label: '⏳ Pending Quote', class: 'status-pending', color: '#ffc107' },
      quoted: { label: '💰 Quote Received', class: 'status-quoted', color: '#17a2b8' },
      confirmed: { label: '✅ Confirmed', class: 'status-confirmed', color: '#28a745' },
      completed: { label: '🎉 Completed', class: 'status-completed', color: '#007bff' },
      cancelled: { label: '❌ Cancelled', class: 'status-cancelled', color: '#dc3545' }
    };
    return badges[status] || badges.pending;
  };

  return (
    <div className="my-orders-page">
      <div className="orders-header">
        <h1>🛍️ My Custom Orders</h1>
        <p>Track your custom order requests and quotes</p>
      </div>

      {myOrders.length === 0 ? (
        <div className="empty-orders">
          <div className="empty-icon">📭</div>
          <h2>No Orders Yet</h2>
          <p>You haven't placed any custom orders yet.</p>
          <button 
            className="btn-create-order"
            onClick={() => navigate('/customize')}
          >
            🎨 Create Custom Order
          </button>
        </div>
      ) : (
        <div className="orders-list">
          {myOrders.map(order => {
            const badge = getStatusBadge(order.status);
            return (
              <div key={order.id} className="order-item">
                <div className="order-header-section">
                  <div className="order-info">
                    <h3>Order #{order.id}</h3>
                    <span className={`status-badge ${badge.class}`}>
                      {badge.label}
                    </span>
                  </div>
                  <div className="order-date">
                    Submitted: {new Date(order.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </div>
                </div>

                <div className="order-details-section">
                  <div className="detail-column">
                    <div className="detail-item">
                      <strong>Product Type:</strong>
                      <span>{order.productType}</span>
                    </div>
                    <div className="detail-item">
                      <strong>Description:</strong>
                      <p className="description">{order.description}</p>
                    </div>
                    {order.preferredColors && (
                      <div className="detail-item">
                        <strong>Preferred Colors:</strong>
                        <span>{order.preferredColors}</span>
                      </div>
                    )}
                    {order.size && (
                      <div className="detail-item">
                        <strong>Size:</strong>
                        <span>{order.size}</span>
                      </div>
                    )}
                    <div className="detail-item">
                      <strong>Quantity:</strong>
                      <span>{order.quantity}</span>
                    </div>
                    {order.budget && (
                      <div className="detail-item">
                        <strong>Your Budget:</strong>
                        <span>₹{order.budget}</span>
                      </div>
                    )}
                    {order.deadline && (
                      <div className="detail-item">
                        <strong>Deadline:</strong>
                        <span>{new Date(order.deadline).toLocaleDateString()}</span>
                      </div>
                    )}
                  </div>

                  {order.imageData && (
                    <div className="detail-column">
                      <strong>Your Reference Image:</strong>
                      <img 
                        src={order.imageData} 
                        alt="Reference" 
                        className="reference-image"
                      />
                    </div>
                  )}
                </div>

                {/* Show Quote if Available */}
                {order.status === 'quoted' && order.quotedPrice && (
                  <div className="quote-section">
                    <div className="quote-header">
                      <h4>💰 Price Quote Received!</h4>
                      <p className="quote-date">
                        Quoted on: {new Date(order.quotedAt).toLocaleString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                    <div className="quote-price">
                      <span className="price-label">Our Price:</span>
                      <span className="price-amount">₹{order.quotedPrice}</span>
                    </div>
                    <div className="quote-actions">
                      <button 
                        className="btn-confirm"
                        onClick={() => handleConfirmOrder(order.id)}
                      >
                        ✅ Confirm Order
                      </button>
                      <button 
                        className="btn-contact"
                        onClick={() => navigate('/contact')}
                      >
                        📞 Contact Us
                      </button>
                    </div>
                  </div>
                )}

                {/* Show Pending Message */}
                {order.status === 'pending' && (
                  <div className="pending-section">
                    <p>⏳ Your order request is being reviewed. We'll send you a quote within 24-48 hours.</p>
                  </div>
                )}

                {/* Show Confirmed Message */}
                {order.status === 'confirmed' && (
                  <div className="confirmed-section">
                    <p>✅ Order confirmed! Our team will start working on your custom order.</p>
                    <p><strong>Price:</strong> ₹{order.quotedPrice}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
