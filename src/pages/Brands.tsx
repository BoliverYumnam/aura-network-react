import React from 'react';
import SectionCards from '../components/SectionCards';
import { useLocation } from 'react-router-dom';

// ✅ Import your images from assets
import auraMomento from '../assets/aura.momento.jpg';
import growthFocus from '../assets/growth_focus_.png';
import hustleWill from '../assets/hustle_will_.png';
import instaincomeLab from '../assets/instaincome.lab.png';


const Brands: React.FC = () => {
  const location = useLocation();

    const features = [
    {
      img: auraMomento,
      id: "auramomento",
      title: "Aura Momento",
      badge: "Business Growth",
      desc: "Dive into business strategies, personal growth insights, and mentorship programs crafted for modern creators and entrepreneurs. Learn to scale your brand efficiently.",
      points: ["Actionable growth strategies", "Exclusive creator interviews", "Interactive learning modules"],
      link: "https://www.instagram.com/aura.momento"
    },
    {
      img: growthFocus,
      title: "Growth Focus",
      id:"growthfocus",
      badge: "Success Mindset",
      desc: "Develop a success-driven mindset with expert-led content, tactical insights, and tools to achieve exponential growth in business and personal life.",
      points: ["Proven scaling frameworks", "Weekly live sessions", "Community challenges & workshops"],
      link: "https://www.instagram.com/growth_focus_"
    },
    {
      img: hustleWill,
      title: "Hustler & Will",
      id: "hustlewill",
      badge: "Entrepreneurship",
      desc: "Get actionable tips, step-by-step guidance, and inspiration to launch, manage, and grow your entrepreneurial ventures like a seasoned hustler.",
      points: ["Startup blueprints", "Revenue optimization hacks", "Networking & mentorship"],
      link: "https://www.instagram.com/hustle_will_"
    },
    {
      img: instaincomeLab,
      title: "Instaincome Lab",
      badge: "Instagram Growth",
      id:"instaincomelab",
      desc: "Master Instagram growth, monetization, and content strategies. Transform your social presence into a high-value revenue stream with tested methods.",
      points: ["Follower growth strategies", "Monetization models", "Content & engagement hacks"],
      link: "https://www.instagram.com/instaincome.lab"
    },
  ];




//   useEffect(() => {
//     if (location.hash) {
//       const id = location.hash.replace('#', '');
//       const element = document.getElementById(id);
//       if (element) {
//         // scroll slightly above so header doesn't cover section
//         const yOffset = -80; // adjust based on fixed header height if any
//         const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
//         window.scrollTo({ top: y, behavior: 'smooth' });
//       }
//     }
//   }, [location]);

  return (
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
                <a target="_blank"
                rel="noopener noreferrer" // security best practice
                href={feature.link} 
                className="btn-secondary interactive-btn">
                  Explore {feature.title}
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
  );
};

export default Brands;
