import React, { useState } from 'react';
import { 
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaPython, FaJava, 
  FaDatabase, FaGithub, FaNpm, FaCode, FaBrain, FaChartBar, FaTools,FaFileWord,FaFileExcel,FaFilePowerpoint,FaLaptopCode
} from 'react-icons/fa';
import './Skills.css';

const skillsData = {
  languages: [
    { name: 'Python', level: 90, icon: <FaPython /> },
    { name: 'Java', level: 85, icon: <FaJava /> },
    { name: 'JavaScript', level: 88, icon: <FaJs /> },
    { name: 'TypeScript', level: 80, icon: <FaCode /> },
    { name: 'C', level: 75, icon: <FaCode /> },
    { name: 'R', level: 70, icon: <FaCode /> },
  ],
  core: [
    { name: 'Data Structures & Algorithms', level: 90, icon: <FaCode /> },
    { name: 'Object-Oriented Programming', level: 85, icon: <FaCode /> },
  ],
  frontend: [
    { name: 'HTML', level: 95, icon: <FaHtml5 /> },
    { name: 'CSS', level: 92, icon: <FaCss3Alt /> },
    { name: 'React.js', level: 88, icon: <FaReact /> },
    { name: 'Tailwind CSS', level: 85, icon: <FaCss3Alt /> },
  ],
  backend: [
    { name: 'Node.js', level: 85, icon: <FaNodeJs /> },
    { name: 'Express.js', level: 82, icon: <FaNodeJs /> },
    { name: 'REST APIs', level: 80, icon: <FaCode /> },
    { name: 'Flask', level: 75, icon: <FaPython /> },
  ],
  databases: [
    { name: 'MongoDB', level: 85, icon: <FaDatabase /> },
    { name: 'MySQL', level: 80, icon: <FaDatabase /> },
    { name: 'SQL', level: 82, icon: <FaDatabase /> },
  ],
  ml_ai: [
    { name: 'TensorFlow', level: 75, icon: <FaBrain /> },
    { name: 'PDE-based Feature Extraction', level: 70, icon: <FaBrain /> },
    { name: 'Z-score Analysis', level: 72, icon: <FaBrain /> },
    { name: 'Weka', level: 68, icon: <FaBrain /> },
  ],
  tools: [
    { name: 'Git & GitHub', level: 88, icon: <FaGithub /> },
    { name: 'Linux', level: 80, icon: <FaTools /> },
    // { name: 'Power BI', level: 75, icon: <FaChartBar /> },
    { name: 'Excel', level: 85, icon: <FaFileExcel /> },
    { name: 'Word', level: 85, icon: <FaFileWord /> },
    { name: 'PowerPoint', level: 85, icon: <FaFilePowerpoint /> },
    { name: 'VS Code', level: 85, icon: <FaLaptopCode /> },

  ]
};

const Skills = () => {
  const [activeTab, setActiveTab] = useState('languages');

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const categoryTitles = {
    languages: 'Languages',
    frontend: 'Frontend',
    core: 'Core Concepts',
    backend: 'Backend',
    databases: 'Databases',
    ml_ai: 'ML & AI',
    tools: 'Tools & Methods'
  };

  return (
    <section id="skills">
      <h2 className="section-title">Technical Proficiency</h2>
      <p className="section-intro">
        A showcase of my technical skills, from programming languages to modern frameworks and tools.
      </p>

      <div className="skills-container">
        <div className="skills-tabs">
          {Object.keys(skillsData).map(tabName => (
            <button 
              key={tabName}
              className={`tab-btn ${activeTab === tabName ? 'active' : ''}`}
              onClick={() => handleTabChange(tabName)}
            >
              {categoryTitles[tabName]}
            </button>
          ))}
        </div>

        <div className="skills-content-wrapper">
          {Object.keys(skillsData).map(tabName => (
            <div key={tabName} className={`skills-content ${activeTab === tabName ? 'active' : ''}`}>
              <div className="skills-grid">
                {skillsData[tabName].map((skill, index) => (
                  <div className="skill-card glass-effect" key={index}>
                    <div className="skill-icon">{skill.icon}</div>
                    <div className="skill-info">
                      <h4 className="skill-name">{skill.name}</h4>
                      {/* <div className="progress-bar-container">
                        <div 
                          className="progress-bar"
                          style={{ width: `${skill.level}%` }}
                          aria-valuenow={skill.level}
                          aria-valuemin="0"
                          aria-valuemax="100"
                        ></div>
                      </div> */}
                    </div>
                    {/* <span className="skill-level">{skill.level}%</span> */}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
