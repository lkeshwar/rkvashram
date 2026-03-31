import { FaBiohazard, FaLeaf, FaHandsHelping, FaOm } from 'react-icons/fa';
import './Activities.css';
import './Goshala.css';
import cows from '../assets/cows.jpeg';
import cowsWithPeople from '../assets/cows_with_people.jpeg';
import goshalaHouse from '../assets/goshala_house.png';
import goshalaWithPeople from '../assets/goshala_with_people.png';
import tadasaAshram from '../assets/tadasa_ashrama.jpeg';

const Goshala: React.FC = () => {
    return (
        <div className="activity-container aura-bg">
            <div className="activity-hero">
                <h1>Swami Vivekananda Goshala</h1>
                <div className="hero-divider"></div>
                <p className="subtitle">Caring for the Divine Mother and Native Cow Breeds</p>
            </div>

            <div className="activity-content">
                <div className="goshala-images-grid">
                    <div className="goshala-img-box">
                        <img src={goshalaHouse} alt="Goshala Facility" />
                        <div className="goshala-caption">Swami Vivekananda Goshala Facility</div>
                    </div>
                    <div className="goshala-img-box">
                        <img src={cows} alt="Cows in Goshala" />
                        <div className="goshala-caption">Nurturing Native Breeds</div>
                    </div>
                    <div className="goshala-img-box">
                        <img src={cowsWithPeople} alt="Go-Seva at Goshala" />
                        <div className="goshala-caption">Traditional Go-Seva Rituals</div>
                    </div>
                    <div className="goshala-img-box">
                        <img src={goshalaWithPeople} alt="Goshala Interaction" />
                        <div className="goshala-caption">Devotees at Goshala</div>
                    </div>
                </div>

                <section className="activity-intro">
                    <p>The Cow is revered as a symbol of life and sustenance in Indian culture. Our Goshala at Hubballi Ashrama provides a protective and nurturing environment for several cows, focused on the preservation of indigenous breeds and the production of pure dairy products for Ashrama use.</p>
                </section>

                <div className="activity-grid">
                    <div className="activity-card">
                        <div className="card-icon-box">
                            <FaBiohazard className="card-icon" />
                        </div>
                        <h3>Preservation</h3>
                        <p>Focusing on the protection and promotion of Indian native breeds like Gir and others, known for their health benefits and resilience.</p>
                    </div>
                    <div className="activity-card">
                        <div className="card-icon-box">
                            <FaLeaf className="card-icon" />
                        </div>
                        <h3>Natural Farming</h3>
                        <p>Goshala provides organic manure for the Ashrama's agricultural initiatives, promoting sustainable and poison-free farming practices.</p>
                    </div>
                    <div className="activity-card">
                        <div className="card-icon-box">
                            <FaHandsHelping className="card-icon" />
                        </div>
                        <h3>Seva Opportunities</h3>
                        <p>Devotees can participate in 'Go-Seva' by offering grass, fodder, or financial support for the maintenance of the cows.</p>
                    </div>
                </div>

                <div className="goshala-bottom-block">
                    <FaOm className="om-icon" />
                    <h2>Go-Puja</h2>
                    <p>Special Go-Puja is conducted periodically to acknowledge the sacred role of cows in the spiritual and agricultural ecosystem.</p>
                </div>

                <div className="tadasa-ashrama-section">
                    <div className="tadasa-header">
                        <h2>Tadasa Ashrama</h2>
                        <div className="hero-divider"></div>
                    </div>
                    
                    <div className="tadasa-content">
                        <div className="tadasa-img-box">
                            <img src={tadasaAshram} alt="Tadasa Ashrama Prayer Hall" />
                            <div className="image-caption">Exterior view of the prayer hall dedicated to the revered deity of the kshetra</div>
                        </div>
                        
                        <div className="camp-details-card">
                            <div className="camp-tag">Upcoming Program</div>
                            <h3>Sanskara Development Camp</h3>
                            <div className="camp-date">🗓️ 05-04-2026 to 16-04-2026</div>
                            <p>A transformative Sanskara Development Camp for children aged 9 to 15 years. The camp focuses on character building, spiritual values, and cultural awareness in the serene environment of Tadasa Ashrama.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Goshala;
