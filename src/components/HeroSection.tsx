import React from 'react';
import '../styles/components.css';

const HeroSection: React.FC = () => {
  return (
    <section className="hero-section no-image-hero">
      {/* Background shapes */}
      <div className="hero-shapes">
        <span className="shape shape1"></span>
        <span className="shape shape2"></span>
        <span className="shape shape3"></span>
      </div>

      {/* Hero Content */}
      <div className="hero-content">
        <h1 className="hero-headline">
          Welcome to <span className="gradient-text">Aura Network</span>
        </h1>
        <p className="hero-tagline">
          Empowering creators, entrepreneurs, and brands globally with insights, growth strategies, and a thriving community.
        </p>
        <a href="#features" className="btn-primary hero-cta">
          Explore Now
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
