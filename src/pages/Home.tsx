import React from 'react';
import HeroSection from '../components/HeroSection';
import SectionCards from '../components/SectionCards';
import '../styles/style.css';
import '../styles/components.css';
import '../styles/responsive.css';
// ✅ Import your images from assets
import auraMomento from '../assets/aura.momento.jpg';
import growthFocus from '../assets/growth_focus_.png';
import hustleWill from '../assets/hustle_will_.png';
import instaincomeLab from '../assets/instaincome.lab.png';


const Home: React.FC = () => {
        const features = [
    {
      img: auraMomento,
      id: "auramomento",
      title: "Aura Momento",
      badge: "Business Growth",
      desc: "Dive into business strategies, personal growth insights, and mentorship programs crafted for modern creators and entrepreneurs. Learn to scale your brand efficiently.",
      points: ["Actionable growth strategies", "Exclusive creator interviews", "Interactive learning modules"],
      link: "/learn"
    },
    {
      img: growthFocus,
      title: "Growth Focus",
      id:"growthfocus",
      badge: "Success Mindset",
      desc: "Develop a success-driven mindset with expert-led content, tactical insights, and tools to achieve exponential growth in business and personal life.",
      points: ["Proven scaling frameworks", "Weekly live sessions", "Community challenges & workshops"],
      link: "/learn"
    },
    {
      img: hustleWill,
      title: "Hustler & Will",
      id: "hustlewill",
      badge: "Entrepreneurship",
      desc: "Get actionable tips, step-by-step guidance, and inspiration to launch, manage, and grow your entrepreneurial ventures like a seasoned hustler.",
      points: ["Startup blueprints", "Revenue optimization hacks", "Networking & mentorship"],
      link: "/learn"
    },
    {
      img: instaincomeLab,
      title: "Instaincome Lab",
      badge: "Instagram Growth",
      id:"instaincomelab",
      desc: "Master Instagram growth, monetization, and content strategies. Transform your social presence into a high-value revenue stream with tested methods.",
      points: ["Follower growth strategies", "Monetization models", "Content & engagement hacks"],
      link: "/learn"
    },
  ];
  return (
    <div className="home-wrapper">
      {/* HERO */}
      <section id="hero">
        <HeroSection
          headline="Welcome to Aura Network"
          tagline="Empowering Creators, Entrepreneurs & Brands Globally"
          ctaText="Explore Now"
          ctaLink="#features"
        />
      </section>

    {/* brands in lite SECTION */}
    {/* <section id="features" className="brands-cards cards-section">
    <div className="brands-row">
        <SectionCards
        title="Aura Momento"
        description="Business & personal growth insights."
        imgSrc="/assets/images/auramomento.jpeg"
        link="/brands#auramomento"
        />
        <SectionCards
        title="Growth Focus"
        description="Success mindset and strategies."
        imgSrc="/assets/images/growthfocus.jpeg"
        link="/brands#growthfocus"
        />
        <SectionCards
        title="Hustler & Will"
        description="Hustle tips and entrepreneur insights."
        imgSrc="/assets/images/hustlewill.jpeg"
        link="/brands#hustlewill"
        />
        <SectionCards
        title="Instaincome Lab"
        description="Instagram growth and monetization strategies."
        imgSrc="/assets/images/instaincomelab.jpeg"
        link="/brands#instaincomelab"
        />
    </div>
    </section> */}
    <main>
      <section className="brands-hero">
        <div className="container">
          <br /><br /><br />
          <h1>Our Brands</h1>
          <p>We manage multiple high-impact brands aimed at business growth and personal development.</p>
        </div>
      </section>

      <section id="features" className="features-section container">
        <h2 className="section-title gradient-text animate-gradient">Our Platforms</h2>
        <p className="section-subtitle">
          Explore the Aura Network suite: brands designed to scale creators, enhance skills, and deliver unmatched value.
        </p>

        <div className="features-list">
          {features.map((feature, index) => (
            <div
              key={index}
              id={feature.id} // important: add id here for scrolling
              className={`feature-row interactive-card ${index % 2 !== 0 ? "row-reverse" : ""}`}
            >
              <div className="feature-info">
                <h3>{feature.title}</h3>
                <span className="badge gradient-badge">{feature.badge}</span>
                <p>{feature.desc}</p>
                <ul className="feature-points">
                  {feature.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
                <a href={feature.link} className="btn-secondary interactive-btn">
                  Learn from {feature.title}
                </a>
              </div>

              <div className="feature-image">
                <img src={feature.img} alt={feature.title} />
                <div className="img-overlay"></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>




    {/* COMMUNITY / STATS */}
    <section id="community" className="community-section">
    <div className="container community-grid">
        <div className="community-card">
        <h3 className="stat-number">6,988+</h3>
        <p>Instagram Followers</p>
        </div>
        <div className="community-card">
        <h3 className="stat-number">4</h3>
        <p>Active Brands</p>
        </div>
        <div className="community-card">
        <h3 className="stat-number">50+</h3>
        <p>Courses & Insights</p>
        </div>
        <div className="community-card">
        <h3 className="stat-number">100%</h3>
        <p>Creator Satisfaction</p>
        </div>
    </div>
    </section>


      {/* ONBOARDING / HOW IT WORKS */}
      <section id="onboarding" className="onboarding-section container">
        <h2 className="section-title">How Aura Network Works</h2>
        <div className="onboarding-steps">
          <div className="step-card">
            <span className="step-number">1</span>
            <h3>Discover</h3>
            <p>Explore our brands and select the platform that fits your growth journey.</p>
          </div>
          <div className="step-card">
            <span className="step-number">2</span>
            <h3>Engage</h3>
            <p>Interact with content, learn strategies, and implement growth techniques.</p>
          </div>
          <div className="step-card">
            <span className="step-number">3</span>
            <h3>Scale</h3>
            <p>Grow your brand, audience, and business using our proven insights.</p>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials-section">
        <div className="container">
          <h2 className="section-title">Creators Who Trust Us</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <p>"Aura Momento transformed the way I build my Instagram presence!"</p>
              <strong>- Alex R.</strong>
            </div>
            <div className="testimonial-card">
              <p>"Growth Focus gave me clarity on scaling my business strategy."</p>
              <strong>- Priya S.</strong>
            </div>
            <div className="testimonial-card">
              <p>"Hustler & Will inspired me to launch my first startup with confidence."</p>
              <strong>- John D.</strong>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="cta-section">
        <div className="cta-container">
          <h2>Ready to Join Aura Network?</h2>
          <p>Be part of a community that grows creators, entrepreneurs, and brands globally.</p>
          <a href="/work-with-me" className="btn-primary">
            Get Started
          </a>
        </div>
      </section>
    </div>
  );
};

export default Home;
