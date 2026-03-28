import React from 'react';
import {
    FaChalkboardTeacher, FaBookOpen, FaCompass, FaPeace,
    FaPrayingHands, FaMusic, FaOm, FaUserNinja
} from 'react-icons/fa';
import './SpiritualDiscourse.css';

// Importing actual asset paths from the project's asset directory
import sundayClassesImg from '../assets/sunday_class.png';
import vedhaAdhyayanaImg from '../assets/vedha_adhyana.png';
import studentOrientationImg from '../assets/studen_orientation_class.png';
import dailyMorningYogaImg from '../assets/daily_morning_yoga.png';
// import musicClassImg from '../assets/music_class.png';


const SpiritualDiscourse: React.FC = () => {
    return (
        <div className="sd-container aura-bg">
            <div className="sd-hero">
                <h1>Student Development</h1>
                <div className="hero-divider"></div>
            </div>

            <div className="sd-content">
                {/* Section 1: Vivekananda Yuvaka Sangh */}
                <section className="sd-section-card">
                    <div className="sd-section-header">
                        <div className="section-number">01</div>
                        <div>
                            <h2>Vivekananda Yuvaka Sangh</h2>
                            <blockquote className="sd-quote">
                                “Education is the manifestation of the perfection which is already in man”.
                                <span>- Swami Vivekananda</span>
                            </blockquote>
                        </div>
                    </div>

                    <div className="sd-sub-item">
                        <div className="sd-image-wrapper">
                            <img src={sundayClassesImg} alt="Sunday Classes" className="sd-img" />
                        </div>
                        <div className="sd-text">
                            <div className="sd-title-row">
                                <FaChalkboardTeacher className="sd-icon" />
                                <h3>Sunday Classes</h3>
                            </div>
                            <p>
                                Sunday classes nurture values, discipline, and devotion in young minds through storytelling, bhajans, and discussions. These sessions instill moral strength and character, shaping students to become responsible citizens and future leaders committed to serving society with compassion and integrity.
                            </p>
                        </div>
                    </div>

                    <div className="sd-sub-item">
                        <div className="sd-image-wrapper">
                            <img src={vedhaAdhyayanaImg} alt="Vedha Adhyayana" className="sd-img" />
                        </div>
                        <div className="sd-text">
                            <div className="sd-title-row">
                                <FaBookOpen className="sd-icon" />
                                <h3>Vedha Adhyayana</h3>
                            </div>
                            <p>
                                Vedha Adhyayana introduces students to the timeless wisdom of our scriptures. Chanting, study, and explanation of sacred verses awaken spiritual awareness, self-confidence, and clarity of thought. It helps youth remain rooted in culture while progressing towards a modern, value-based society.
                            </p>
                        </div>
                    </div>

                    <div className="sd-sub-item">
                        <div className="sd-image-wrapper">
                            <img src={studentOrientationImg} alt="Student Orientation Programs" className="sd-img" />
                        </div>
                        <div className="sd-text">
                            <div className="sd-title-row">
                                <FaCompass className="sd-icon" />
                                <h3>Student Orientation Programs</h3>
                            </div>
                            <p>
                                Orientation programs prepare students for life by teaching ethics, discipline, and the importance of service. Through interactive talks and activities, they gain confidence, leadership, and respect for cultural heritage—qualities essential for building a well-behaved society and a strong nation.
                            </p>
                        </div>
                    </div>

                    <div className="sd-sub-item">
                        <div className="sd-image-wrapper">
                            <img src={dailyMorningYogaImg} alt="Daily Morning Yoga Classes" className="sd-img" />
                        </div>
                        <div className="sd-text">
                            <div className="sd-title-row">
                                <FaPeace className="sd-icon" />
                                <h3>Daily Morning Yoga Classes</h3>
                            </div>
                            <p>
                                Daily yoga classes bring physical fitness, mental calmness, and spiritual growth to students. Regular practice cultivates concentration, balance, and inner harmony. This foundation of self-control and resilience enables youth to grow into healthy, purposeful, and service-oriented citizens.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Section 2: Vivekananda makkala koota */}
                <section className="sd-section-card mt-80">
                    <div className="sd-section-header">
                        <div className="section-number">02</div>
                        <div>
                            <h2>Vivekananda Makkala Koota</h2>
                            <blockquote className="sd-quote">
                                “What we want are western science coupled with Vedanta, Bramhacharya as the
                                guiding motto, and also Shraddha and faith in one’s own self”.
                                <span>- Swami Vivekananda</span>
                            </blockquote>
                        </div>
                    </div>

                    <div className="sd-sub-item">
                        <div className="sd-image-wrapper placeholder">
                            <p>Image: Meditation</p>
                        </div>
                        <div className="sd-text">
                            <div className="sd-title-row">
                                <FaPrayingHands className="sd-icon" />
                                <h3>Meditation</h3>
                            </div>
                            <p>
                                Meditation classes help children calm their minds and develop concentration. By practicing silence and focus, they grow in self-control and inner peace, preparing to live disciplined and value-based lives for a better society and stronger nation.
                            </p>
                        </div>
                    </div>

                    <div className="sd-sub-item">
                        <div className="sd-image-wrapper placeholder">
                            <p>Image: Devotional Singing</p>
                        </div>
                        <div className="sd-text">
                            <div className="sd-title-row">
                                <FaMusic className="sd-icon" />
                                <h3>Devotional Singing</h3>
                            </div>
                            <p>
                                Bhajane sessions instill devotion, discipline, and love for God in children. Singing together creates unity and joy, nurturing purity of heart. Such practices inspire them to carry spiritual values into their lives and contribute positively to society.
                            </p>
                        </div>
                    </div>

                    <div className="sd-sub-item">
                        <div className="sd-image-wrapper placeholder">
                            <p>Image: Yogasana</p>
                        </div>
                        <div className="sd-text">
                            <div className="sd-title-row">
                                <FaOm className="sd-icon" />
                                <h3>Yogasana</h3>
                            </div>
                            <p>
                                Daily yogasana practice builds strength, balance, and discipline in children. It improves health, concentration, and self-confidence, enabling them to lead purposeful lives. Yoga lays the foundation for healthy citizens who serve the nation with energy and dedication.
                            </p>
                        </div>
                    </div>

                    <div className="sd-sub-item">
                        <div className="sd-image-wrapper placeholder">
                            <p>Image: Personality Development Classes</p>
                        </div>
                        <div className="sd-text">
                            <div className="sd-title-row">
                                <FaUserNinja className="sd-icon" />
                                <h3>Personality Development Classes</h3>
                            </div>
                            <p>
                                Personality development classes focus on character, confidence, and leadership. Children learn communication skills, discipline, and respect for values. These qualities empower them to become responsible future citizens, contributing to a cultured and well-behaved society.
                            </p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default SpiritualDiscourse;
