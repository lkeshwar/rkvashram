import React from 'react';
import './Activities.css';
import './Goshala.css';
import cows from '../assets/cows.jpeg';
import cowsWithPeople from '../assets/cows_with_people.jpeg';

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
                        <img src={cows} alt="Cows in Goshala" />
                    </div>
                    <div className="goshala-img-box">
                        <img src={cowsWithPeople} alt="Go-Seva at Goshala" />
                    </div>
                </div>

                <section className="activity-intro">
                    <p>The Cow is revered as a symbol of life and sustenance in Indian culture. Our Goshala at Hubballi Ashrama provides a protective and nurturing environment for several cows, focused on the preservation of indigenous breeds and the production of pure dairy products for Ashrama use.</p>
                </section>

                <div className="activity-grid">
                    <div className="activity-card">
                        <h3>Preservation</h3>
                        <p>Focusing on the protection and promotion of Indian native breeds like Gir and others, known for their health benefits and resilience.</p>
                    </div>
                    <div className="activity-card">
                        <h3>Natural Farming</h3>
                        <p>Goshala provides organic manure for the Ashrama's agricultural initiatives, promoting sustainable and poison-free farming practices.</p>
                    </div>
                    <div className="activity-card">
                        <h3>Seva Opportunities</h3>
                        <p>Devotees can participate in 'Go-Seva' by offering grass, fodder, or financial support for the maintenance of the cows.</p>
                    </div>
                </div>

                <div className="goshala-bottom-block">
                    <h2>Go-Puja</h2>
                    <p>Special Go-Puja is conducted periodically to acknowledge the sacred role of cows in the spiritual and agricultural ecosystem.</p>
                </div>
            </div>
        </div>
    );
};

export default Goshala;
