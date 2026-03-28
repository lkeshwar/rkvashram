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
                    <h2>ಆಶ್ರಮದ ದಿನಚರಿ / Ashram Routine</h2>
                    <div className="schedule-card">
                        <div className="schedule-row">
                            <div className="schedule-time">5:00 AM</div>
                            <div className="schedule-details">
                                <p className="schedule-kn">ದೇವತ್ರಯರಿಗೆ ಮಂಗಳಾರತಿ</p>
                                <p className="schedule-en">Auspiciousness to the Holy Trio</p>
                            </div>
                        </div>

                        <div className="schedule-row">
                            <div className="schedule-time">5:00 - 7:30 AM</div>
                            <div className="schedule-details">
                                <p className="schedule-kn">ವೇದಮಂತ್ರ ಪಠಣ, ಶ್ರೀ ವಿಷ್ಣು ಸಹಸ್ರನಾಮ ಪಾರಾಯಣ ಮತ್ತು ಭಜನೆ</p>
                                <p className="schedule-en">Chanting of Vedic mantras, Sri Vishnu Sahasranama, and bhajans</p>
                            </div>
                        </div>

                        <div className="schedule-row">
                            <div className="schedule-time">8:30 - 10:00 AM</div>
                            <div className="schedule-details">
                                <p className="schedule-kn">ಶ್ರೀ ಭಗವಾನ್ ರಾಮಕೃಷ್ಣ ಪರಮಹಂಸರ ಸಾಂಪ್ರದಾಯಿಕ ಪೂಜೆ</p>
                                <p className="schedule-en">Traditional worship of Lord Ramakrishna Paramahamsa</p>
                            </div>
                        </div>

                        <div className="schedule-row">
                            <div className="schedule-time">4:00 PM</div>
                            <div className="schedule-details">
                                <p className="schedule-kn">ಭಗವಾನ್ ಶ್ರೀ ರಾಮಕೃಷ್ಣ ಪರಮಹಂಸರಿಗೆ ನೈವೇದ್ಯ ಮತ್ತು ಸಾರ್ವಜನಿಕರಿಗೆ ದರ್ಶನ ಪ್ರಾರಂಭ</p>
                                <p className="schedule-en">Offerings to Lord Sri Ramakrishna Paramahamsa and Darshan for the public</p>
                            </div>
                        </div>

                        <div className="schedule-row">
                            <div className="schedule-time">5:45 - 7:20 PM</div>
                            <div className="schedule-details">
                                <p className="schedule-kn">ಶ್ರೀ ಲಲಿತಾ ಸಹಸ್ರನಾಮ ಪಾರಾಯಣ, ಭಜನೆ ಮತ್ತು ಸಂಧ್ಯಾ ಆರತಿ</p>
                                <p className="schedule-en">Recitation, Bhajan and Meditation of Sri Lalitha Sahasranama</p>
                            </div>
                        </div>

                        <div className="schedule-row">
                            <div className="schedule-time">8:00 PM</div>
                            <div className="schedule-details">
                                <p className="schedule-kn">ನೈವೇದ್ಯ, ಸಾರ್ವಜನಿಕರ ದರ್ಶನ ಮುಕ್ತಾಯ ಮತ್ತು ವೇದ ಮಂತ್ರ ಘೋಷ</p>
                                <p className="schedule-en">Offerings, end of Darshan, and Vedic mantra chanting lessons</p>
                            </div>
                        </div>

                        <div className="schedule-row">
                            <div className="schedule-time">9:15 - 10:00 PM</div>
                            <div className="schedule-details">
                                <p className="schedule-kn">ಆಶ್ರಮವಾಸಿಗಳಿಗೆ ತರಬೇತಿ</p>
                                <p className="schedule-en">Training for ashram residents</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HubballiMath;
