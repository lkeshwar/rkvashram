import React, { useState, useEffect } from 'react';
import { FaArrowLeft, FaArrowRight, FaQuoteLeft } from 'react-icons/fa';
import './ImpactReflections.css';

const ImpactReflections: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      text: "Through various youth and value education programmes, Ramakrishna Math and Ramakrishna Mission are transforming the younger generation while also supporting educational institutions in their mission to impart holistic education.",
      author: "Dr. Ananth Rao",
      designation: "Vice Chancellor, St Aloysius (Deemed to be) University",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop"
    },
    {
      id: 2,
      text: "Wherever I go, I hear people praising the excellent work done by the Ashrama. I wholeheartedly compliment the Ramakrishna Mission for their remarkable achievement in noble service activities.",
      author: "Dr. Ananth Rao",
      designation: "President, Ramakrishna Math & Mission, Belur Math",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop"
    },
    {
      id: 3,
      text: "The spiritual atmosphere and the selfless service of the monks here are truly inspiring. It's a place where one can find peace and contribute to society simultaneously.",
      author: "Dr. Ananth Rao",
      designation: "Social Scientist & Philanthropist",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setTimeout(() => setIsAnimating(false), 500);
    return () => clearTimeout(timer);
  }, [currentIndex]);

  // Auto-slide every 8 seconds
  useEffect(() => {
    const autoSlide = setInterval(nextTestimonial, 8000);
    return () => clearInterval(autoSlide);
  }, [currentIndex]);

  return (
    <section className="impact-section aura-bg">
      <div className="impact-container">
        <div className="impact-header">
          <h2 className="impact-heading">Testimonials</h2>
          <p className="impact-subtitle">Echoes of transformation from our community and well-wishers</p>
        </div>

        <div className="testimonial-slider-wrapper">
          <div className="quote-decoration top">
            <FaQuoteLeft />
          </div>

          <div className="testimonial-display">
            {testimonials.map((item, index) => {
              let position = "nextSlide";
              if (index === currentIndex) {
                position = "activeSlide";
              }
              if (
                index === currentIndex - 1 ||
                (currentIndex === 0 && index === testimonials.length - 1)
              ) {
                position = "prevSlide";
              }

              return (
                <div
                  className={`testimonial-slide ${position}`}
                  key={item.id}
                >
                  <div className="testimonial-card-v2">
                    <div className="card-inner">
                      <p className="testimonial-text">"{item.text}"</p>

                      <div className="author-box">
                        <div className="author-image-container">
                          <img src={item.image} alt={item.author} className="author-img-v2" />
                          <div className="image-border-aura"></div>
                        </div>
                        <div className="author-info-v2">
                          <h4 className="author-name-v2">{item.author}</h4>
                          <p className="author-desig-v2">{item.designation}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="slider-controls-v2">
            <button className="nav-btn prev" onClick={prevTestimonial}>
              <FaArrowLeft />
            </button>
            <div className="slider-dots">
              {testimonials.map((_, index) => (
                <span
                  className={`dot ${index === currentIndex ? 'active' : ''}`}
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                ></span>
              ))}
            </div>
            <button className="nav-btn next" onClick={nextTestimonial}>
              <FaArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactReflections;

