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

// Section 2 Images
import dyanaClassImg from '../assets/dyana_class.png';
import meditationClassImg from '../assets/meditation_class.png';
import devotionalBhajanImg from '../assets/devotional_bhajan.png';
import devotionalSingingImg from '../assets/devotional_singing.png';
import yogasana1Img from '../assets/yogasana_class1.png';
import yogasana2Img from '../assets/yogasana_class2.png';
import yogasana3Img from '../assets/yogasana_class3.png';
import personality1Img from '../assets/personality_development_class.png';
import personality2Img from '../assets/personality_development_class2.png';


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

                    <div className="sd-standard-item">
                        <div className="sd-images-row">
                            <div className="sd-image-card single">
                                <img src={sundayClassesImg} alt="Sunday Classes" />
                                <div className="sd-img-caption">Sunday Sessions</div>
                            </div>
                        </div>
                        <div className="sd-text-block">
                            <div className="sd-title-row">
                                <FaChalkboardTeacher className="sd-icon" />
                                <h3>Sunday Classes</h3>
                            </div>
                            <p>
                                Sunday classes nurture values, discipline, and devotion in young minds through storytelling, bhajans, and discussions. These sessions instill moral strength and character, shaping students to become responsible citizens and future leaders committed to serving society with compassion and integrity.
                            </p>
                        </div>
                    </div>

                    <div className="sd-standard-item">
                        <div className="sd-images-row">
                            <div className="sd-image-card single">
                                <img src={vedhaAdhyayanaImg} alt="Vedha Adhyayana" />
                                <div className="sd-img-caption">Ancient Wisdom</div>
                            </div>
                        </div>
                        <div className="sd-text-block">
                            <div className="sd-title-row">
                                <FaBookOpen className="sd-icon" />
                                <h3>Vedha Adhyayana</h3>
                            </div>
                            <p>
                                Vedha Adhyayana introduces students to the timeless wisdom of our scriptures. Chanting, study, and explanation of sacred verses awaken spiritual awareness, self-confidence, and clarity of thought. It helps youth remain rooted in culture while progressing towards a modern, value-based society.
                            </p>
                        </div>
                    </div>

                    <div className="sd-standard-item">
                        <div className="sd-images-row">
                            <div className="sd-image-card single">
                                <img src={studentOrientationImg} alt="Student Orientation Programs" />
                                <div className="sd-img-caption">Orientation Session</div>
                            </div>
                        </div>
                        <div className="sd-text-block">
                            <div className="sd-title-row">
                                <FaCompass className="sd-icon" />
                                <h3>Student Orientation Programs</h3>
                            </div>
                            <p>
                                Orientation programs prepare students for life by teaching ethics, discipline, and the importance of service. Through interactive talks and activities, they gain confidence, leadership, and respect for cultural heritage—qualities essential for building a well-behaved society and a strong nation.
                            </p>
                        </div>
                    </div>

                    <div className="sd-standard-item">
                        <div className="sd-images-row">
                            <div className="sd-image-card single">
                                <img src={dailyMorningYogaImg} alt="Daily Morning Yoga Classes" />
                                <div className="sd-img-caption">Inner Peace</div>
                            </div>
                        </div>
                        <div className="sd-text-block">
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

                    <div className="sd-standard-item">
                        <div className="sd-images-row">
                            <div className="sd-image-card">
                                <img src={dyanaClassImg} alt="Meditation Class" />
                                <div className="sd-img-caption">Dhyana Session</div>
                            </div>
                            <div className="sd-image-card">
                                <img src={meditationClassImg} alt="Meditation Focus" />
                                <div className="sd-img-caption">Deep Focus</div>
                            </div>
                        </div>
                        <div className="sd-text-block">
                            <div className="sd-title-row">
                                <FaPrayingHands className="sd-icon" />
                                <h3>Meditation</h3>
                            </div>
                            <p>
                                Meditation classes help children calm their minds and develop concentration. By practicing silence and focus, they grow in self-control and inner peace, preparing to live disciplined and value-based lives for a better society and stronger nation.
                            </p>
                        </div>
                    </div>

                    <div className="sd-standard-item">
                        <div className="sd-images-row">
                            <div className="sd-image-card">
                                <img src={devotionalBhajanImg} alt="Bhajan Session" />
                                <div className="sd-img-caption">Collective Bhajan</div>
                            </div>
                            <div className="sd-image-card">
                                <img src={devotionalSingingImg} alt="Heartfelt Devotion" />
                                <div className="sd-img-caption">Sacred Songs</div>
                            </div>
                        </div>
                        <div className="sd-text-block">
                            <div className="sd-title-row">
                                <FaMusic className="sd-icon" />
                                <h3>Devotional Singing</h3>
                            </div>
                            <p>
                                Bhajane sessions instill devotion, discipline, and love for God in children. Singing together creates unity and joy, nurturing purity of heart. Such practices inspire them to carry spiritual values into their lives and contribute positively to society.
                            </p>
                        </div>
                    </div>

                    <div className="sd-standard-item">
                        <div className="sd-images-row">
                            <div className="sd-image-card">
                                <img src={yogasana1Img} alt="Yoga Class 1" />
                            </div>
                            <div className="sd-image-card">
                                <img src={yogasana2Img} alt="Yoga Class 2" />
                            </div>
                            <div className="sd-image-card">
                                <img src={yogasana3Img} alt="Yoga Class 3" />
                            </div>
                        </div>
                        <div className="sd-text-block">
                            <div className="sd-title-row">
                                <FaOm className="sd-icon" />
                                <h3>Yogasana</h3>
                            </div>
                            <p>
                                Daily yogasana practice builds strength, balance, and discipline in children. It improves health, concentration, and self-confidence, enabling them to lead purposeful lives. Yoga lays the foundation for healthy citizens who serve the nation with energy and dedication.
                            </p>
                        </div>
                    </div>

                    <div className="sd-standard-item">
                        <div className="sd-images-row">
                            <div className="sd-image-card">
                                <img src={personality1Img} alt="Leadership Session" />
                                <div className="sd-img-caption">Character Building</div>
                            </div>
                            <div className="sd-image-card">
                                <img src={personality2Img} alt="Confidence Class" />
                                <div className="sd-img-caption">Interactive Session</div>
                            </div>
                        </div>
                        <div className="sd-text-block">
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
