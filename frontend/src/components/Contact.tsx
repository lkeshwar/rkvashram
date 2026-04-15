import React from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import './Contact.css';

const Contact: React.FC = () => {
    return (
        <div className="contact-page-container aura-bg">
            <div className="contact-hero">
                <h1>Contact Us</h1>
                <div className="hero-divider"></div>
                <p className="subtitle">Reach out for any queries or to visit the Ashrama</p>
            </div>

            <div className="contact-main">
                <div className="contact-info-grid">
                    <div className="info-item">
                        <div className="icon-wrap"><FaMapMarkerAlt /></div>
                        <h3>Address</h3>
                        <p>Ramakrishna-Vivekananda Ashrama<br />
                        Jnanakalpa, 3rd Main, 5th Cross<br />
                        Kalyananagar, Vidyanagar, Hubballi-580031.</p>
                    </div>

                    <div className="info-item">
                        <div className="icon-wrap"><FaPhoneAlt /></div>
                        <h3>Phone</h3>
                        <p>Ph: 6363396228, 9448730183<br />
                        Office: 09:00 AM – 11:30 AM | 04:30 PM – 07:30 PM</p>
                    </div>

                    <div className="info-item">
                        <div className="icon-wrap"><FaEnvelope /></div>
                        <h3>Email</h3>
                        <p>hubli.ashrama@gmail.com<br />
                        hubli@rkmm.org</p>
                    </div>

                    <div className="info-item">
                        <div className="icon-wrap"><FaClock /></div>
                        <h3>Timings</h3>
                        <p>Morning: 08:30 AM – 12:00 PM<br />
                        Evening: 04:00 PM – 08:00 PM</p>
                    </div>
                </div>

                {/* Hubballi Ashrama Map */}
                <div className="map-block">
                    <div className="map-block-header">
                        <div className="map-label-icon"><FaMapMarkerAlt /></div>
                        <div>
                            <h2>Hubballi Ashrama</h2>
                            <p>Jnanakalpa, 3rd Main, 5th Cross, Kalyananagar, Vidyanagar, Hubballi – 580031</p>
                        </div>
                    </div>
                    <div className="map-section">
                        <iframe
                            title="RKV Ashrama Hubballi Map"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3847.7818!2d75.148!3d15.352!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb8d7!2sRamakrishna-Vivekananda%20Ashrama!5e0!3m2!1sen!2sin!4v1625000000000!5m2!1sen!2sin"
                            width="100%"
                            height="420"
                            style={{ border: 0, borderRadius: '24px' }}
                            allowFullScreen
                            loading="lazy"
                        ></iframe>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
