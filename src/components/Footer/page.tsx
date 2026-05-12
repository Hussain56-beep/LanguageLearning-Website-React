import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer>
      <div className="footer-container">
        <div>
          <h2>LinguaConnect</h2>
          <p>Your journey to fluency starts here. Learn languages interactively with native speakers and global community.</p>
        </div>
        <div>
          <h2>Quick Links</h2>
          <Link to="/">Home</Link>
          <Link to="/services">Courses</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h2>Account</h2>
          <Link to="/login">Login</Link>
          <Link to="/signup">Sign Up</Link>
        </div>
        <div>
          <h2>Legal</h2>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </div>
      <p>&copy; 2026 LinguaConnect. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
