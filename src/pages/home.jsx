import img1 from "../assets/img1.png";
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useEffect } from 'react';
import '../styles/Home.css';

export default function Home() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Crochet Crafts</h1>
          <p>Handmade with love ❤️ – Discover the art of crochet with our beautiful patterns, tutorials, and premium supplies</p>
          <div className="hero-buttons">
            <button className="cta-button primary" onClick={() => navigate('/products')}>
              🧶 Explore Patterns
            </button>
            <button className="cta-button secondary" onClick={() => navigate('/customize')}>
              🎨 Customize Your Order
            </button>
          </div>
        </div>
        <div className="hero-image">
          <img
            src={img1}
            alt="Beautiful crochet sample"
            className="showcase-image"
          />
        </div>
      </section>

      <section className="featured-section">
        <h2>Featured Collections</h2>
        <div className="featured-grid">
          <div className="featured-card">
            <div className="card-icon">🧥</div>
            <h3>Cozy Sweaters</h3>
            <p>Warm and stylish sweater patterns for all seasons</p>
          </div>
          <div className="featured-card">
            <div className="card-icon">🧸</div>
            <h3>Amigurumi</h3>
            <p>Adorable crochet toys and characters</p>
          </div>
          <div className="featured-card">
            <div className="card-icon">🏠</div>
            <h3>Home Decor</h3>
            <p>Beautiful pieces to enhance your living space</p>
          </div>
        </div>
      </section>

      <section className="latest-patterns">
        <h2>Latest Patterns</h2>
        <div className="pattern-grid">
          <div className="pattern-card">
            <div className="pattern-image gradient-1"></div>
            <div className="pattern-info">
              <h3>Summer Lace Shawl</h3>
              <p>Light and elegant design perfect for warm evenings</p>
              <span className="difficulty beginner">Beginner</span>
            </div>
          </div>
          <div className="pattern-card">
            <div className="pattern-image gradient-2"></div>
            <div className="pattern-info">
              <h3>Cozy Afghan Blanket</h3>
              <p>Traditional granny square design in modern colors</p>
              <span className="difficulty intermediate">Intermediate</span>
            </div>
          </div>
          <div className="pattern-card">
            <div className="pattern-image gradient-3"></div>
            <div className="pattern-info">
              <h3>Baby Cardigan Set</h3>
              <p>Adorable cardigan with matching hat and booties</p>
              <span className="difficulty advanced">Advanced</span>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonials">
        <h2>What Our Crafters Say</h2>
        <div className="testimonial-grid">
          <div className="testimonial">
            <p>"The patterns are so clear and easy to follow. I've made three blankets already!"</p>
            <cite>- Sarah M.</cite>
          </div>
          <div className="testimonial">
            <p>"Beautiful designs and excellent customer service. Highly recommended!"</p>
            <cite>- Emma K.</cite>
          </div>
        </div>
      </section>
    </div>
  );
}
