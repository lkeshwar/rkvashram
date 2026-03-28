import { useNavigate } from 'react-router-dom';
import { heroData } from '../constants/Hero';
import './Hero.css';

const Hero = () => {
  const navigate = useNavigate();

  // Only display the Holy Trio (First 3 items) in the Hero grid
  const mainFigures = heroData.slice(0, 3);

  return (
    <section className="hero-container">
      <div className="hero-quote-section">
        <div className="quote-content">
          <p className="main-quote">"Everything Is Easy When You Are Busy, But Nothing Is Easy When You Are Lazy"</p>
          <span className="quote-author">Swami Vivekananda</span>
        </div>
      </div>
      <div className="hero-grid">
        {mainFigures.map((item) => (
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