import React, { useState } from 'react';
import { FaArrowRight, FaArrowLeft } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import './Inspiration.css';
import purushottamananda from '../assets/Purushottama_Maharaja.png';
import raghuveeranandji from '../assets/Swami_Raghuveeranandji.png';
import tejasanandji from '../assets/Swami_Tejasanandji_President.png';

interface Person {
    id?: string;
    titleLine: string;
    nameLine: string;
    details: string;
    image: any;
}

const Inspiration: React.FC = () => {
    const navigate = useNavigate();
    const slides: Person[] = [
        {
            id: "swami-purushottamananda",
            titleLine: "Srimat Swami",
            nameLine: "Purushottamananda ji Maharaj",
            details: "Inspiration to all. A dedicated monk who served with intense devotion and simple living, inspiring countless spiritual seekers through his guidance.",
            image: purushottamananda
        },
        {
            id: "swami-raghuveeranandji",
            titleLine: "Srimat Swami",
            nameLine: "Raghuveerananda ji Maharaj",
            details: "Founder President of RKV Ashrama, Hubballi. He dedicated his life to the service of the mission, contributing significantly to the spiritual and welfare activities of the Ashrama.",
            image: raghuveeranandji
        },
        {
            id: "swami-tejasanandaji",
            titleLine: "Srimat Swami",
            nameLine: "Tejasananda ji Maharaj",
            details: "President of RKV Ashrama, Hubballi. He guided the Ashrama with wisdom and compassion, upholding the spiritual heritage of Sri Ramakrishna.",
            image: tejasanandji
        }
    ];

    const [startIndex, setStartIndex] = useState(0);
    const visibleCount = 3;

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
                                <img src={person.image} alt={person.nameLine} className="card-img" />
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
