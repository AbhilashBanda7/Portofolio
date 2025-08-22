import React from 'react';
import { Link } from 'react-scroll';
import { FaDownload, FaArrowRight } from 'react-icons/fa';
import Typewriter from 'typewriter-effect';
import './Home.css';
import profileImg from './WhatsApp Image 2025-07-28 at 02.43.02.jpeg';

const Home = () => {
  return (
    <section id="home">
      <div className="home-container">
        <div className="home-content">
          <p className="greeting">Hello, I'm</p>
          <h1 className="name">Abhilash Banda</h1>
          <h2 className="title">
            <Typewriter
              options={{
                strings: ['Full-Stack Developer', 'AI/ML Enthusiast', 'Problem Solver'],
                autoStart: true,
                loop: true,
                delay: 80,
                deleteSpeed: 50,
              }}
            />
          </h2>
          <p className="description">
            A passionate developer building modern web solutions with a focus on performance and user experience.
          </p>
          <div className="home-buttons">
            <a href="/Abhilash Resume 1.pdf" download className="btn btn-primary">
              <FaDownload/> Download Resume
            </a>
            <Link to="projects" smooth={true} duration={500} offset={-70} className="btn btn-secondary">
              View Projects <FaArrowRight />
            </Link>
          </div>
        </div>
        <div className="home-image">
          <img src={profileImg} alt="Abhilash Banda" />
        </div>
      </div>
    </section>
  );
};

export default Home;
