import React from 'react';
import './HubballiMath.css';

const HubballiMath: React.FC = () => {
    return (
        <div className="math-container aura-bg">
            <div className="math-hero">
                <h1>Hubballi Math</h1>
                <div className="hero-divider"></div>
                <p className="subtitle">Ramakrishna Vivekananda Ashrama, Hubballi</p>
            </div>

            <div className="math-content">
                <section className="math-intro">
                    <p>The Hubballi Ashrama is a branch center of the Ramakrishna Order, dedicated to spreading the message of Vedanta and serving the local community through various spiritual and social activities.</p>
                </section>

                <div className="math-features">
                    <div className="feature-item">
                        <h3>Temple</h3>
                        <p>A serene space for prayer and meditation, featuring the holy presence of Sri Ramakrishna, Holy Mother Sri Sarada Devi, and Swami Vivekananda.</p>
                    </div>
                    <div className="feature-item">
                        <h3>Library</h3>
                        <p>Housing a wide range of spiritual books, journals, and literature related to the Ramakrishna Order and Indian culture.</p>
                    </div>
                    <div className="feature-item">
                        <h3>Book Stall</h3>
                        <p>Offering publications from Advaita Ashrama and Sri Ramakrishna Math, Chennai, in multiple languages including Kannada, English, and Sanskrit.</p>
                    </div>
                </div>

                <div className="daily-schedule">
                    <h2>Daily Schedule</h2>
                    <div className="schedule-card">
                        <div className="schedule-row"><span>05:00 AM</span><span>Mangalarati & Meditation</span></div>
                        <div className="schedule-row"><span>06:30 AM</span><span>Vedic Chanting</span></div>
                        <div className="schedule-row"><span>12:00 PM</span><span>Noon Arati</span></div>
                        <div className="schedule-row"><span>06:30 PM</span><span>Sandhya Arati & Bhajan</span></div>
                        <div className="schedule-row"><span>08:30 PM</span><span>Temple Closes</span></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HubballiMath;
