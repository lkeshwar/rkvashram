import React, { useEffect, useState } from 'react';
import { FaGamepad, FaTheaterMasks, FaPaintBrush, FaCampground, FaStar } from 'react-icons/fa';
import { fetchMakkalaKoota } from '../services/api';
import './VivekaKirana.css';

const sectionIcons: Record<string, React.ReactNode> = {
    'learning-by-playing': <FaGamepad className="sd-icon" />,
    'skit-performance': <FaTheaterMasks className="sd-icon" />,
    'painting-activities': <FaPaintBrush className="sd-icon" />,
    'summer-camp': <FaCampground className="sd-icon" />,
    'special-skill-development': <FaStar className="sd-icon" />,
};

const VivekanandaMakkalaKoota: React.FC = () => {
    const [data, setData] = useState<any[]>([]);

    useEffect(() => {
        fetchMakkalaKoota().then(setData).catch(console.error);
    }, []);

    return (
        <div className="sd-container aura-bg">
            <div className="sd-hero">
                <h1>Vivekananda Makkala Koota</h1>
                <div className="hero-divider"></div>
                <p className="sd-intro">Nurturing children through joyful learning, creative expression, and value-based activities.</p>
            </div>
            <div className="sd-content">
                {data.map((section, index) => (
                    <section key={section.id} className={`sd-section-card${index > 0 ? ' mt-80' : ''}`}>
                        <div className="sd-section-header">
                            <div className="section-number">{section.number}</div>
                            <div>
                                <h2>{section.title}</h2>
                                <blockquote className="sd-quote">
                                    "{section.quote}"<span>- {section.quoteAuthor}</span>
                                </blockquote>
                            </div>
                        </div>
                        <div className="sd-standard-item">
                            <div className="sd-images-row">
                                {section.images.map((img, i) => (
                                    <div key={i} className="sd-image-card">
                                        <img src={img} alt={`${section.title} ${i + 1}`} />
                                    </div>
                                ))}
                            </div>
                            <div className="sd-text-block">
                                <div className="sd-title-row">
                                    {sectionIcons[section.id]}
                                    <h3>{section.subtitle}</h3>
                                </div>
                                <p>{section.description}</p>
                            </div>
                        </div>
                    </section>
                ))}
            </div>
        </div>
    );
};

export default VivekanandaMakkalaKoota;
