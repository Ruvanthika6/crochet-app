import React from 'react';
import img2 from "../assets/img2.png";
import '../styles/About.css';

export default function About() {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="hero-content">
          <h1 className="hero-title">
            About <span className="highlight">Our Story</span>
          </h1>
          <p className="hero-subtitle">
            Crafting beauty, one stitch at a time
          </p>
        </div>
        <div className="hero-decoration">
          <span className="decoration-circle circle-1">🧶</span>
          <span className="decoration-circle circle-2">✨</span>
          <span className="decoration-circle circle-3">💝</span>
        </div>
      </section>

      {/* Story Section */}
      <section className="about-story">
        <div className="story-container">
          <div className="story-content">
            <h2 className="section-title">Our Passion for Crochet</h2>
            <p className="story-text">
              Welcome to our crochet world! We are passionate artisans dedicated to creating 
              beautiful, handmade crochet products that bring warmth and joy to your life. 
              Each piece is crafted with love, attention to detail, and premium quality materials.
            </p>
            <p className="story-text">
              Our journey began with a simple love for the craft and has grown into a 
              thriving community of crochet enthusiasts. We believe that every stitch tells 
              a story, and every product carries the warmth of handmade tradition.
            </p>
            <p className="story-text">
              From cozy blankets to adorable amigurumi, from elegant clothing to beautiful 
              home decor - we create pieces that are not just products, but treasured memories 
              waiting to be made.
            </p>
          </div>
          <div className="story-image">
            <img src={img2} alt="About crochet" className="about-img" />
            <div className="image-decoration"></div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="about-values">
        <h2 className="section-title">What We Stand For</h2>
        <div className="values-grid">
          <div className="value-card">
            <div className="value-icon">🎨</div>
            <h3>Creativity</h3>
            <p>Every design is unique and thoughtfully crafted with artistic vision</p>
          </div>
          <div className="value-card">
            <div className="value-icon">💖</div>
            <h3>Quality</h3>
            <p>Premium materials and meticulous attention to detail in every piece</p>
          </div>
          <div className="value-card">
            <div className="value-icon">🌟</div>
            <h3>Passion</h3>
            <p>Made with love and dedication by skilled artisan hands</p>
          </div>
          <div className="value-card">
            <div className="value-icon">🤝</div>
            <h3>Community</h3>
            <p>Building connections through the shared love of crochet</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="about-stats">
        <div className="stat-item">
          <div className="stat-number">500+</div>
          <div className="stat-label">Happy Customers</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">1000+</div>
          <div className="stat-label">Products Created</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">50+</div>
          <div className="stat-label">Unique Designs</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">5★</div>
          <div className="stat-label">Customer Rating</div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta">
        <h2>Ready to Start Your Crochet Journey?</h2>
        <p>Explore our beautiful collection and find your perfect piece</p>
        <button className="cta-button" onClick={() => window.location.href = '/products'}>
          Browse Products →
        </button>
      </section>
    </div>
  );
}
