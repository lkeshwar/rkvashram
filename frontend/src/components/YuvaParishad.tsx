import React, { useState, useEffect } from 'react';
import { FaShieldAlt, FaFlag, FaHeartbeat } from 'react-icons/fa';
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
    'moral-responsibility': <FaShieldAlt className="sd-icon" />,
    'nation-building': <FaFlag className="sd-icon" />,
    'healthy-lifestyle': <FaHeartbeat className="sd-icon" />,
};

const YuvaParishad: React.FC = () => {
    const [sections, setSections] = useState<ActivitySection[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`${API_BASE_URL}/api/yuva-parishad`)
            .then(res => res.json())
            .then(data => { setSections(data); setLoading(false); })
            .catch(err => { console.error('Error fetching Yuva Parishad data:', err); setLoading(false); });
    }, []);

    if (loading) return <div className="sd-container aura-bg"><p style={{ textAlign: 'center', padding: '100px' }}>Loading...</p></div>;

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
                    {sections.map((section, index) => (
                        <div key={section.id} className={`sd-standard-item${index < sections.length - 1 ? '' : ''}`}>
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

export default YuvaParishad;
