import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [showDinachari, setShowDinachari] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMouseEnter = (menu: string) => {
    if (window.innerWidth > 1024) setActiveDropdown(menu);
  };
  const handleMouseLeave = () => {
    if (window.innerWidth > 1024) setActiveDropdown(null);
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleDinachari = () => setShowDinachari(!showDinachari);

  const handleDropdownClick = (menu: string) => {
    if (window.innerWidth <= 1024) {
      setActiveDropdown(activeDropdown === menu ? null : menu);
    }
  };

  return (
    <header className="header-wrapper">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="top-bar-container">
          <div className="top-bar-item left">
            <span className="dinachari-link" onClick={toggleDinachari}>
              🕒 View Detailed Dinachari
            </span>
          </div>

          <div className="top-bar-item center">
            <strong>Visiting Hours:</strong> 8:30 AM – 12:00 PM | 4:00 PM – 8:00 PM
          </div>

          <div className="top-bar-item right">
            <a href="mailto:hubli.ashrama@gmail.com" className="top-link">📧 hubli.ashrama@gmail.com</a>
            <span className="contact-divider">|</span>
            <span>📞 +91 6363396228</span>
          </div>
        </div>
      </div>

      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo-section" onClick={() => navigate('/')}>
            <img src={logo} alt="Ramakrishna Vivekananda Ashram Logo" className="nav-logo" />
            <div className="nav-title">
              Ramakrishna Vivekananda Ashram <br />
              <span>Hubballi</span>
            </div>
          </div>

          <button className={`mobile-menu-toggle ${isMenuOpen ? 'open' : ''}`} onClick={toggleMenu}>
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>

          <ul className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
            <li
              className={`nav-item ${location.pathname === '/' ? 'active' : ''}`}
              onClick={() => { navigate('/'); setIsMenuOpen(false); }}
            >
              Home
            </li>
            <li className={`nav-item dropdown-trigger ${activeDropdown === 'about' ? 'active-drop' : ''}`}
              onMouseEnter={() => handleMouseEnter('about')}
              onMouseLeave={handleMouseLeave}
              onClick={() => handleDropdownClick('about')}>
              About Us <span className="arrow">▾</span>
              <ul className={`dropdown-menu ${activeDropdown === 'about' ? 'show' : ''}`}>
                <li onClick={(e) => { e.stopPropagation(); navigate('/ramakrishna-order'); setActiveDropdown(null); setIsMenuOpen(false); }}>Ramakrishna Order</li>
                <li onClick={(e) => { e.stopPropagation(); navigate('/hubballi-math'); setActiveDropdown(null); setIsMenuOpen(false); }}>Hubballi Math</li>
                <li onClick={(e) => {
                  e.stopPropagation();
                  if (location.pathname === '/') {
                    document.getElementById('inspiration')?.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    navigate('/');
                    setTimeout(() => document.getElementById('inspiration')?.scrollIntoView({ behavior: 'smooth' }), 100);
                  }
                  setActiveDropdown(null);
                  setIsMenuOpen(false);
                }}>Our Inspiration</li>
              </ul>
            </li>

            <li className={`nav-item dropdown-trigger ${activeDropdown === 'activities' ? 'active-drop' : ''}`}
              onMouseEnter={() => handleMouseEnter('activities')}
              onMouseLeave={handleMouseLeave}
              onClick={() => handleDropdownClick('activities')}>
              Activities <span className="arrow">▾</span>
              <ul className={`dropdown-menu ${activeDropdown === 'activities' ? 'show' : ''}`}>
                <li onClick={(e) => { e.stopPropagation(); navigate('/viveka-kirana'); setActiveDropdown(null); setIsMenuOpen(false); }}>Viveka Kirana</li>
                <li onClick={(e) => { e.stopPropagation(); navigate('/vivekananda-makkala-koota'); setActiveDropdown(null); setIsMenuOpen(false); }}>Vivekananda Makkala Koota</li>
                <li onClick={(e) => { e.stopPropagation(); navigate('/yuva-parishad'); setActiveDropdown(null); setIsMenuOpen(false); }}>Yuva Parishad</li>
                <li onClick={(e) => { e.stopPropagation(); navigate('/cultural-orientation-social-development'); setActiveDropdown(null); setIsMenuOpen(false); }}>Cultural Orientation and Social Development</li>
              </ul>
            </li>

            <li
              className={`nav-item ${location.pathname === '/vishwa-bhavaikya-bhavana' ? 'active' : ''}`}
              onClick={() => { navigate('/vishwa-bhavaikya-bhavana'); setIsMenuOpen(false); }}
            >
              Vishwa Bhavaikya Bhavana
            </li>
            <li
              className={`nav-item ${location.pathname === '/goshala' ? 'active' : ''}`}
              onClick={() => { navigate('/goshala'); setIsMenuOpen(false); }}
            >
              Goshala
            </li>
            <li
              className={`nav-item ${location.pathname === '/contact' ? 'active' : ''}`}
              onClick={() => { navigate('/contact'); setIsMenuOpen(false); }}
            >
              Contact Us
            </li>
            <li className="nav-item">
              <button className="donate-btn" onClick={() => { navigate('/donate'); setIsMenuOpen(false); }}>Donate</button>
            </li>
          </ul>
        </div>
      </nav>

      {/* Dinachari Modal */}
      {showDinachari && (
        <div className="modal-overlay" onClick={toggleDinachari}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Ashrama Dinachari</h2>
              <button className="close-btn" onClick={toggleDinachari}>&times;</button>
            </div>
            <div className="modal-body">
              <table className="dinachari-table">
                <tbody>
                  <tr><td>05:00 AM</td><td>Mangalarati & Meditation</td></tr>
                  <tr><td>06:30 AM</td><td>Vedic Chanting</td></tr>
                  <tr><td>08:30 AM - 12:00 PM</td><td><strong>Public Visiting Hours</strong></td></tr>
                  <tr><td>12:00 PM - 04:00 PM</td><td>Temple Closed</td></tr>
                  <tr><td>04:00 PM - 08:00 PM</td><td><strong>Public Visiting Hours</strong></td></tr>
                  <tr><td>06:30 PM</td><td>Sandhya Arati & Bhajan</td></tr>
                  <tr><td>08:30 PM</td><td>Temple Closes</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;