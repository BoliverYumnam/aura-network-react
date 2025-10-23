import React from 'react';

const WorkWithMe: React.FC = () => {
  return (
    <main>
      <section className="work-hero">
              <br></br>
      <br></br>
      <br></br>
        <div className="container">
          <h1>Work With Me</h1>
          <p>
            Collaborate directly with The Aura Network to accelerate your growth. 
            Whether you are a brand, creator, or entrepreneur, we offer personalized mentorship, business guidance, and strategic consulting.
          </p>
            <a
                className="btn-primary"
                href="https://mail.google.com/mail/?view=cm&fs=1&to=auranetwork700@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                >
                Get in Touch
            </a>

        </div>
      </section>

      <section className="contact-info">
        <div className="container">
          <h2>Contact Information</h2>
          <p>Email: auranetwork700@gmail.com</p>
          <p>Whatsapp: +91 8413 927 852</p>
          <p>Location: India</p>
        </div>
      </section>
    </main>
  );
};

export default WorkWithMe;
