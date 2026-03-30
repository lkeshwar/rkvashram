import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Hero.css';

interface HeroItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

const API_BASE_URL = 'http://localhost:8000';

const Hero = () => {
  const navigate = useNavigate();
  const [heroes, setHeroes] = useState<HeroItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/heroes`)
      .then(response => response.json())
      .then(data => {
        setHeroes(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching heroes:', error);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="hero-loading">Loading...</div>;

  return (
    <section className="hero-container">
      <div className="hero-quote-section">
        <div className="quote-content">
          <p className="main-quote">"Everything Is Easy When You Are Busy, But Nothing Is Easy When You Are Lazy"</p>
          <span className="quote-author">Swami Vivekananda</span>
        </div>
      </div>
      <div className="hero-grid">
        {heroes.map((item) => (
          <div key={item.id} className="hero-card">
            <div className="card-image-wrapper">
              <img 
                src={`${API_BASE_URL}${item.image}`} 
                alt={item.title} 
                className="hero-img" 
              />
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