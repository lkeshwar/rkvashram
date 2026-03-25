import React from 'react';
import './Activities.css';

const RuralDevelopment: React.FC = () => {
    return (
        <div className="activity-container aura-bg">
            <div className="activity-hero">
                <h1>Rural and Agricultural Development</h1>
                <div className="hero-divider"></div>
                <p className="subtitle">"Service to Man is Service to God" - Sri Ramakrishna</p>
            </div>

            <div className="activity-content">
                <section className="activity-intro">
                    <p>Our commitment to social welfare reaches deep into the rural areas surrounding Hubballi, where we focus on upliftment through modern agricultural practices and community healthcare.</p>
                </section>

                <div className="activity-grid">
                    <div className="activity-card">
                        <h3>Agricultural Workshops</h3>
                        <p>Training farmers on organic farming, sustainable water management, and improved crop production techniques.</p>
                    </div>
                    <div className="activity-card">
                        <h3>Skill Development Center</h3>
                        <p>Vocational training for rural youth to provide better livelihood opportunities and self-employment.</p>
                    </div>
                    <div className="activity-card">
                        <h3>Health Camps</h3>
                        <p>Regular eye-checkup camps, dental clinics, and mobile health units serving marginalized rural populations.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RuralDevelopment;
