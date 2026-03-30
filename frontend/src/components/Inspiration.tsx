import React, { useState, useEffect } from 'react';
import { FaArrowRight, FaArrowLeft } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import './Inspiration.css';

interface Person {
    id?: string;
    titleLine: string;
    nameLine: string;
    details: string;
    image: string;
}

const API_BASE_URL = 'http://localhost:8000';

const Inspiration: React.FC = () => {
    const navigate = useNavigate();
    const [slides, setSlides] = useState<Person[]>([]);
    const [loading, setLoading] = useState(true);
    const [startIndex, setStartIndex] = useState(0);
    const visibleCount = 3;

    useEffect(() => {
        fetch(`${API_BASE_URL}/api/inspirations`)
            .then(res => res.json())
            .then(data => {
                setSlides(data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Error fetching inspirations:', err);
                setLoading(false);
            });
    }, []);

    const prevSlide = () => {
        if (startIndex > 0) {
            setStartIndex(startIndex - 1);
        }
    };

    const nextSlide = () => {
        if (startIndex + visibleCount < slides.length) {
            setStartIndex(startIndex + 1);
        }
    };

    if (loading) return <div style={{textAlign: 'center', padding: '50px'}}>Loading Inspirations...</div>;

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
                    {slides.slice(startIndex, startIndex + visibleCount).map((person, idx) => (
                        <div key={idx} className="inspiration-card-modern">
                            <div
                                className="card-image-wrapper"
                                onClick={() => person.id && navigate(`/biography/${person.id}`)}
                                style={{ cursor: person.id ? 'pointer' : 'default' }}
                            >
                                <img src={`${API_BASE_URL}${person.image}`} alt={person.nameLine} className="card-img" />
                            </div>
                            <div className="card-info">
                                <h3>
                                    <span className="title-prefix">{person.titleLine}</span>
                                    <span className="name-main">{person.nameLine}</span>
                                </h3>
                                <p>{person.details}</p>
                                {person.id && (
                                    <button
                                        className="learn-more-btn"
                                        onClick={() => navigate(`/biography/${person.id}`)}
                                    >
                                        Learn More
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                <button
                    className={`slider-arrow next ${startIndex + visibleCount >= slides.length ? 'disabled' : ''}`}
                    onClick={nextSlide}
                    disabled={startIndex + visibleCount >= slides.length}
                >
                    <FaArrowRight />
                </button>
            </div>
        </section>
    );
};

export default Inspiration;
