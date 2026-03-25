import React, { useState } from 'react';
import { FaArrowRight, FaArrowLeft } from 'react-icons/fa';
import './Inspiration.css';

import vivekananda from '../assets/swami_vevakananda.jpeg';
import ramakrishna from '../assets/ramakrishna.jpeg';
import sarada from '../assets/Sharadha_devi.jpeg';

const Inspiration: React.FC = () => {
    const slides = [
        {
            name: "Swami Vivekananda",
            details: "The great patriot-monk and chief disciple, who carried the message of Vedanta to the world and championed the service of 'Daridra Narayana'.",
            image: vivekananda
        },
        {
            name: "Sri Ramakrishna Paramahansa",
            details: "The Prophet of the Modern Age, who emphasized the harmony of all religions and the realization of God as the ultimate goal of life.",
            image: ramakrishna
        },
        {
            name: "Sri Sarada Devi",
            details: "The Holy Mother, who stood as a symbol of universal motherhood, providing spiritual guidance and unconditional love to all.",
            image: sarada
        }

    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    const prevSlide = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    };

    const nextSlide = () => {
        if (currentIndex < slides.length - 1) {
            setCurrentIndex(currentIndex + 1);
        }
    };

    return (
        <section className="inspiration-section">
            <h2 className="inspiration-heading">Inspiration to Us</h2>

            <div className="inspiration-slider">
                <div className="inspiration-card">
                    {/* Left Side: Content */}
                    <div className="inspiration-content">
                        <h3 className="inspiration-name">{slides[currentIndex].name}</h3>
                        <p className="inspiration-details">{slides[currentIndex].details}</p>
                    </div>

                    {/* Right Side: Image */}
                    <div className="inspiration-image-container">
                        <img
                            src={slides[currentIndex].image}
                            alt={slides[currentIndex].name}
                            className="inspiration-img"
                        />
                    </div>
                </div>

                {/* Conditional Navigation Arrows */}
                <div className="slider-arrows">
                    {/* Only show Left Arrow if NOT on the first slide */}
                    {currentIndex > 0 && (
                        <button className="nav-arrow prev" onClick={prevSlide} aria-label="Previous Slide">
                            <FaArrowLeft />
                        </button>
                    )}

                    {/* Only show Right Arrow if NOT on the last slide */}
                    {currentIndex < slides.length - 1 && (
                        <button className="nav-arrow next" onClick={nextSlide} aria-label="Next Slide">
                            <FaArrowRight />
                        </button>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Inspiration;