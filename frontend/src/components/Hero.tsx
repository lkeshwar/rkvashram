import React from 'react';
import { useNavigate } from 'react-router-dom';
import { heroData } from '../constants/Hero';
import './Hero.css';

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="hero-container">
      <div className="hero-grid">
        {heroData.map((item) => (
          <div key={item.id} className="hero-card">
            <div
              className="card-image"
              style={{ backgroundImage: `url(${item.image})` }}
            ></div>

            <div className="card-content">
              <p className="subtitle">{item.subtitle}</p>
              <h3>{item.title}</h3>
              <p>{item.description}</p>

              <button
                className="learn-more-btn"
                onClick={() => navigate(`/biography/${item.id}`)}
              >
                Learn More
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;