import React from 'react';
import SectionCards from '../components/SectionCards';
import '../styles/about.css';

const About: React.FC = () => {
  return (
    <main className="about-page">
      {/* HERO SECTION */}
      <section className="about-hero">
        <div className="container hero-container">
          <h1 className="hero-title">About The Aura Network</h1>
          <p className="hero-subtitle">
            We empower creators, entrepreneurs, and business leaders with insights, mentorship, 
            and actionable strategies. Our mission is to create a thriving ecosystem for growth 
            and personal mastery.
          </p>
        </div>
      </section>

      {/* SECTIONS WITH CARDS */}
      <section className="about-sections cards-section">
        <div className="container cards-container">
          <SectionCards
            title="Our Vision"
            description="To be the world's leading platform for personal growth and business success."
            imgSrc="/assets/images/hero.jpg"
            link="/learn"
          />
          <SectionCards
            title="Our Mission"
            description="Providing actionable insights, courses, and community support for creators."
            imgSrc="/assets/images/hero.jpg"
            link="/learn"
          />
          <SectionCards
            title="Our Values"
            description="Integrity, Excellence, Innovation, and Community."
            imgSrc="/assets/images/hero.jpg"
            link="/learn"
          />
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="about-cta">
        <div className="container cta-container">
          <h2>Join The Aura Network</h2>
          <p>Connect with like-minded creators and elevate your growth journey today.</p>
          <a href="/signup" className="cta-button">Get Started</a>
        </div>
      </section>
    </main>
  );
};

export default About;
