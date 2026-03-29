import React from 'react';
import './HubballiMath.css';

import old_ashrama from '../assets/old_ashrama.jpeg';

const HubballiMath: React.FC = () => {
    return (
        <div className="math-container aura-bg">
            <div className="math-hero">
                <h1>Hubballi Math</h1>
                <div className="hero-divider"></div>
                <p className="subtitle">Ramakrishna Vivekananda Ashrama, Hubballi</p>
            </div>

            <div className="math-content">
                <section className="math-history-origin">
                    <div className="history-card">
                        <div className="history-image-box">
                            <img src={old_ashrama} alt="Old Ashrama Building" className="old-ashrama-img" />
                        </div>
                        <div className="history-text-box">
                            <h2>Our Humble Beginnings</h2>
                            <p>
                                Ramakrishna-Vivekananda Ashrama is a unique spiritual organization, which aims
                                at the harmony of religions, harmony of the ancient and the modern, spiritual fulfillment, all-round development of human faculties, social equality, and peace for
                                all humanity, without any distinctions of creed, caste, race or nationality.
                            </p>
                            <p>
                                Inspired by life and teachings of prophetic monk **Swami Vivekananda**,
                                Ramakrishna Vivekananda Ashrama was started with the blessings of **Rev. Swami
                                Purushottamanandji Maharaj** in the year 2002 on 13th May. The Ashrama was initially located in a
                                small house generously permitted to be used by **Dr. Prof Revankar (IIT Bombay)** in
                                Kalyananagara, Hubballi.
                            </p>
                            <p>
                                **Swami Raghuveeranandji**, as the president, is shouldering
                                the responsibilities of the ashrama. There are young and energetic brahmacharis who
                                have dedicated their life for this noble cause. Ashrama conducts its activities with
                                the motto, *‘Atmano mokshartham Jagat hitaya cha’* (for the liberation of oneself and
                                for the good of humanity).
                            </p>
                            <p>
                                There are sincere and large groups of students, professionals and devotees who dedicate their valuable time for the activities of the ashram. Thus, ashrama is teemed with good human resources, who have volunteered themselves partly or fully, to work for the common goal of developing a sustainable, peaceful and healthy society.
                            </p>
                        </div>
                    </div>
                </section>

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
