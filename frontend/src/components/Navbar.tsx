import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [showDinachari, setShowDinachari] = useState(false);

  const handleMouseEnter = (menu: string) => setActiveDropdown(menu);
  const handleMouseLeave = () => setActiveDropdown(null);

  const toggleDinachari = () => setShowDinachari(!showDinachari);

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
            <a href="mailto:info@rkvahubballi.org" className="top-link">📧 info@rkvahubballi.org</a>
            <span className="contact-divider">|</span>
            <span>📞 +91 836 223 3700</span>
          </div>
        </div>
      </div>

      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo-section">
            <div className="nav-title">
              Ramakrishna Vivekananda Ashram <br />
              <span>Hubballi</span>
            </div>
          </div>

          <ul className="nav-links">
            <li 
              className={`nav-item ${location.pathname === '/' ? 'active' : ''}`}
              onClick={() => navigate('/')}
            >
              Home
            </li>
            <li className="nav-item dropdown-trigger" 
                onMouseEnter={() => handleMouseEnter('about')} 
                onMouseLeave={handleMouseLeave}>
              About Us <span className="arrow">▾</span>
              <ul className={`dropdown-menu ${activeDropdown === 'about' ? 'show' : ''}`}>
                <li onClick={() => { navigate('/ramakrishna-order'); setActiveDropdown(null); }}>Ramakrishna Order</li>
                <li onClick={() => { navigate('/hubballi-math'); setActiveDropdown(null); }}>Hubballi Math</li>
                <li onClick={() => { 
                    if(location.pathname === '/') {
                        document.getElementById('inspiration')?.scrollIntoView({ behavior: 'smooth' });
                    } else {
                        navigate('/');
                        setTimeout(() => document.getElementById('inspiration')?.scrollIntoView({ behavior: 'smooth' }), 100);
                    }
                    setActiveDropdown(null); 
                }}>Our Inspiration</li>
              </ul>
            </li>

            <li className="nav-item dropdown-trigger" 
                onMouseEnter={() => handleMouseEnter('activities')} 
                onMouseLeave={handleMouseLeave}>
              Activities <span className="arrow">▾</span>
              <ul className={`dropdown-menu ${activeDropdown === 'activities' ? 'show' : ''}`}>
                <li onClick={() => { navigate('/spiritual-discourse'); setActiveDropdown(null); }}>Spiritual Discourse</li>
                <li onClick={() => { navigate('/education'); setActiveDropdown(null); }}>Education</li>
                <li onClick={() => { navigate('/human-excellence'); setActiveDropdown(null); }}>Human excellence</li>
                <li onClick={() => { navigate('/rural-development'); setActiveDropdown(null); }}>Rural and agricultural development</li>
              </ul>
            </li>

            <li 
              className={`nav-item ${location.pathname === '/vishwa-bhavaikya-bhavana' ? 'active' : ''}`}
              onClick={() => navigate('/vishwa-bhavaikya-bhavana')}
            >
              Vishwa Bhavaikya Bhavana
            </li>
            <li 
              className={`nav-item ${location.pathname === '/goshala' ? 'active' : ''}`}
              onClick={() => navigate('/goshala')}
            >
              Goshala
            </li>
            <li 
              className={`nav-item ${location.pathname === '/contact' ? 'active' : ''}`}
              onClick={() => navigate('/contact')}
            >
              Contact Us
            </li>
            <li className="nav-item">
              <button className="donate-btn" onClick={() => navigate('/donate')}>Donate</button>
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