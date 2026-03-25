import React, { useState } from 'react';
import { FaArrowRight, FaArrowLeft, FaInfoCircle } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import './Inspiration.css';

import vivekananda from '../assets/swamivivekanada.png';
import ramakrishna from '../assets/ramakrishna.png';
import sarada from '../assets/sharadhadevi.png';

interface Person {
    id?: string;
    name: string;
    details: string;
    image: any;
}

const Inspiration: React.FC = () => {
    const navigate = useNavigate();
    const slides: Person[] = [
        {
            id: "swami-vivekananda",
            name: "Swami Vivekananda",
            details: "The great patriot-monk and chief disciple, who carried the message of Vedanta to the world and championed the service of 'Daridra Narayana'.",
            image: vivekananda
        },
        {
            id: "sri-ramakrishna",
            name: "Sri Ramakrishna Paramahansa",
            details: "The Prophet of the Modern Age, who emphasized the harmony of all religions and the realization of God as the ultimate goal of life.",
            image: ramakrishna
        },
        {
            id: "sarada-devi",
            name: "Sri Sarada Devi",
            details: "The Holy Mother, who stood as a symbol of universal motherhood, providing spiritual guidance and unconditional love to all.",
            image: sarada
        },
        {
            name: "Swami Brahmananda",
            details: "Considered the spiritual son of Sri Ramakrishna, he was the first president of the Ramakrishna Order and a guide for all seekers.",
            image: vivekananda // Placeholder as no image available
        },
        {
            name: "Swami Shivananda",
            details: "Known as Mahapurush Maharaj, he was a direct disciple who served as the second president and emphasized intense meditation and service.",
            image: ramakrishna // Placeholder as no image available
        },
        {
            name: "Swami Akhandananda",
            details: "A pioneer in rural service, he dedicated his life to serving the poor and the sick, embodying the ideal of 'Seva' as 'Worship'.",
            image: sarada // Placeholder as no image available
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
                            <div className="card-image-wrapper">
                                <img src={person.image} alt={person.name} className="card-img" />
                            </div>
                            <div className="card-info">
                                <h3>{person.name}</h3>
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

