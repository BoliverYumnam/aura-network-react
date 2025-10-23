import React from 'react';
import SectionCards from '../components/SectionCards';

const Learn: React.FC = () => {
  return (
    <main>
      <section className="learn-hero">
       
      <br></br>
      <br></br>
      <br></br>
        <div className="container">
          <h1>Learn & Grow</h1>
          <p>
            Access curated courses, resources, and tools designed for creators and entrepreneurs to accelerate growth and mastery.
          </p>
        </div>
      </section>

      <section className="learn-courses cards-section">
        <SectionCards
          title="Business Mastery"
          description="Learn key strategies to scale your business successfully."
          imgSrc="/assets/images/hero.jpg"
          link="/work-with-me"
        />
        <SectionCards
          title="Personal Growth"
          description="Develop habits, mindset, and skills to achieve your goals."
          imgSrc="/assets/images/hero.jpg"
          link="/work-with-me"
        />
        <SectionCards
          title="Social Media Strategies"
          description="Grow your brand and monetize on Instagram, YouTube, and more."
          imgSrc="/assets/images/hero.jpg"
          link="/work-with-me"
        />
      </section>
    </main>
  );
};

export default Learn;
