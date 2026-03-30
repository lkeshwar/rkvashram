import React from 'react';
import './HubballiMath.css';

import old_ashrama from '../assets/old_ashrama.jpeg';
import shri_gopikrishana from '../assets/Shri_GopalkriRevankar.png'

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
                            <div className="img-tag">Old Ashrama</div>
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

                <section className="math-founder">
                    <div className="history-card founder-card">
                        <div className="history-image-box">
                            <img src={shri_gopikrishana} alt="Prof G N Revankar" className="founder-img" />
                            <div className="img-tag">Founder</div>
                        </div>
                        <div className="history-text-box">
                            <h2>Our Visionary Founder</h2>
                            <h3>Prof G N Revankar (1930 - 2012)</h3>
                            
                            <div className="trust-info">
                                <p>
                                    <strong>Prof. Gopalkrishna Revankar Jnanakalpa Education Trust</strong> is established for the education and exposure to hidden talent among the poor students of Daivajna Brahmin and other communities. The Trust aims at bringing a change in society with improved economic conditions using education and training for empowerment and promotion of society.
                                </p>
                                <p>
                                    Immense inspiration has been drawn from **Prof Emeritus Gopalkrishna Narasinh Revankar** whose desire was to provide assistance to the poor needy students in completing their education. He donated **Rs 10 million** as a corpus fund for the Trust for merit based educational sponsorship for meritorious underprivileged children.
                                </p>
                            </div>

                            <div className="bio-section">
                                <h4>Academic Excellence</h4>
                                <p>
                                    Shri Gopalkrishna Narasinh Revankar had his Matriculation from Sri Marikamba High School, Sirsi. He completed Inter Science securing first rank, from Karnataka College, Dharwad. In Inter Science, he scored **114/100 in Algebra** which is still an outstanding record. He graduated in B E (Telecom), securing second rank from Pune University in the year 1953.
                                </p>
                            </div>

                            <div className="bio-section">
                                <h4>Professional Journey</h4>
                                <p>
                                    After an initial short period of service in the Overseas Communication Service he joined **I.I.T., Bombay** as faculty. He was deputed to USSR on UNESCO fellowship for a period of two years to get specialized training in Electron Devices Technology.
                                </p>
                                <p>
                                    He guided a large number of B Tech, M Tech and Ph. D projects mainly on hardware topics in electronic instrumentation and power electronics. He published **more than 130 papers** in National and International Journals, mainly dealing with simulation, design aspects, and new power circuit configurations. He also set up a number of PG & UG laboratories at the Electrical Engineering Department at I.I.T., Bombay.
                                </p>
                            </div>

                            <div className="bio-section">
                                <h4>Prestigious Awards</h4>
                                <p>
                                    He received numerous awards from JIETE and JIE (Electrical section) for his outstanding publications. Notable among them are:
                                </p>
                                <ul>
                                    <li>K.S. Krishnan Memorial Award (1984)</li>
                                    <li>CDIL Award (1984 & 1985)</li>
                                    <li>Pandit Madan Mohan Malaviya Memorial Gold Medal (1982-83, 1983-84)</li>
                                    <li>President of India Prize (1982-83, 1983-84)</li>
                                </ul>
                            </div>

                            <div className="bio-section legacy">
                                <p>
                                    He donated his life savings for the noble cause of helping underprivileged students build their careers. He passed away on **11th Sept 2012**, leaving behind a legacy of selfless service and intellectual excellence. 
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <div className="daily-schedule">
                    <h2>Ashram Routine</h2>
                    <div className="schedule-card">
                        <div className="schedule-row">
                            <div className="schedule-time">5:00 AM</div>
                            <div className="schedule-details">
                                <p className="schedule-en">Auspiciousness to the Holy Trio</p>
                            </div>
                        </div>
                        <div className="schedule-row">
                            <div className="schedule-time">5:00 - 7:30 AM</div>
                            <div className="schedule-details">
                                <p className="schedule-en">Chanting of Vedic mantras, Sri Vishnu Sahasranama, and bhajans</p>
                            </div>
                        </div>
                        <div className="schedule-row">
                            <div className="schedule-time">8:30 - 10:00 AM</div>
                            <div className="schedule-details">
                                <p className="schedule-en">Traditional worship of Lord Ramakrishna Paramahamsa</p>
                            </div>
                        </div>
                        <div className="schedule-row">
                            <div className="schedule-time">4:00 PM</div>
                            <div className="schedule-details">
                                <p className="schedule-en">Offerings to Lord Sri Ramakrishna Paramahamsa and Darshan for the public</p>
                            </div>
                        </div>
                        <div className="schedule-row">
                            <div className="schedule-time">5:45 - 7:20 PM</div>
                            <div className="schedule-details">
                                <p className="schedule-en">Recitation, Bhajan and Meditation of Sri Lalitha Sahasranama</p>
                            </div>
                        </div>
                        <div className="schedule-row">
                            <div className="schedule-time">8:00 PM</div>
                            <div className="schedule-details">
                                <p className="schedule-en">Offerings, end of Darshan, and Vedic mantra chanting lessons</p>
                            </div>
                        </div>
                        <div className="schedule-row">
                            <div className="schedule-time">9:15 - 10:00 PM</div>
                            <div className="schedule-details">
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
