import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCustomOrders } from '../context/CustomOrderContext';
import '../styles/Customize.css';

const Customize = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { createCustomOrder } = useCustomOrders();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      alert('Please login to create a custom order');
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  const [formData, setFormData] = useState({
    productType: '',
    description: '',
    preferredColors: '',
    size: '',
    quantity: 1,
    budget: '',
    deadline: '',
    imageFile: null,
    imagePreview: null
  });

  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        setErrors(prev => ({ ...prev, image: 'Image size must be less than 5MB' }));
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          imageFile: file,
          imagePreview: reader.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.productType.trim()) {
      newErrors.productType = 'Please specify what you want';
    }

    if (!formData.description.trim() || formData.description.length < 20) {
      newErrors.description = 'Please provide a detailed description (min 20 characters)';
    }

    if (formData.quantity < 1) {
      newErrors.quantity = 'Quantity must be at least 1';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      alert('Please login to submit a custom order');
      navigate('/login');
      return;
    }

    if (!validateForm()) {
      return;
    }

    const orderData = {
      userId: user.id,
      userEmail: user.email,
      userName: user.fullName,
      userPhone: user.phone,
      ...formData,
      imageData: formData.imagePreview
    };

    console.log('Submitting order data:', orderData);
    const createdOrder = createCustomOrder(orderData);
    console.log('Order created:', createdOrder);
    
    // Verify it was saved
    const savedOrders = JSON.parse(localStorage.getItem('crochet_custom_orders') || '[]');
    console.log('All saved orders:', savedOrders);
    
    setSubmitted(true);

    setTimeout(() => {
      navigate('/');
    }, 3000);
  };

  if (submitted) {
    return (
      <div className="customize-page">
        <div className="success-container">
          <div className="success-icon">✓</div>
          <h1>Order Request Submitted!</h1>
          <p>Thank you for your custom order request. Our team will review it and send you a quote within 24-48 hours.</p>
          <p>You'll receive an email at <strong>{user?.email}</strong> with the pricing details.</p>
          <button onClick={() => navigate('/')} className="btn-home">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="customize-page">
      <div className="customize-header">
        <h1>🎨 Customize Your Crochet Product</h1>
        <p>Tell us what you're dreaming of, and we'll bring it to life!</p>
      </div>

      <div className="customize-container">
        <div className="info-section">
          <div className="info-card">
            <div className="info-icon">💡</div>
            <h3>How It Works</h3>
            <ol>
              <li>Fill out the form with your requirements</li>
              <li>Upload a photo or sketch (optional)</li>
              <li>Submit your request</li>
              <li>We'll send you a custom quote</li>
              <li>Confirm and we start creating!</li>
            </ol>
          </div>

          <div className="info-card">
            <div className="info-icon">⏱️</div>
            <h3>Turnaround Time</h3>
            <p>Most custom orders take 7-14 days to complete after confirmation.</p>
          </div>

          <div className="info-card">
            <div className="info-icon">💰</div>
            <h3>Pricing</h3>
            <p>Custom pricing based on complexity, size, and materials. We'll send you a detailed quote!</p>
          </div>
        </div>

        <div className="form-section">
          <form onSubmit={handleSubmit} className="customize-form">
            <div className="form-group">
              <label>What would you like us to create? *</label>
              <input
                type="text"
                name="productType"
                value={formData.productType}
                onChange={handleChange}
                placeholder="e.g., Baby blanket, Sweater, Amigurumi character..."
                className={errors.productType ? 'error' : ''}
              />
              {errors.productType && <span className="error-message">{errors.productType}</span>}
            </div>

            <div className="form-group">
              <label>Detailed Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your vision in detail... colors, patterns, style, special features, etc."
                rows="6"
                className={errors.description ? 'error' : ''}
              />
              <small>{formData.description.length} characters (minimum 20)</small>
              {errors.description && <span className="error-message">{errors.description}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Preferred Colors</label>
                <input
                  type="text"
                  name="preferredColors"
                  value={formData.preferredColors}
                  onChange={handleChange}
                  placeholder="e.g., Pink and white, Pastel rainbow..."
                />
              </div>

              <div className="form-group">
                <label>Size</label>
                <input
                  type="text"
                  name="size"
                  value={formData.size}
                  onChange={handleChange}
                  placeholder="e.g., Small, Medium, 50x60 inches..."
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Quantity</label>
                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  min="1"
                  className={errors.quantity ? 'error' : ''}
                />
                {errors.quantity && <span className="error-message">{errors.quantity}</span>}
              </div>

              <div className="form-group">
                <label>Estimated Budget (₹)</label>
                <input
                  type="text"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  placeholder="Your budget range (optional)"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Preferred Deadline</label>
              <input
                type="date"
                name="deadline"
                value={formData.deadline}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            <div className="form-group">
              <label>Upload Image or Sketch (Optional)</label>
              <div className="file-upload-area">
                <input
                  type="file"
                  id="imageUpload"
                  accept="image/*"
                  onChange={handleImageChange}
                  style={{ display: 'none' }}
                />
                <label htmlFor="imageUpload" className="file-upload-label">
                  {formData.imagePreview ? (
                    <div className="image-preview">
                      <img src={formData.imagePreview} alt="Preview" />
                      <p>Click to change image</p>
                    </div>
                  ) : (
                    <>
                      <div className="upload-icon">📷</div>
                      <p>Click to upload an image</p>
                      <small>PNG, JPG up to 5MB</small>
                    </>
                  )}
                </label>
              </div>
              {errors.image && <span className="error-message">{errors.image}</span>}
            </div>

            <div className="user-info-display">
              <h3>📋 Your Contact Information</h3>
              {isAuthenticated ? (
                <div className="user-details">
                  <p><strong>Name:</strong> {user.fullName}</p>
                  <p><strong>Email:</strong> {user.email}</p>
                  <p><strong>Phone:</strong> {user.phone}</p>
                </div>
              ) : (
                <p className="login-prompt">
                  Please <button type="button" onClick={() => navigate('/login')} className="link-btn">login</button> to submit your custom order
                </p>
              )}
            </div>

            <button type="submit" className="btn-submit" disabled={!isAuthenticated}>
              {isAuthenticated ? 'Submit Custom Order Request' : 'Login to Submit'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Customize;
