import React, { useEffect, useState } from 'react';
import { FaShieldAlt, FaFlag, FaHeartbeat } from 'react-icons/fa';
import { fetchYuvaParishad } from '../services/api';
import './VivekaKirana.css';

const sectionIcons: Record<string, React.ReactNode> = {
    'moral-responsibility': <FaShieldAlt className="sd-icon" />,
    'nation-building': <FaFlag className="sd-icon" />,
    'healthy-lifestyle': <FaHeartbeat className="sd-icon" />,
};

const YuvaParishad: React.FC = () => {
    const [data, setData] = useState<any[]>([]);

    useEffect(() => {
        fetchYuvaParishad().then(setData).catch(console.error);
    }, []);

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
                {data.map((section, index) => (
                    <section key={section.id} className={`sd-section-card${index > 0 ? ' mt-80' : ''}`}>
                        <div className="sd-section-header">
                            <div>
                                <h2>{section.title}</h2>
                            </div>
                        </div>
                        <div className="sd-standard-item">
                            <div className="sd-images-row">
                                {section.images.map((img: string, i: number) => (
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

export default YuvaParishad;
