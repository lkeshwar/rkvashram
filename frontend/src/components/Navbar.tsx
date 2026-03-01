import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Left Side: Logo and Branding */}
        <div className="nav-logo-section">
          {/* <img 
            src="/path-to-your-logo.png" 
            alt="Logo" 
            className="nav-logo-img" 
          /> */}
          <div className="nav-title">
            Ramakrishna Math & <br />
            Ramakrishna Mission, Hubli
          </div>
        </div>

        {/* Right Side: Navigation Links */}
        <ul className="nav-links">
          <li className="nav-item">Home</li>
          <li className="nav-item">About Us ▾</li>
          <li className="nav-item">Activities ▾</li>
          <li className="nav-item">Events</li>
          <li className="nav-item">Join Us</li>
          <li className="nav-item">Downloads</li>
          <li className="nav-item">Contact Us</li>
          <li className="nav-item" style={{ backgroundColor: '#b33939', padding: '5px 10px', borderRadius: '4px' }}>
            Donate Now
          </li>
          <li className="nav-item">🔍</li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;