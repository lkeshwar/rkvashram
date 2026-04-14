import React, { useState } from 'react';
import { FaArrowRight, FaArrowLeft } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { INSPIRATIONS } from '../data/heroes';
import './Inspiration.css';

const Inspiration: React.FC = () => {
    const navigate = useNavigate();
    const [startIndex, setStartIndex] = useState(0);
    const visibleCount = 3;

    const prevSlide = () => { if (startIndex > 0) setStartIndex(startIndex - 1); };
    const nextSlide = () => { if (startIndex + visibleCount < INSPIRATIONS.length) setStartIndex(startIndex + 1); };

    return (
        <section id="inspiration" className="inspiration-section">
            <h2 className="inspiration-heading">Our Inspiration</h2>

            <div className="inspiration-slider-wrapper">
                <button
                    className={`slider-arrow prev ${startIndex === 0 ? 'disabled' : ''}`}
                    onClick={prevSlide}
                    disabled={startIndex === 0}
                >
                    <FaArrowLeft />
                </button>

                <div className="inspiration-grid">
                    {INSPIRATIONS.slice(startIndex, startIndex + visibleCount).map((person, idx) => (
                        <div key={idx} className="inspiration-card-modern">
                            <div
                                className="card-image-wrapper"
                                onClick={() => person.id && navigate(`/biography/${person.id}`)}
                                style={{ cursor: person.id ? 'pointer' : 'default' }}
                            >
                                <img src={person.image} alt={person.nameLine} className="card-img" />
                            </div>
                            <div className="card-info">
                                <h3>
                                    <span className="title-prefix">{person.titleLine}</span>
                                    <span className="name-main">{person.nameLine}</span>
                                </h3>
                                <p>{person.details}</p>
                                {person.id && (
                                    <button className="learn-more-btn" onClick={() => navigate(`/biography/${person.id}`)}>
                                        Learn More
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                <button
                    className={`slider-arrow next ${startIndex + visibleCount >= INSPIRATIONS.length ? 'disabled' : ''}`}
                    onClick={nextSlide}
                    disabled={startIndex + visibleCount >= INSPIRATIONS.length}
                >
                    <FaArrowRight />
                </button>
            </div>
        </section>
    );
};

export default Inspiration;
