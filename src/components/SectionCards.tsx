import React from 'react';
import '../styles/components.css';

interface CardProps {
  title: string;
  description: string;
  imgSrc: string;
  link: string;
}

const SectionCards: React.FC<CardProps> = ({ title, description, imgSrc, link }) => {
  return (
    <div className="card">
      <img src={imgSrc} alt={title} />
      <h3>{title}</h3>
      <p>{description}</p>
      <a className="btn-secondary" href={link}>Learn More</a>
    </div>
  );
};

export default SectionCards;
