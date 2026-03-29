import { useNavigate } from 'react-router-dom';
import { FaBullseye, FaLightbulb, FaHandsHelping, FaRulerCombined, FaCoins } from 'react-icons/fa';
import './VishwaBhavaikyaBhavana.css';
import sadhu_nivasa from '../assets/sadhu_nivasa_annapurna_nilaya.png';
import shrine from '../assets/shrine.jpeg';
import auditorium from '../assets/auditorium.jpeg';
import admin_nilaya from '../assets/admin_nilaya.png';
import bhoomi_puja from '../assets/bhoomi_pooja.png';
import shanthi_homa from '../assets/shanthi_homa.png';

const VishwaBhavaikyaBhavana = () => {
    const navigate = useNavigate();

    return (
        <div className="vishwa-container side-by-side-style">
            {/* Hero Header */}
            <header className="vishwa-hero">
                <h1>Vishwa Bhavaikya Bhavana</h1>
                <p className="subtitle">Ramakrishna-Vivekananda Ashrama, Hubballi</p>
                <div className="hero-divider"></div>
            </header>

            <main className="vishwa-main-content">
                {/* Project Rows Section */}
                <section className="project-detail-rows">
                    {/* Row 1: Sadhu Nivas */}
                    <div className="project-row">
                        <div className="project-image-box">
                            <img src={sadhu_nivasa} alt="Sadhu Nivas" />
                        </div>
                        <div className="project-info-box">
                            <h2>Sadhu Nivas & Annapurna Nilaya</h2>
                            <p>
                                A residential quarter for monks and a well-equipped kitchen at
                                the Ashram premises. This facility will provide the monks with a
                                peaceful environment for spiritual practice and service, while
                                ensuring wholesome meals for devotees, residents and visitors.
                            </p>
                            <div className="project-stats">
                                <div className="stat-item">
                                    <FaRulerCombined className="stat-icon" />
                                    <span className="stat-label">Total Built-up Area:</span>
                                    <span className="stat-value">5840.12 Sq. Ft.</span>
                                </div>
                                <div className="stat-item">
                                    <FaCoins className="stat-icon" />
                                    <span className="stat-label">Estimated Investment:</span>
                                    <span className="stat-value">₹2.36 Crore</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Row 2: Shrine & Auditorium */}
                    <div className="project-row">
                        <div className="project-image-box dual-images">
                            <img src={auditorium} alt="Auditorium" className="auditorium-img" />
                            <img src={shrine} alt="Shrine" className="shrine-img" />
                        </div>
                        <div className="project-info-box">
                            <h2>Shrine & Auditorium</h2>
                            <p>
                                A beautiful shrine and auditorium are being constructed to host
                                prayers, meditation, discourses, and cultural activities. The
                                shrine will serve as a spiritual center for devotees, fostering
                                inner peace and devotion. The auditorium will provide space for
                                lectures, youth programs, and community gatherings. Together,
                                they will nurture spiritual growth and social harmony.
                            </p>
                            <div className="project-stats">
                                <div className="stat-item">
                                    <FaRulerCombined className="stat-icon" />
                                    <span className="stat-label">Total Built-up Area:</span>
                                    <span className="stat-value">6984.13 Sq. Ft.</span>
                                </div>
                                <div className="stat-item">
                                    <FaCoins className="stat-icon" />
                                    <span className="stat-label">Estimated Investment:</span>
                                    <span className="stat-value">₹7.5 Crore</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Row 3: Admin & Library */}
                    <div className="project-row">
                        <div className="project-image-box">
                            <img src={admin_nilaya} alt="Administration and Library" />
                        </div>
                        <div className="project-info-box">
                            <h2>Administration & Library</h2>
                            <p>
                                An administrative block, library, guest house, and dormitory are
                                also coming up within the Ashram premises. The administrative
                                block will support the smooth functioning of all activities and
                                services. The library will house a rich collection of spiritual,
                                cultural, and educational resources for seekers and students.
                                The guest house and dormitory will offer comfortable
                                accommodation for devotees, visitors, and participants of
                                retreats, enabling them to experience the Ashram's serene
                                atmosphere.
                            </p>
                            <div className="project-stats">
                                <div className="stat-item">
                                    <FaRulerCombined className="stat-icon" />
                                    <span className="stat-label">Total Built-up Area:</span>
                                    <span className="stat-value">2781.69 Sq. Ft.</span>
                                </div>
                                <div className="stat-item">
                                    <FaCoins className="stat-icon" />
                                    <span className="stat-label">Estimated Investment:</span>
                                    <span className="stat-value">₹2 Crore</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <div className="content-divider-centered"></div>

                {/* Below Sections: Mission, Vision, Appeal, Contribution */}
                <section className="brochure-footer-sections">
                    <div className="mission-vision-row">
                        <div className="modern-card mission">
                            <div className="icon-badge"><FaBullseye /></div>
                            <h3>Mission</h3>
                            <p>To become a luminous center of spiritual harmony—where
                                seekers of all faiths experience their innate divinity, study and
                                prac ce the synthesis of Jnana, Bhak , Karma, and Yoga, and
                                transcend boundaries of creed and culture to embrace the
                                oneness of existence.
                                (Mo vated by Swami Vivekananda’s ideal of “preaching unto
                                mankind their divinity” and the goal of universal harmony)</p>
                        </div>
                        <div className="modern-card vision">
                            <div className="icon-badge"><FaLightbulb /></div>
                            <h3>Vision</h3>
                            <p>To foster individual libera on and collec ve welfare—through
                                selfless service (“service to man as worship of God”), spiritual
                                educa on, and compassionate outreach—embodying the
                                mo o Ātmano mokṣārthaṃ jagat hitāya ca: “For one’s own
                                salva on and for the welfare of the world.” Core principles
                                include recognizing the poten al divinity of every individual
                                and harmonizing diverse religious tradi ons through prac cal
                                Vedanta.</p>
                        </div>
                    </div>

                    <div className="sacred-appeal-block">
                        <div className="appeal-icon"><FaHandsHelping /></div>
                        <h2>A Sacred Appeal</h2>
                        <div className="appeal-bar"></div>
                        <p>
                            We invite you to be a part of a sacred endeavor at the
                            Ramakrishna Vivekananda Ashram.
                            A new shrine, auditorium, monks’ quarters, kitchen,
                            library, guest house, and other facili es are taking shape
                            to serve as a center for prayer, medita on, learning, and
                            service.
                            These spaces will nurture spiritual growth, provide
                            educa on, and offer hospitality to seekers and devotees
                            from all walks of life.
                            Your generous contribu on will help us to complete this
                            vision—crea ng a place where inner peace meets selfless
                            ac on.
                            Every dona on, big or small, is a step towards upli ing
                            lives and preserving the ideals of Sri Ramakrishna, Holy
                            Mother Sharada Devi, and Swami Vivekananda.
                            Join hands with us in building not just structures, but a
                            legacy of harmony, devo on, and service for genera ons
                            to come
                        </p>
                        <div className="appeal-signature">
                            <p>Yours in the service of the Lord,</p>
                            <div className="signature-name">Swami Tejasananda</div>
                            <div className="signature-title">President</div>
                            <div className="signature-org">Ramakrishna – Vivekananda Ashrama Hubballi</div>
                        </div>
                    </div>

                    <div className="bhoomi-pooja-section">
                        <div className="section-head-centered">
                            <h2>Bhoomi Puja and Vastu shanti at Vishwa Bhavakya Bhavan</h2>
                            <p>February 18-19, 2026 • Kalyan Nagar Premises</p>
                        </div>

                        <div className="bhoomi-content-row">
                            <div className="bhoomi-gallery-box">
                                <div className="gallery-main-item">
                                    <img src={bhoomi_puja} alt="Bhoomi Puja Ceremony" className="gallery-img-primary" />
                                </div>
                                <div className="gallery-main-item">
                                    <img src={shanthi_homa} alt="Vastu Shanti Homa" className="gallery-img-primary" />
                                </div>
                            </div>
                            <div className="bhoomi-text-box">
                                <p>
                                    To promote equality, peace, and togetherness, Ramakrishna Vivekananda Ashram has planned the construction of **“Vishwa Bhavakya Bhavan”** at its Kalyan Nagar premises, Hubli. The temple is expected to be completed within three years.
                                </p>
                                <p>
                                    As part of the commencement ceremonies, **Vastu Shanti Homa** was performed on 18 February 2026, followed by **Bhoomi Puja** at 8:00 a.m. on 19 February 2026, attended by heads of nearby Ramakrishna Ashramas and distinguished public achievers.
                                </p>
                                <p>
                                    On the same day, Ramakrishna Paramahamsa Jayanthi was celebrated at Kalyan Nagar Samudaya Bhavan, drawing over 300 devotees for Vishnu Sahasranama Japa, bhajans, pravachana by Swamy Tejasanandji, and prasad distribution.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="infrastructure-wrap">
                        <div className="section-head">
                            <h2>Infrastructure Contributions</h2>
                            <p>Meaningful ways to sponsor special units of the new facility</p>
                        </div>

                        <div className="contributions-chart">
                            <div className="chart-header">
                                <span className="header-item">Infrastructure Unit</span>
                                <span className="header-price">Investment Amount</span>
                            </div>

                            {[
                                { label: "Gopura (Full)", value: "₹ 30,00,000/-", weight: 100 },
                                { label: "One Room", value: "₹ 6,00,000/-", weight: 60 },
                                { label: "Parapet (Corner Gopura)", value: "₹ 5,00,000/-", weight: 55 },
                                { label: "Per Column", value: "₹ 4,00,000/-", weight: 50 },
                                { label: "Per Beam", value: "₹ 1,50,000/-", weight: 35 },
                                { label: "Gopura (Per Feet)", value: "₹ 1,50,000/-", weight: 35 },
                                { label: "Window", value: "₹ 25,000/-", weight: 20 },
                                { label: "One Step", value: "₹ 10,000/-", weight: 15 },
                                { label: "Parapet Running Length", value: "₹ 10,000/-", weight: 15 },
                                { label: "Shrine (Per Sq. Ft.)", value: "₹ 10,000/-", weight: 15 },
                                { label: "Wall (Per Sq. Ft.)", value: "₹ 5,000/-", weight: 10 },
                                { label: "Muchiige (Per Sq. Ft.)", value: "₹ 3,500/-", weight: 8 },
                                { label: "Sadhu Nivas (Per Sq. Ft.)", value: "₹ 3,000/-", weight: 7 }
                            ].map((item, idx) => (
                                <div key={idx} className="chart-row">
                                    <div className="chart-info">
                                        <span className="chart-label">{item.label}</span>
                                        <div className="chart-visual">
                                            <div className="visual-bar" style={{ width: `${item.weight}%` }}></div>
                                        </div>
                                    </div>
                                    <span className="chart-value">{item.value}</span>
                                </div>
                            ))}
                        </div>

                        <p className="tax-benefit-tag">*Applicable for 80G tax benefits</p>
                    </div>

                    <div className="donate-footer">
                        <button className="premium-donate-btn" onClick={() => navigate('/donate')}>
                            Contribute Now
                        </button>
                        <p className="sub-hint">Secure transaction via the official portal</p>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default VishwaBhavaikyaBhavana;
