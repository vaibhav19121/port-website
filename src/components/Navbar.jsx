import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Download } from 'lucide-react';
import resumePDF from '../assets/pdf/Vaibhav_Mehar_Resume.pdf';
import ThemeToggle from './ThemeToggle';
import './Navbar.css';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/projects', label: 'Projects' },
  { path: '/experience', label: 'Experience' },
  { path: '/blogs', label: 'Blogs' },
  { path: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [menuOpen]);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner container">
        <Link to="/" className="nav-logo">
          Vaibhav Mehar
        </Link>

        <ul className="nav-links">
          {navLinks.map(link => (
            <li key={link.path}>
              <Link
                to={link.path}
                className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <ThemeToggle />

        <a 
          href={resumePDF} 
          download="Vaibhav_Mehar_Resume.pdf"
          className="btn btn-outline btn-sm nav-cta"
        >
          <Download size={14} />
          Resume
        </a>

        <a href="mailto:vaibhavmehar16@gmail.com" className="btn btn-primary btn-sm nav-cta">
          Get in touch
        </a>

        <button
          className={`hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {navLinks.map(link => (
          <Link
            key={link.path}
            to={link.path}
            className={`mobile-link ${location.pathname === link.path ? 'active' : ''}`}
          >
            {link.label}
          </Link>
        ))}
        <a 
          href={resumePDF}
          download="Vaibhav_Mehar_Resume.pdf"
          className="mobile-link"
          style={{display: 'flex', alignItems: 'center', gap: '8px'}}
        >
          <Download size={16} />
          Resume
        </a>
        <a 
          href="mailto:vaibhavmehar16@gmail.com" 
          className="btn btn-primary" 
          style={{marginTop: '24px', width: '100%'}}
        >
          Get in touch
        </a>
      </div>
    </nav>
  );
}
