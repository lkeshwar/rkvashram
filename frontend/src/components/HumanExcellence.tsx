import React from 'react';
import './Activities.css';

const HumanExcellence: React.FC = () => {
    return (
        <div className="activity-container aura-bg">
            <div className="activity-hero">
                <h1>Vivekananda Center for Human Excellence</h1>
                <div className="hero-divider"></div>
                <p className="subtitle">Cultivating Strength, Self-Confidence, and Character in Youth</p>
            </div>

            <div className="activity-content">
                <section className="activity-intro">
                    <p>The Center for Human Excellence aims to inspire and train young individuals to reach their full potential through workshops, camps, and various personality development programs.</p>
                </section>

                <div className="activity-grid">
                    <div className="activity-card">
                        <h3>Youth Empowerment Camps</h3>
                        <p>Special residential and non-residential workshops focused on leadership, concentration, and character building.</p>
                    </div>
                    <div className="activity-card">
                        <h3>Personality Development Classes</h3>
                        <p>Interactive sessions on confidence building, public speaking, and moral values based on Vedantic principles.</p>
                    </div>
                    <div className="activity-card">
                        <h3>Yoga & Meditation</h3>
                        <p>Regular classes for physical health and mental stability, suitable for all age groups, especially the youth.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HumanExcellence;
