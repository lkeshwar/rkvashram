import React from 'react';
import { useParams } from 'react-router-dom';
import { heroData } from '../constants/Hero'; 
import './BiographyDetail.css';

const BiographyDetail = () => {
  const { id } = useParams();
  
  const person = heroData.find((p) => p.id === id);

  if (!person) {
    return <div className="detail-container">Person not found</div>;
  }

  return (
    <div className="detail-container">
      <div className="detail-wrapper">
        <div className="detail-layout">
          <div className="detail-image-section">
            <img src={person.image} alt={person.title} className="main-bio-img" />
          </div>
          
          <div className="detail-info-section">
            <span className="detail-subtitle">{person.subtitle}</span>
            <h1>{person.title}</h1>
            <div className="divider"></div>
            <p className="description-lead">{person.description}</p>
            <p className="description-full">{person.moreInfo}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BiographyDetail;