import React, { useState, useEffect } from 'react';
import { FaOm, FaUsers, FaPrayingHands } from 'react-icons/fa';
import './VivekaKirana.css';

const API_BASE_URL = 'http://localhost:8000';

interface ActivitySection {
    id: string;
    title: string;
    subtitle: string;
    description: string;
    images: string[];
}

const sectionIcons: Record<string, React.ReactNode> = {
    'cultural-values-social-harmony': <FaOm className="sd-icon" />,
    'monthly-devotee-satsang': <FaUsers className="sd-icon" />,
    'daily-spiritual-classes': <FaPrayingHands className="sd-icon" />,
};

const CulturalOrientationSocialDevelopment: React.FC = () => {
    const [sections, setSections] = useState<ActivitySection[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`${API_BASE_URL}/api/cultural-orientation`)
            .then(res => res.json())
            .then(data => { setSections(data); setLoading(false); })
            .catch(err => { console.error('Error fetching Cultural Orientation data:', err); setLoading(false); });
    }, []);

    if (loading) return <div className="sd-container aura-bg"><p style={{ textAlign: 'center', padding: '100px' }}>Loading...</p></div>;

    return (
        <div className="sd-container aura-bg">
            <div className="sd-hero">
                <h1>Cultural Orientation and Social Development</h1>
                <div className="hero-divider"></div>
            </div>

            <div className="sd-content">
                <section className="sd-section-card">
                    {sections.map((section) => (
                        <div key={section.id} className="sd-standard-item">
                            <div className="sd-images-row">
                                {section.images.map((img, i) => (
                                    <div key={i} className="sd-image-card">
                                        <img src={`${API_BASE_URL}${img}`} alt={`${section.title} ${i + 1}`} />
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
