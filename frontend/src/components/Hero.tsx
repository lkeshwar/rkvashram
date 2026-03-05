import React, { useState, useEffect } from 'react';
import './Hero.css';
import temple1 from '../assets/temple1.jpeg';
import temple2 from '../assets/temple2.jpeg';
import temple3 from '../assets/temple3.jpeg';

const Hero: React.FC = () => {
  const images = [temple1, temple2, temple3];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 6000); // 6 seconds is the "sweet spot" for hero sliders

    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section className="hero-slider">
      {images.map((img, index) => (
        <div
          key={index}
          className={`slide ${index === currentIndex ? 'active' : ''}`}
          style={{ backgroundImage: `url(${img})` }}
        >
          {/* The CSS now handles the full-width logic */}
        </div>
      ))}
    </section>
  );
};

export default Hero;