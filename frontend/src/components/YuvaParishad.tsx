import React from 'react';
import { FaShieldAlt, FaFlag, FaHeartbeat } from 'react-icons/fa';
import { YUVA_PARISHAD } from '../data/activities';
import './VivekaKirana.css';

const sectionIcons: Record<string, React.ReactNode> = {
    'moral-responsibility': <FaShieldAlt className="sd-icon" />,
    'nation-building': <FaFlag className="sd-icon" />,
    'healthy-lifestyle': <FaHeartbeat className="sd-icon" />,
};

const YuvaParishad: React.FC = () => {
    return (
        <div className="sd-container aura-bg">
            <div className="sd-hero">
                <h1>Yuva Parishad</h1>
                <div className="hero-divider"></div>
                <p className="sd-intro">
                    Through Yuva Parishad, Ramakrishna Vivekananda Bhava Prachar Parishad, special sessions were
                    conducted for professionals in colleges, schools, and universities.
                </p>
            </div>
            <div className="sd-content">
                <section className="sd-section-card">
                    {YUVA_PARISHAD.map((section) => (
                        <div key={section.id} className="sd-standard-item">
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
                                    <h3>{section.title}</h3>
                                </div>
                                <p>{section.description}</p>
                            </div>
                        </div>
                    ))}
                </section>
            </div>
        </div>
    );
};

export default YuvaParishad;
