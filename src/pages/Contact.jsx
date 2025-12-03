import React, { useState } from 'react';
import img3 from "../assets/img3.png";
import '../styles/Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    }, 3000);
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Get In <span className="highlight">Touch</span>
          </h1>
          <p className="hero-subtitle">
            We'd love to hear from you! Let's create something beautiful together
          </p>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="contact-main">
        <div className="contact-container">
          {/* Contact Info */}
          <div className="contact-info">
            <div className="info-card">
              <div className="info-icon">📧</div>
              <h3>Email Us</h3>
              <p>crochetshop@example.com</p>
              <a href="mailto:crochetshop@example.com" className="info-link">
                Send Email →
              </a>
            </div>

            <div className="info-card">
              <div className="info-icon">📱</div>
              <h3>Call Us</h3>
              <p>+91 98765 43210</p>
              <a href="tel:+919876543210" className="info-link">
                Call Now →
              </a>
            </div>

            <div className="info-card">
              <div className="info-icon">📍</div>
              <h3>Visit Us</h3>
              <p>123 Crochet Lane</p>
              <p>Mumbai, India 400001</p>
            </div>

            <div className="info-card">
              <div className="info-icon">🕐</div>
              <h3>Working Hours</h3>
              <p>Monday - Saturday</p>
              <p>9:00 AM - 6:00 PM</p>
            </div>

            <div className="contact-image">
              <img src={img3} alt="Contact us" />
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-section">
            <h2 className="form-title">Send Us a Message</h2>
            <p className="form-subtitle">
              Fill out the form below and we'll get back to you as soon as possible
            </p>

            {submitted && (
              <div className="success-message">
                <div className="success-icon">✓</div>
                <p>Thank you! Your message has been sent successfully.</p>
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
                <div className="form-group">
                  <label>Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What is this about?"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Your Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us what you're looking for..."
                  rows="6"
                  required
                />
              </div>

              <button type="submit" className="submit-button">
                Send Message 📨
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="contact-social">
        <h2>Connect With Us</h2>
        <p>Follow us on social media for updates and inspiration</p>
        <div className="social-links">
          <a href="#" className="social-link facebook">
            <span className="social-icon">📘</span>
            <span>Facebook</span>
          </a>
          <a href="#" className="social-link instagram">
            <span className="social-icon">📷</span>
            <span>Instagram</span>
          </a>
          <a href="#" className="social-link pinterest">
            <span className="social-icon">📌</span>
            <span>Pinterest</span>
          </a>
          <a href="#" className="social-link whatsapp">
            <span className="social-icon">💬</span>
            <span>WhatsApp</span>
          </a>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="contact-faq">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-grid">
          <div className="faq-item">
            <h3>🚚 Do you ship nationwide?</h3>
            <p>Yes! We ship to all locations across India with fast and secure delivery.</p>
          </div>
          <div className="faq-item">
            <h3>💳 What payment methods do you accept?</h3>
            <p>We accept cards, UPI, net banking, and cash on delivery.</p>
          </div>
          <div className="faq-item">
            <h3>🔄 What is your return policy?</h3>
            <p>We offer easy returns within 7 days of delivery if you're not satisfied.</p>
          </div>
          <div className="faq-item">
            <h3>🎨 Do you take custom orders?</h3>
            <p>Yes! Contact us with your requirements and we'll create something special for you.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
