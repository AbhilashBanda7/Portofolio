import React, { useState } from 'react';
import { FaGithub, FaExternalLinkAlt, FaLaptopCode, FaBrain, FaProjectDiagram, FaCode, FaLock, FaLeaf, FaHospital, FaAddressBook,FaCreditCard } from 'react-icons/fa';
import './Projects.css';

const projects = [
    {
        id: 1,
        title: "Early Warning System for DDoS Detection",
        description: "Full-stack app using Python, Flask, and React.js to detect and classify DDoS traffic in real-time. Implemented PDE-based feature extraction and Z-score analysis with real-time dashboards, alert classification, and REST APIs.",
        tech: ['Python', 'Flask', 'React.js', 'Machine Learning', 'REST API'],
        github: "https://github.com/AbhilashBanda7/DDoSAlertX",
        live: "http://ddosalertx.onrender.com",
        live2: null,
        category: 'ML',
        icon: <FaLock />,
    },
    {
        id: 2,
        title: "GoFarm – Smart Farming Platform",
        description: "AI-powered farming platform with ML crop prediction and a voice assistant for farming queries. Built with TensorFlow integration and React.js UI. Implemented JWT-authenticated marketplace for agricultural trading.",
        tech: ['React', 'TensorFlow', 'JWT', 'Machine Learning','Python','Node.js','Express.js','MongoDB'],
        github: "https://github.com/AbhilashBanda7/goFarm",
        live: null,
        live2: null,
        category: 'Ai',
        icon: <FaLeaf />
    },
    {
        id: 3,
        title: "MediConnect – Healthcare Platform",
        description: "Architected a full-scale MERN healthcare platform with distinct Patient, Doctor, and Admin portals to streamline consultations. Engineered real-time chat with Socket.io, a secure JWT backend, and built complex React/Redux frontends for a seamless, role-based user experience.",
        tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT', 'Socket.io', 'Redux', 'Cloudinary'],
        github: "https://github.com/AbhilashBanda7/MediConnect",
        live: "https://mediconnectdashboard.onrender.com/",
        live2: "https://mediconnectpatient.onrender.com/",
        category: 'Web',
        icon: <FaHospital />
    },
    {
        id: 4,
        title: "Banking System",
        description: "Developed an object-oriented banking application in Java, implementing a HashMap to ensure efficient, constant-time (O(1)) storage and retrieval of customer accounts by their unique ID.Designed a modular system using Customer and Transaction classes, utilizing a LinkedList to maintain a detailed and chronological transaction history for each account.",
        tech: ['Java', 'Data Structures', 'Algorithms', 'HashMap','LinkedList'],
        github: null,
        live: null,
        live2: null,
        category: 'Other',
        icon: <FaCreditCard />
    }
];

const Projects = () => {
  const [filter, setFilter] = useState('all');

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category.toLowerCase() === filter);

  const getProjectIcon = (category) => {
    switch (category) {
      case 'Web':
        return <FaHospital />;
      case 'ML':
        return <FaLock />;
      case 'Ai':
        return <FaLeaf />;
      case 'Other':
        return <FaAddressBook />;
      default:
        return <FaCode />;
    }
  };

  return (
    <section id="projects">
      <h2 className="section-title">My Projects</h2>
      <div className="projects-intro">
        <p>
          Here are some of the key projects I've developed, showcasing my skills in web development, machine learning, and problem-solving. Each project reflects my passion for creating efficient and innovative solutions to real-world problems.
        </p>
      </div>

      {/* <div className="projects-filter">
        <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All</button>
        <button className={`filter-btn ${filter === 'web' ? 'active' : ''}`} onClick={() => setFilter('web')}>Web</button>
        <button className={`filter-btn ${filter === 'other' ? 'active' : ''}`} onClick={() => setFilter('other')}>Other</button>
      </div> */}
      
      <div className="projects-flex"> 
      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <div className="project-card glass-effect" key={project.id}>
            <div className="project-header">
              <div className="project-icon">
                {/* {getProjectIcon(project.category)} */}
                {project.icon}
              </div>
              <div className="project-links">
                {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer"><FaGithub /></a>}
                {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer"><FaExternalLinkAlt /></a>}
                {project.live2 && <a href={project.live2} target="_blank" rel="noopener noreferrer"><FaExternalLinkAlt /></a>}
              </div>
            </div>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
            </div>
            <div className="project-tech">
              {project.tech.map((tech, index) => (
                <span className="tech-tag" key={index}>{tech}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
};

export default Projects;
