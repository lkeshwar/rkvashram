import { useNavigate } from 'react-router-dom';
import { FaBullseye, FaLightbulb, FaHandsHelping } from 'react-icons/fa';
import './VishwaBhavaikyaBhavana.css';
import temple1 from '../assets/temple1.jpeg';
import temple2 from '../assets/temple2.jpeg';
import temple3 from '../assets/temple3.jpeg';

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
                            <img src={temple1} alt="Sadhu Nivas" />
                        </div>
                        <div className="project-info-box">
                            <h2>Sadhu Nivas & Annapurna Nilaya</h2>
                            <p>
                                A silent sanctuary for the monastic members who dedicate their lives to the service of humanity. 
                                This facility provides the necessary solitude for spiritual practices and a community kitchen 
                                (Annapurna Nilaya) to provide nutritional support to the resident monks and visiting seekers.
                            </p>
                            <div className="cost-tag">Estimated Cost: ₹2.36 Crore</div>
                        </div>
                    </div>

                    {/* Row 2: Shrine & Auditorium */}
                    <div className="project-row">
                        <div className="project-image-box">
                            <img src={temple2} alt="Shrine and Auditorium" />
                        </div>
                        <div className="project-info-box">
                            <h2>Shrine & Auditorium</h2>
                            <p>
                                The heart of the Vishwa Bhavaikya Bhavana. A grand prayer hall designed for meditation, 
                                bhajans, and deep silence. Adjacent to the shrine is a state-of-the-art auditorium 
                                that will host spiritual discourses, educational seminars, and cultural programs aimed 
                                at values-based social transformation.
                            </p>
                            <div className="cost-tag">Estimated Cost: ₹7.5 Crore</div>
                        </div>
                    </div>

                    {/* Row 3: Admin & Library */}
                    <div className="project-row">
                        <div className="project-image-box">
                            <img src={temple3} alt="Administration and Library" />
                        </div>
                        <div className="project-info-box">
                            <h2>Administration & Library</h2>
                            <p>
                                A repository of wisdom and the operational base of the Ashrama. This section will house 
                                a comprehensive library of spiritual literature, emphasizing the teachings of Sri Ramakrishna, 
                                Holy Mother Sri Sarada Devi, and Swami Vivekananda, along with modern administrative 
                                facilities to coordinate various service activities.
                            </p>
                            <div className="cost-tag">Estimated Cost: ₹2 Crore</div>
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
                            <p>To become a luminous center of spiritual harmony where seekers experience their innate divinity through Jnana, Bhakti, Karma, and Yoga.</p>
                        </div>
                        <div className="modern-card vision">
                            <div className="icon-badge"><FaLightbulb /></div>
                            <h3>Vision</h3>
                            <p>To foster individual liberation and collective welfare through selfless service—"service to man as worship of God".</p>
                        </div>
                    </div>

                    <div className="sacred-appeal-block">
                        <div className="appeal-icon"><FaHandsHelping /></div>
                        <h2>A Sacred Appeal</h2>
                        <div className="appeal-bar"></div>
                        <p>
                            We invite you to be a part of this noble endeavor. Every contribution, whether big or small, 
                            is an investment in the spiritual and cultural future of our community. Your support enables 
                            us to translate the lofty ideals of universal brotherhood into a tangible sanctuary for all.
                        </p>
                    </div>

                    <div className="infrastructure-wrap">
                        <div className="section-head">
                            <h2>Infrastructure Contributions</h2>
                            <p>Meaningful ways to sponsor special units of the new facility</p>
                        </div>
                        
                        <div className="contributions-grid">
                            <div className="contri-item">
                                <span className="label">Auditorium (Full)</span>
                                <span className="value">₹ 50,00,000/-</span>
                            </div>
                            <div className="contri-item">
                                <span className="label">Temple Gopura</span>
                                <span className="value">₹ 30,00,000/-</span>
                            </div>
                            <div className="contri-item">
                                <span className="label">Monastic Room</span>
                                <span className="value">₹ 6,00,000/-</span>
                            </div>
                            <div className="contri-item">
                                <span className="label">Prayer Column</span>
                                <span className="value">₹ 5,00,000/-</span>
                            </div>
                            <div className="contri-item">
                                <span className="label">Temple Step</span>
                                <span className="value">₹ 15,000/-</span>
                            </div>
                            <div className="contri-item">
                                <span className="label">Building Sq. Ft.</span>
                                <span className="value">₹ 5,000/-</span>
                            </div>
                        </div>
                        
                        <p className="tax-benefit-tag">*Applicable for 80G tax benefits</p>
                    </div>

                    {/* Donate Action */}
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
