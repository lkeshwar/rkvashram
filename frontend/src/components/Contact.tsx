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
                        <p>Ramakrishna Vivekananda Ashrama<br />
                        Keshwapur, Hubballi<br />
                        Dharwad, Karnataka 580023, India</p>
                    </div>

                    <div className="info-item">
                        <div className="icon-wrap"><FaPhoneAlt /></div>
                        <h3>Phone</h3>
                        <p>+91 (836) 223 3700<br />
                        Office: 09:00 AM – 11:30 AM | 04:30 PM – 07:30 PM</p>
                    </div>

                    <div className="info-item">
                        <div className="icon-wrap"><FaEnvelope /></div>
                        <h3>Email</h3>
                        <p>info@rkvahubballi.org<br />
                        hubli@rkmm.org</p>
                    </div>

                    <div className="info-item">
                        <div className="icon-wrap"><FaClock /></div>
                        <h3>Timings</h3>
                        <p>Morning: 08:30 AM – 12:00 PM<br />
                        Evening: 04:00 PM – 08:00 PM</p>
                    </div>
                </div>

                <div className="map-section">
                    <iframe 
                        title="RKV Ashrama Hubballi Map"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m12!1m3!1d15383.56455551325!2d75.145037!3d15.352458000000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb8d72855555555%3A0xe5a3e104191d9061!2sRamakrishna%20Vivekananda%20Ashram!5e0!3m2!1sen!2sin!4v1711388123456!5m2!1sen!2sin" 
                        width="100%" 
                        height="450" 
                        style={{ border: 0, borderRadius: '30px' }} 
                        allowFullScreen 
                        loading="lazy"
                    ></iframe>
                </div>
            </div>
        </div>
    );
};

export default Contact;
