import React from 'react';
import './Footer.css';
import { FaGithub, FaLinkedin, FaInstagram, FaFacebook, FaHeart, FaArrowUp } from 'react-icons/fa';
import { Link } from 'react-scroll';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="scroll-top">
        <Link to="home" smooth={true} duration={500} offset={-80}>
          <FaArrowUp />
        </Link>
      </div>
      
      <div className="footer-content">
        <div className="footer-logo">
          <h3>Abhilash Banda</h3>
          <p>Full-Stack Developer & Problem Solver</p>
        </div>
        
        <div className="footer-links">
          <h4>Quick Links</h4>
          <div className="quick-nav">
            <Link to="about" smooth={true} duration={500} offset={-80}>About</Link>
            <Link to="projects" smooth={true} duration={500} offset={-80}>Projects</Link>
            <Link to="certificates" smooth={true} duration={500} offset={-80}>Certificates</Link>
            <Link to="skills" smooth={true} duration={500} offset={-80}>Skills</Link>
            <Link to="contact" smooth={true} duration={500} offset={-50}>Contact</Link>
          </div>
        </div>
        
        <div className="footer-social">
          <h4>Connect With Me</h4>
          <div className="social-icons">
            <a href="https://github.com/AbhilashBanda7" target="_blank" rel="noopener noreferrer">
              <FaGithub />
            </a>
            <a href="https://linkedin.com/in/abhilash-banda-50361627a" target="_blank" rel="noopener noreferrer">
              <FaLinkedin />
            </a>
            <a href="https://www.instagram.com/abhilash_banda7/" target="_blank" rel="noopener noreferrer">
              <FaInstagram />
            </a>
            <a href="https://www.facebook.com/abhilash.banda.5/" target="_blank" rel="noopener noreferrer">
              <FaFacebook />
            </a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>© {currentYear} Abhilash Banda. All Rights Reserved.</p>
        {/* <p className="made-with">
          Made with <FaHeart className="heart-icon" /> using React
        </p> */}
      </div>
    </footer>
  );
};

export default Footer;
