import React, { useState } from 'react';
import { FaAward, FaCertificate, FaSearch, FaTimes } from 'react-icons/fa';
import './Certificates.css';

const certificates = [
  {
    id: 1,
    title: "Python Basic Certificate",
    organization: "HackerRank",
    date: "2023",
    image: "/python_basic certificate.jpg",
    category: "programming"
  },
  {
    id: 2,
    title: "Advanced Java Certification",
    organization: "Udemy",
    date: "2023",
    image: "/Java udemy.jpg",
    category: "programming"
  },
  {
    id: 3,
    title: "MERN Stack Development",
    organization: "Udemy",
    date: "2023",
    image: "/web certificate udemy.jpg",
    category: "web"
  },
  {
    id: 4,
    title: "SQL Advanced Certificate",
    organization: "HackerRank",
    date: "2023",
    image: "/sql_advanced certificate.jpg",
    category: "database"
  },
  {
    id: 5,
    title: "Ethical Hacking",
    organization: "Udemy",
    date: "2023",
    image: "/Ethical Hacking udemy.jpg",
    category: "security"
  },
  {
    id: 6,
    title: "Cyber Security",
    organization: "Udemy",
    date: "2023",
    image: "/Cyber Udemy.jpg",
    category: "security"
  },
  {
    id: 7,
    title: "IoT Hackathon",
    organization: "VJIET",
    date: "2023",
    image: "/IOT Hackathon.jpg",
    category: "achievement"
  },
  {
    id: 8,
    title: "Webathon 2.0",
    organization: "ACM × GDSC",
    date: "2023",
    image: "/Webathon.png",
    category: "achievement"
  },
  {
    id: 9,
    title: "CodeNox 2.0",
    organization: "Coding Club",
    date: "2023",
    image: "/CodeNox 2.0.png",
    category: "achievement"
  },
  {
    id: 10,
    title: "Turing Hunt National",
    organization: "National Coding Competition",
    date: "2023",
    image: "/Turing Hunt National.png",
    category: "achievement"
  },
  {
    id: 11,
    title: "Hackathon Certificate",
    organization: "Abhilash Banda",
    date: "2023",
    image: "/Abhilash Banda Hackthon.jpg",
    category: "achievement"
  }
];

const Certificates = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [filter, setFilter] = useState('all');

  const openModal = (certificate) => {
    setSelectedCertificate(certificate);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedCertificate(null);
    document.body.style.overflow = 'auto';
  };

  const filteredCertificates = filter === 'all'
    ? certificates
    : certificates.filter(cert => cert.category === filter);

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'programming':
      case 'web':
      case 'database':
      case 'security':
        return <FaCertificate />;
      case 'achievement':
        return <FaAward />;
      default:
        return <FaCertificate />;
    }
  };

  return (
    <section id="certificates">
      <h2 className="section-title">Certificates & Achievements</h2>
      <div className="certificates-intro">
        <p>
          I believe in continuous learning and professional growth. Here are some of the certifications and achievements
          I've earned on my journey.
        </p>
      </div>

      <div className="certificates-filter">
        <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All</button>
        <button className={`filter-btn ${filter === 'programming' ? 'active' : ''}`} onClick={() => setFilter('programming')}>Programming</button>
        <button className={`filter-btn ${filter === 'web' ? 'active' : ''}`} onClick={() => setFilter('web')}>Web Dev</button>
        <button className={`filter-btn ${filter === 'database' ? 'active' : ''}`} onClick={() => setFilter('database')}>Database</button>
        <button className={`filter-btn ${filter === 'security' ? 'active' : ''}`} onClick={() => setFilter('security')}>Security</button>
        <button className={`filter-btn ${filter === 'achievement' ? 'active' : ''}`} onClick={() => setFilter('achievement')}>Achievements</button>
      </div>

      <div className="certificates-grid">
        {filteredCertificates.map((certificate) => (
          <div className="certificate-card glass-effect" key={certificate.id} onClick={() => openModal(certificate)}>
            <div className="certificate-icon">
              {getCategoryIcon(certificate.category)}
            </div>
            <div className="certificate-info">
              <h3>{certificate.title}</h3>
              <p>{certificate.organization}</p>
            </div>
          </div>
        ))}
      </div>

      {selectedCertificate && (
        <div className="certificate-modal" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{selectedCertificate.title}</h3>
              <button className="close-button" onClick={closeModal}>
                <FaTimes />
              </button>
            </div>
            <div className="modal-body">
              <img src={selectedCertificate.image} alt={selectedCertificate.title} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Certificates;
