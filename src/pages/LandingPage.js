import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
  return (
    <div className="landing-page">
      {/* Hero Section with Wave Background */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="decorative-circle circle-1"></div>
            <h1>TicketMaster Pro</h1>
            <p className="hero-description">
              Streamline your support process with our powerful ticket management system. 
              Track, resolve, and analyze customer issues efficiently.
            </p>
            <div className="hero-buttons">
              <Link to="/auth/login" className="btn btn-secondary">Login</Link>
              <Link to="/auth/signup" className="btn btn-primary">Get Started</Link>
            </div>
          </div>
        </div>
        <div className="wave-background"></div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2>Why Choose TicketMaster Pro?</h2>
          <div className="features-grid">
            <div className="feature-box">
              <div className="feature-icon">🚀</div>
              <h3>Lightning Fast</h3>
              <p>Process tickets quickly with our intuitive interface</p>
            </div>
            <div className="feature-box">
              <div className="feature-icon">🔒</div>
              <h3>Secure & Reliable</h3>
              <p>Your data is protected with enterprise-grade security</p>
            </div>
            <div className="feature-box">
              <div className="feature-icon">📊</div>
              <h3>Smart Analytics</h3>
              <p>Gain insights with detailed reporting and analytics</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="decorative-circle circle-2"></div>
          <p>&copy; 2025 TicketMaster Pro. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;