import React from 'react';
import { FaOm, FaUsers, FaPrayingHands } from 'react-icons/fa';
import { CULTURAL_ORIENTATION } from '../data/activities';
import './VivekaKirana.css';

const sectionIcons: Record<string, React.ReactNode> = {
    'cultural-values-social-harmony': <FaOm className="sd-icon" />,
    'monthly-devotee-satsang': <FaUsers className="sd-icon" />,
    'daily-spiritual-classes': <FaPrayingHands className="sd-icon" />,
};

const CulturalOrientationSocialDevelopment: React.FC = () => {
    return (
        <div className="sd-container aura-bg">
            <div className="sd-hero">
                <h1>Cultural Orientation and Social Development</h1>
                <div className="hero-divider"></div>
            </div>
            <div className="sd-content">
                <section className="sd-section-card">
                    {CULTURAL_ORIENTATION.map((section) => (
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

export default CulturalOrientationSocialDevelopment;
