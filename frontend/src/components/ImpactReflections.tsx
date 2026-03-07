// import React, { useState } from 'react';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import './ImpactReflections.css';

const ImpactReflections: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      text: "Through various youth and value education programmes, Ramakrishna Math and Ramakrishna Mission are transforming the younger generation while also supporting educational institutions...",
      author: "Fr. Dr. Praveen Martis",
      designation: "Vice Chancellor, St Aloysius (Deemed to be) University",
      image: "/assets/praveen.jpg"
    },
    {
      id: 2,
      text: "Wherever I go, I hear people praising the excellent work done by the Ashrama. I wholeheartedly compliment the Ramakrishna Mission for their remarkable achievement in noble service activities.",
      author: "Srimat Swami Gautamanandaji Maharaj",
      designation: "President, Ramakrishna Math & Mission, Belur Math",
      image: "/assets/swamiji.jpg"
    }
  ];

  return (
    <section className="impact-section">
      <div className="impact-header">
        <h2 className="impact-title">Impact Reflections</h2>
        <p className="impact-subtitle">What people say about us</p>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((item) => (
          <div className="testimonial-card" key={item.id}>
            <p className="testimonial-text">"{item.text}"</p>
            <div className="author-info">
              <img src={item.image} alt={item.author} className="author-img" />
              <div className="author-details">
                <h4 className="author-name">{item.author}</h4>
                <p className="author-desig">{item.designation}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="slider-controls">
        <button className="control-btn"><FaArrowLeft /></button>
        <button className="control-btn"><FaArrowRight /></button>
      </div>
    </section>
  );
};

export default ImpactReflections;