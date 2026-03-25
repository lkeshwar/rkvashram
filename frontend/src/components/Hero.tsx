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
            <div className="card-image-wrapper">
              <img src={item.image} alt={item.title} className="hero-img" />
            </div>

            <div className="card-content">
              <div className="text-section">
                <p className="subtitle">{item.subtitle}</p>
                <h3>{item.title}</h3>
                <p className="hero-desc">{item.description}</p>
              </div>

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