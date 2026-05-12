import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const location = useLocation();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav>
      <Link to="/" onClick={closeMenu}>LinguaConnect</Link>
      <ul className={menuOpen ? 'open' : ''}>
        <li><Link to="/" onClick={closeMenu}>Home</Link></li>
        <li><Link to="/services" onClick={closeMenu}>Courses</Link></li>
        <li><Link to="/dashboard" onClick={closeMenu}>Dashboard</Link></li>
        <li><Link to="/contact" onClick={closeMenu}>Contact</Link></li>
        <li><Link to="/login" onClick={closeMenu}>Login</Link></li>
        <li>
          <Link to="/signup" onClick={closeMenu}>
            <button className="sm-button">Sign Up</button>
          </Link>
        </li>
        <li>
          <button
            id="theme-toggle"
            className="sm-button border-button"
            onClick={toggleTheme}
          >
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>
        </li>
      </ul>
      <button className="menu-toggle" onClick={() => setMenuOpen(prev => !prev)}>
        {menuOpen ? '✕' : '☰'}
      </button>
    </nav>
  );
};

export default Navbar;
