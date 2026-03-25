import React from 'react';
import './RamakrishnaOrder.css';

const RamakrishnaOrder: React.FC = () => {
    return (
        <div className="order-container aura-bg">
            <div className="order-hero">
                <h1>Ramakrishna Order</h1>
                <div className="hero-divider"></div>
                <p className="subtitle">The Twin Organizations: Ramakrishna Math and Ramakrishna Mission</p>
            </div>

            <div className="order-content">
                <section className="order-section">
                    <h2>Motto</h2>
                    <p className="motto-text">"Atmano mokshartham jagad hitaya cha"</p>
                    <p className="motto-desc">For one's own salvation and for the welfare of the world.</p>
                </section>

                <div className="order-grid">
                    <div className="order-card">
                        <h3>Ramakrishna Math</h3>
                        <p>A monastic organization for men, focused on spiritual growth, scriptural study, and the realization of God through selfless service and meditation.</p>
                    </div>
                    <div className="order-card">
                        <h3>Ramakrishna Mission</h3>
                        <p>A registered society in which monks and lay devotees cooperate in conducting various forms of humanitarian service and social activities.</p>
                    </div>
                </div>

                <section className="order-history">
                    <h2>Our Legacy</h2>
                    <p>Founded by Swami Vivekananda, the chief disciple of Sri Ramakrishna Paramahansa, the Order has its headquarters at Belur Math, West Bengal. It draws inspiration from the life and teachings of Sri Ramakrishna, who taught the harmony of all religions and the divinity of the human soul.</p>
                    <p>The organizations carry out their work through more than 200 branch centers across India and all over the world, focusing on Education, Health care, Rural Development, and Spiritual upliftment.</p>
                </section>
            </div>
        </div>
    );
};

export default RamakrishnaOrder;
