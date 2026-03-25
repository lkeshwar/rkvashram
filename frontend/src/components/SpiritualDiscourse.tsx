import React from 'react';
import './Activities.css';

const SpiritualDiscourse: React.FC = () => {
    return (
        <div className="activity-container aura-bg">
            <div className="activity-hero">
                <h1>Spiritual Discourse</h1>
                <div className="hero-divider"></div>
                <p className="subtitle">Spreading Eternal Bliss and Vedantic Wisdom</p>
            </div>

            <div className="activity-content">
                <section className="activity-intro">
                    <p>The core of our Ashrama's mission is the spiritual upliftment of all who visit. Guided by the teachings of Sri Ramakrishna, Holy Mother, and Swami Vivekananda, we conduct regular spiritual discourses and bhajans to inspire and steady the mind.</p>
                </section>

                <div className="activity-grid">
                    <div className="activity-card">
                        <h3>Sunday Satsang</h3>
                        <p>Join us every Sunday for special bhajans, meditation, and a talk on the life and teachings of Sri Ramakrishna and Swami Vivekananda.</p>
                        <span className="time-tag">Time: 6:00 PM onwards</span>
                    </div>
                    <div className="activity-card">
                        <h3>Scriptural Study</h3>
                        <p>Weekly sessions exploring the profound wisdom of the Bhagavad Gita, Upanishads, and Gospel of Sri Ramakrishna.</p>
                        <span className="time-tag">Weekly: Monday & Thursday</span>
                    </div>
                    <div className="activity-card">
                        <h3>Annual Festivals</h3>
                        <p>Special celebrations for Tithi Puja, Durga Puja, Shiva Ratri, and Jayantis of the Direct Disciples of Sri Ramakrishna.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SpiritualDiscourse;
