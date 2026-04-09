import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import './Navbar.css';
import ThemeToggle from '../common/ThemeToggle';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', to: 'home' },
    { name: 'About', to: 'about' },
    { name: 'Projects', to: 'projects' },
    { name: 'Experience', to: 'experience' },
    { name: 'Achievements', to: 'achievements' },
    { name: 'Contact', to: 'contact' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <div className="logo">
          <Link to="home" smooth={true} duration={500}>
            <span>S</span>enapati
          </Link>
        </div>

        <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
          {navLinks.map((link, index) => (
            <li key={index}>
              <Link
                activeClass="active-link"
                to={link.to}
                spy={true}
                smooth={true}
                offset={-70}
                duration={500}
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <div
            className="theme-toggle-wrapper"
            role="presentation"
            onClick={() => setMenuOpen(false)}
          >
            <ThemeToggle />
          </div>

          <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            <span className={`bar ${menuOpen ? 'bar1' : ''}`}></span>
            <span className={`bar ${menuOpen ? 'bar2' : ''}`}></span>
            <span className={`bar ${menuOpen ? 'bar3' : ''}`}></span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
