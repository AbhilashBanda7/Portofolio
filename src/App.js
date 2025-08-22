import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { FaGithub, FaLinkedin, FaInstagram, FaFacebook, FaBars, FaTimes, FaHtml5, FaCss3Alt, FaJsSquare, FaReact, FaNodeJs, FaPython, FaBrain, FaDatabase, FaCode, FaSitemap, FaNpm , FaJava, FaJs ,FaGraduationCap,FaCertificate,FaLaptopCode,FaBug,FaTools,FaChartBar,FaPen,FaBook,FaBookOpen,FaBookReader} from 'react-icons/fa';
import Home from './components/Home';
import About from './components/About';
import Education from './components/Education';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';
import logo from './logo2.png';

const App = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setShowMobileMenu(!showMobileMenu);
  };

  const closeMobileMenu = () => {
    setShowMobileMenu(false);
  };

  const techIcons = [
    <FaHtml5 />, <FaCss3Alt />, <FaJsSquare />, <FaReact />, <FaNodeJs />, 
    <FaPython />, <FaBrain />, <FaDatabase />, <FaCode />, <FaSitemap />,
    <FaNpm />, <FaJava />, <FaJs /> , <FaGraduationCap /> , <FaCertificate /> , <FaLaptopCode /> , <FaBug /> , <FaTools /> , <FaChartBar /> , <FaPen /> , <FaBook /> , <FaBookOpen /> , <FaBookReader />
  ];

  return (
    <div className="app-container">
      <div className="floating-objects">
        {[...Array(20)].map((_, i) => (
          <div className="shape" key={i} style={{ left: `${Math.random() * 95}vw`, animationDelay: `${Math.random() * 15}s`, animationDuration: `${10 + Math.random() * 20}s` }}>
            {techIcons[Math.floor(Math.random() * techIcons.length)]}
          </div>
        ))}
      </div>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-brand">
          <Link to="home" smooth={true} duration={500} onClick={closeMobileMenu}>
            <img src={logo} alt="Logo" className="logo-img" />
          </Link>
        </div>
        
        <ul className={`navbar-links ${showMobileMenu ? 'active' : ''}`}>
          <li><Link to="home" smooth={true} duration={500} offset={-80} onClick={closeMobileMenu} activeClass="active" spy={true}>Home</Link></li>
          <li><Link to="about" smooth={true} duration={500} offset={-80} onClick={closeMobileMenu} activeClass="active" spy={true}>About</Link></li>
          <li><Link to="education" smooth={true} duration={500} offset={-80} onClick={closeMobileMenu} activeClass="active" spy={true}>Education</Link></li>
          <li><Link to="projects" smooth={true} duration={500} offset={-80} onClick={closeMobileMenu} activeClass="active" spy={true}>Projects</Link></li>
          <li><Link to="certificates" smooth={true} duration={500} offset={-80} onClick={closeMobileMenu} activeClass="active" spy={true}>Certificates</Link></li>
          <li><Link to="skills" smooth={true} duration={500} offset={-80} onClick={closeMobileMenu} activeClass="active" spy={true}>Skills</Link></li>
          <li><Link to="contact" smooth={true} duration={500} offset={-50} onClick={closeMobileMenu} activeClass="active" spy={true}>Contact</Link></li>
          <li className="social-icons-mobile">
            <a href="https://github.com/AbhilashBanda7" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
            <a href="https://linkedin.com/in/abhilash-banda-50361627a" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
            <a href="https://www.instagram.com/abhilash_banda7/" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
            <a href="https://www.facebook.com/abhilash.banda.5/" target="_blank" rel="noopener noreferrer"><FaFacebook /></a>
          </li>
        </ul>
        
        <div className="social-icons-desktop">
          <a href="https://github.com/AbhilashBanda7" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
          <a href="https://linkedin.com/in/abhilash-banda-50361627a" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
          <a href="https://www.instagram.com/abhilash_banda7/" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
          <a href="https://www.facebook.com/abhilash.banda.5/" target="_blank" rel="noopener noreferrer"><FaFacebook /></a>
        </div>
        
        <div className={`mobile-menu-btn ${showMobileMenu ? 'active' : ''}`} onClick={toggleMobileMenu}>
          {showMobileMenu ? <FaTimes /> : <FaBars />}
        </div>
      </nav>

      <main>
        <Home />
        <About />
        <Education />
        <Projects />
        <Certificates />
        <Skills />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
};

export default App;
