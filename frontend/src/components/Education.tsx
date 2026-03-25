import React from 'react';
import './Activities.css';

const Education: React.FC = () => {
    return (
        <div className="activity-container aura-bg">
            <div className="activity-hero">
                <h1>Our Educational Initiatives</h1>
                <div className="hero-divider"></div>
                <p className="subtitle">"Education is the manifestation of the perfection already in man." - Swami Vivekananda</p>
            </div>

            <div className="activity-content">
                <section className="activity-intro">
                    <p>We provide a supportive, value-based environment for student growth and excellence, focusing on both academic and moral development.</p>
                </section>

                <div className="activity-grid">
                    <div className="activity-card">
                        <h3>Vivekananda Vidyaniketan</h3>
                        <p>A school dedicated to blending modern education with traditional values of character-building and social service.</p>
                    </div>
                    <div className="activity-card">
                        <h3>Student Hostel</h3>
                        <p>Providing a disciplined residential environment for students from rural backgrounds to focus on their studies and spiritual discipline.</p>
                    </div>
                    <div className="activity-card">
                        <h3>Nivedita Study Center</h3>
                        <p>An evening study hub for local community students to access resources, guidance, and peaceful study environments.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Education;
