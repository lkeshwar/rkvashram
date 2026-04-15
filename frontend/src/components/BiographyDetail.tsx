import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchHeroDetail } from '../services/api';
import './BiographyDetail.css';

const BiographyDetail = () => {
  const { id } = useParams();
  const [person, setPerson] = useState<any>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!id) return;
    fetchHeroDetail(id)
      .then(setPerson)
      .catch(() => setError(true));
  }, [id]);

  if (error) return <div className="detail-container">Person not found</div>;
  if (!person) return <div className="detail-container">Loading...</div>;

  const hasHighlights = person.lifeDates || person.birthPlace;

  return (
    <div className="detail-container">
      <div className="detail-wrapper">
        <div className="detail-layout">
          <div className="detail-image-section">
            <img src={person.image} alt={person.title} className="main-bio-img" />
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
              {person.paragraphs?.map((para: string, index: number) => (
                <p key={index}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BiographyDetail;
