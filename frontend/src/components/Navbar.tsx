import { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  // Track which dropdown is currently active
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  // Helper functions for mouse interaction
  const handleMouseEnter = (menu: string) => setActiveDropdown(menu);
  const handleMouseLeave = () => setActiveDropdown(null);

  return (
    <nav className="navbar">
      <div className="nav-container">

        {/* Left Side: Branding */}
        <div className="nav-logo-section">
          <div className="nav-title">
            Ramakrishna Math & <br />
            <span>Ramakrishna Mission, Hubballi</span>
          </div>
        </div>

        {/* Right Side: Navigation Links */}
        <ul className="nav-links">
          <li className="nav-item">Home</li>

          {/* About Us Dropdown */}
          <li
            className="nav-item dropdown-trigger"
            onMouseEnter={() => handleMouseEnter('about')}
            onMouseLeave={handleMouseLeave}
          >
            About Us <span className="arrow">▾</span>
            <ul className={`dropdown-menu ${activeDropdown === 'about' ? 'show' : ''}`}>
              <li>Our History</li>
              <li>Universal Temple</li>
              <li>President's Message</li>
              <li>Monastic Lineage</li>
            </ul>
          </li>

          {/* Activities Dropdown */}
          <li
            className="nav-item dropdown-trigger"
            onMouseEnter={() => handleMouseEnter('activities')}
            onMouseLeave={handleMouseLeave}
          >
            Activities <span className="arrow">▾</span>
            <ul className={`dropdown-menu ${activeDropdown === 'activities' ? 'show' : ''}`}>
              <li>Medical Services</li>
              <li>Educational & Youth</li>
              <li>Spiritual Classes</li>
              <li>Relief Work</li>
            </ul>
          </li>

          <li className="nav-item">Events</li>
          <li className="nav-item">Join Us</li>
          <li className="nav-item">Contact Us</li>

          {/* Professional Donate Button */}
          <li className="nav-item">
            <button className="donate-btn">Donate</button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;