import { Link } from 'react-router-dom';
import './Pages.css';

const Home = () => {
  return (
    <div className="home-page">
      <section className="hero">
        <h1>Welcome to ShopNest</h1>
        <p>
          Discover quality products at unbeatable prices. Everything you need,
          all in one place.
        </p>
        <Link to="/products" className="cta-btn">
          Shop Now →
        </Link>
      </section>

      <section className="features">
        <div className="feature-card">
          <span className="feature-icon">🚚</span>
          <h3>Fast Delivery</h3>
          <p>Get your order delivered quickly and safely.</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">💳</span>
          <h3>Secure Payments</h3>
          <p>All transactions are encrypted and secure.</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">⭐</span>
          <h3>Top Quality</h3>
          <p>Curated products with verified ratings.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;