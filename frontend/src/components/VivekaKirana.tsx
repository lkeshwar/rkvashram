import React, { useEffect, useState } from 'react';
import { FaBookOpen, FaCompass, FaGraduationCap, FaUserNinja, FaBrain } from 'react-icons/fa';
import { fetchVivekaKirana } from '../services/api';
import './VivekaKirana.css';

const sectionIcons: Record<string, React.ReactNode> = {
    'rural-children-education': <FaBookOpen className="sd-icon" />,
    'personality-development': <FaUserNinja className="sd-icon" />,
    'social-responsibilities-awareness': <FaCompass className="sd-icon" />,
    'exam-fear-removal': <FaBrain className="sd-icon" />,
    'vivekananda-study-centers': <FaGraduationCap className="sd-icon" />,
};

const VivekaKirana: React.FC = () => {
    const [data, setData] = useState<any[]>([]);

    useEffect(() => {
        fetchVivekaKirana().then(setData).catch(console.error);
    }, []);

    return (
        <div className="sd-container aura-bg">
            <div className="sd-hero">
                <h1>Activities under Viveka Kirana</h1>
                <div className="hero-divider"></div>
                <p className="sd-intro">Empowering youth and children through value-based education, spiritual wisdom, and social responsibility.</p>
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

export default VivekaKirana;
