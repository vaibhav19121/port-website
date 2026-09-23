import { Link } from 'react-router-dom';
import { personalInfo } from '../data/portfolioData';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">Vaibhav Mehar</Link>
            <p>Software Engineer building production React Native apps for iOS and Android.</p>
          </div>
          <div className="footer-links-group">
            <h4>Pages</h4>
            <Link to="/">Home</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/experience">Experience</Link>
            <Link to="/blogs">Blogs</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="footer-links-group">
            <h4>Connect</h4>
            <a href={`mailto:${personalInfo.email}`}>Email</a>
            <a href={personalInfo.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={`tel:${personalInfo.phone.replace(/\s/g, '')}`}>Phone</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Vaibhav Mehar</p>
          <p>{personalInfo.location}</p>
        </div>
      </div>
    </footer>
  );
}
