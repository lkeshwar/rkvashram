import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import './BiographyDetail.css';

interface HeroDetail {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  paragraphs: string[];
  image: string;
  lifeDates?: string;
  birthPlace?: string;
}

const API_BASE_URL = ' https://feracious-lila-marshiest.ngrok-free.dev';

const BiographyDetail = () => {
  const { id } = useParams();
  const [person, setPerson] = useState<HeroDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/details/${id}`)
      .then(res => res.json())
      .then(data => {
        setPerson(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching bio details:', err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="detail-container">Loading...</div>;
  if (!person) return <div className="detail-container">Person not found</div>;

  const hasHighlights = person.lifeDates || person.birthPlace;

  return (
    <div className="detail-container">
      <div className="detail-wrapper">
        <div className="detail-layout">
          <div className="detail-image-section">
            <img 
              src={`${API_BASE_URL}${person.image}`} 
              alt={person.title} 
              className="main-bio-img" 
            />
            
            {hasHighlights && (
              <div className="bio-highlights">
                {person.lifeDates && (
                  <div className="highlight-item">
                    <span className="highlight-label">Life:</span>
                    <span className="highlight-value">{person.lifeDates}</span>
                  </div>
                )}
                {person.birthPlace && (
                  <div className="highlight-item">
                    <span className="highlight-label" style={{ minWidth: '40px' }}>Born:</span>
                    <span className="highlight-value">{person.birthPlace}</span>
                  </div>
                )}
              </div>
            )}
          </div>
          
          <div className="detail-info-section">
            <span className="detail-subtitle">{person.subtitle}</span>
            <h1>{person.title}</h1>
            <div className="divider"></div>
            <p className="description-lead">{person.description}</p>
            <div className="biography-content">
              {person.paragraphs.map((para, index) => (
                <p key={index} className="description-full">{para}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BiographyDetail;