import React from 'react';
import { FaCode, FaLaptopCode, FaDatabase, FaBrain, FaGraduationCap, FaStar, FaBriefcase } from 'react-icons/fa';
import './About.css';
import profileImg from './WhatsApp Image 2025-07-28 at 18.13.02.jpeg';
const About = () => {
  return (
    <section id="about">
      <h2 className="section-title">About Me</h2>
      <div className="about-container">
        <img src={profileImg} alt="Abhilash Banda" className="about-image" />
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a passionate and results-driven developer with a knack for building modern, responsive web applications. My journey in tech is fueled by a desire to solve real-world problems and create exceptional user experiences.
            </p>
          </div>

          <div className="info-cards">
            <div className="info-card glass-effect">
              <FaGraduationCap className="info-icon" />
              <h4>Education</h4>
              <p>B.Tech in IT</p>
            </div>
            <div className="info-card glass-effect">
              <FaStar className="info-icon" />
              <h4>CGPA</h4>
              <p>8.9 / 10</p>
            </div>
            {/* <div className="info-card glass-effect">
              <FaBriefcase className="info-icon" />
              <h4>Experience</h4>
              <p>Full-Stack Projects</p>
            </div> */}
          </div>

          <div className="skills-grid">
            <div className="skill-category glass-effect">
              <div className="skill-header">
                <FaCode className="skill-icon" />
                <p>Languages</p>
              </div>
              <ul className="skill-list">
                <li>Python</li>
                <li>Java</li>
                <li>JavaScript</li>
              </ul>
            </div>
            <div className="skill-category glass-effect">
              <div className="skill-header">
                <FaLaptopCode className="skill-icon" />
                <p>Web Dev</p>
              </div>
              <ul className="skill-list">
                <li>MERN Stack</li>
                <li>React.js</li>
                <li>Node.js</li>
              </ul>
            </div>
            <div className="skill-category glass-effect">
              <div className="skill-header">
                <FaDatabase className="skill-icon" />
                <p>Databases</p>
              </div>
              <ul className="skill-list">
                <li>MongoDB</li>
                <li>MySQL</li>
                <li>SQL</li>
              </ul>
            </div>
            <div className="skill-category glass-effect">
              <div className="skill-header">
                <FaBrain className="skill-icon" />
                <p>AI/ML</p>
              </div>
              <ul className="skill-list">
                <li>TensorFlow</li>
                <li>Scikit-learn</li>
                <li>NLP</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
