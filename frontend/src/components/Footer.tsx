import React from 'react';
import { 
  FaWhatsapp, 
  FaFacebook, 
  FaYoutube, 
  FaMapMarkerAlt, // Location Icon
  FaEnvelope,     // Mail Icon
  FaPhoneAlt      // Call Icon
} from 'react-icons/fa';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="main-footer">
      <div className="footer-container">
        <div className="footer-column column-left">
          <h3>Visit Us</h3>
          <div className="contact-container">
            
            {/* Location Row with Icon */}
            <div className="contact-row icon-align">
              <FaMapMarkerAlt className="contact-icon" />
              <div>
                <h4 className="org-name">Ramakrishna-Vivekananda Ashrama</h4>
                <p>Jnanakalpa, 3rd Main, 5th Cross</p>
                <p>Kalyananagar, Vidyanagar, Hubballi-580031.</p>
              </div>
            </div>

            {/* Mail Row with Icon */}
            <div className="contact-row icon-align">
              <FaEnvelope className="contact-icon" />
              <h4>hubli.ashrama@gmail.com</h4>
            </div>

            {/* Phone Row with Icon */}
            <div className="contact-row icon-align">
              <FaPhoneAlt className="contact-icon" />
              <h4>Ph: 6363396228, 9448730183</h4>
            </div>

            <div className="contact-row social-trigger">
              <p>Follow Us</p>
              <div className="social-icons-wrapper">
                <a href="https://wa.me/916363396228" target="_blank" rel="noreferrer" className="social-icon wa">
                  <FaWhatsapp />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-icon fb">
                  <FaFacebook />
                </a>
                <a href="https://youtube.com" target="_blank" rel="noreferrer" className="social-icon yt">
                  <FaYoutube />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-column column-middle">
          <h3>Map Location</h3>
          <div className="map-wrapper">
            <iframe
              title="Ashrama Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3847.1536222738887!2d75.1161956!3d15.368164299999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb8d72cea873385%3A0xe3c0f2925439dd97!2sRamakrishna-Vivekananda%20Ashrama!5e0!3m2!1sen!2sin!4v1772373820305!5m2!1sen!2sin"
              width="100%"
              height="200"
              style={{ border: 0, borderRadius: '8px' }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        <div className="footer-column column-right">
          {/* Content for the right column can go here */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;