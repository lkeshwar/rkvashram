import { useNavigate } from 'react-router-dom';
import {
  FaWhatsapp,
  FaFacebook,
  FaYoutube,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaClock,
  FaLink
} from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const navigate = useNavigate();

  return (
    <footer className="main-footer">
      <div className="footer-container">
        {/* Column 1: Visit Us */}
        <div className="footer-column column-left">
          <h3>Visit Us</h3>
          <div className="contact-container">
            <div className="contact-row icon-align">
              <FaMapMarkerAlt className="contact-icon" />
              <div>
                <h4 className="org-name">Ramakrishna-Vivekananda Ashrama</h4>
                <p>Jnanakalpa, 3rd Main, 5th Cross</p>
                <p>Kalyananagar, Vidyanagar, Hubballi-580031.</p>
              </div>
            </div>

            <div className="contact-row icon-align">
              <FaEnvelope className="contact-icon" />
              <p className="contact-text">hubli.ashrama@gmail.com</p>
            </div>

            <div className="contact-row icon-align">
              <FaPhoneAlt className="contact-icon" />
              <p className="contact-text">Ph: 6363396228, 9448730183</p>
            </div>

            <div className="contact-row social-trigger">
              <p>Follow Us</p>
              <div className="social-icons-wrapper">
                <a href="https://wa.me/916363396228" target="_blank" rel="noreferrer" className="social-icon wa"><FaWhatsapp /></a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-icon fb"><FaFacebook /></a>
                <a href="https://youtube.com" target="_blank" rel="noreferrer" className="social-icon yt"><FaYoutube /></a>
              </div>
            </div>
          </div>
        </div>

        {/* Column 2: Map */}
        <div className="footer-column column-middle">
          <h3>Location Map</h3>
          <div className="map-wrapper">
            <iframe
              title="Ashrama Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3847.7818!2d75.148!3d15.352!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb8d7!2sRamakrishna-Vivekananda%20Ashrama!5e0!3m2!1sen!2sin!4v1625000000000!5m2!1sen!2sin"
              width="100%"
              height="200"
              style={{ border: 0, borderRadius: '15px' }}
              allowFullScreen={true}
              loading="lazy"
            ></iframe>
          </div>
        </div>

        {/* Column 3: Opening Hours & Links */}
        <div className="footer-column column-right">
          <h3>Ashrama Hours</h3>
          <div className="hours-container">
            <div className="hour-row">
              <FaClock className="contact-icon" />
              <div>
                <p className="hour-label">Morning Hours</p>
                <p className="hour-time">8:30 AM – 12:00 PM</p>
              </div>
            </div>
            <div className="hour-row">
              <FaClock className="contact-icon" />
              <div>
                <p className="hour-label">Evening Hours</p>
                <p className="hour-time">4:00 PM – 8:00 PM</p>
              </div>
            </div>
          </div>
          
          <div className="footer-links">
             <div className="link-item" onClick={() => navigate('/vishwa-bhavaikya-bhavana')}>
                <FaLink className="link-icon" />
                <span className="footer-nav-link">Vishwa Bhavaikya Bhavana</span>
             </div>
             <div className="link-item" onClick={() => navigate('/donate')}>
                <FaLink className="link-icon" />
                <span className="footer-nav-link">Sponsorship & Donations</span>
             </div>
          </div>
        </div>
      </div>

      {/* Full Width Bottom Row */}
      <div className="footer-bottom">
        <a
          href="https://yourwebsite.com"
          target="_blank"
          rel="noopener noreferrer"
          className="copyright-link"
        >
          <p>© {currentYear} Ramakrishna-Vivekananda Ashrama, Hubballi. All Rights Reserved.</p>
        </a>
      </div>
    </footer>
  );
};

export default Footer;