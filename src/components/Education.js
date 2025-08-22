import React from 'react';
import { FaGraduationCap, FaSchool, FaCalendarAlt, FaPercentage, FaTrophy } from 'react-icons/fa';
import './Education.css';

const educationData = [
  {
    degree: "Bachelor of Technology in Information Technology",
    institution: "VNR Institute of Engineering and Technology",
    period: "2022 - 2026",
    grade: "8.9 CGPA",
    description: "Focusing on full-stack development, data structures, and AI. Active in hackathons and tech communities."
  },
  {
    degree: "Intermediate",
    institution: "Narayana Junior College",
    period: "2020 - 2022",
    grade: "98.3%",
    description: "Specialized in Mathematics, Physics, and Chemistry, achieving a high standard of academic excellence."
  },
  {
    degree: "High School",
    institution: "DPS Hyderabad",
    period: "2019 - 2020",
    grade: "10.0 CGPA",
    description: "Graduated with a perfect CGPA, building a strong foundation for future studies."
  }
];

const achievementsData = [
  {
    title: "ACM Problem Setter",
    description: "Created algorithmic problems for campus coders."
  },
  {
    title: "Finalist, CodeNox 2.0",
    description: "Recognized for coding and team collaboration."
  },
  {
    title: "Top 10%, Turing Hunt",
    description: "Placed in a national-level coding contest."
  },
  {
    title: "Semi-Finalist, Webathon 2.0",
    description: "Frontend development recognition by ACM × GDSC."
  }
];

const Education = () => {
  return (
    <section id="education">
      <h2 className="section-title">My Journey</h2>
      <p className="section-intro">
        A timeline of my academic and professional milestones, highlighting my passion for learning and growth.
      </p>
      <div className="education-container">
        <div className="education-timeline">
          {educationData.map((edu, index) => (
            <div className="timeline-item" key={index}>
              <div className="timeline-dot"></div>
              <div className="timeline-content glass-effect">
                <span className="timeline-period">{edu.period}</span>
                <h3 className="timeline-degree">{edu.degree}</h3>
                <h4 className="timeline-institution">{edu.institution}</h4>
                <p className="timeline-grade"><FaGraduationCap /> {edu.grade}</p>
                <p className="timeline-description">{edu.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="achievements-section">
          <h3 className="achievements-title">Key Achievements</h3>
          <div className="achievements-grid">
            {achievementsData.map((ach, index) => (
              <div className="achievement-card glass-effect" key={index}>
                <div className="achievement-icon-wrapper">
                  <FaTrophy className="achievement-icon" />
                </div>
                <div className="achievement-details">
                  <h4>{ach.title}</h4>
                  <p>{ach.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
