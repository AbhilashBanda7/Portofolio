import React, { useState } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane, FaUser, FaLinkedin, FaGithub } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [formStatus, setFormStatus] = useState({
    submitted: false,
    error: false,
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus({
      submitted: true,
      error: false,
      message: 'Thank you for your message! I will get back to you soon.'
    });

    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
      setFormStatus({ submitted: false, error: false, message: '' });
    }, 5000);
  };

  return (
    <section id="contact">
      <h2 className="section-title">Contact Me</h2>
      <p className="section-intro">
        I'm currently available for freelance work and open to discussing new projects. 
        Feel free to get in touch!
      </p>
      <div className="contact-container">
        <div className="contact-info-card glass-effect">
          <h3 className="card-title">Get In Touch</h3>
          <div className="info-item">
            <FaMapMarkerAlt className="info-icon" />
            <p>Hyderabad, Telangana, India</p>
          </div>
          <div className="info-item">
            <FaEnvelope className="info-icon" />
            <a href="mailto:abhilashbanda7@gmail.com">abhilashbanda7@gmail.com</a>
          </div>
          <div className="info-item">
            <FaPhone className="info-icon" />
            <a href="tel:+917396939296">+91 7396939296</a>
          </div>
          <div className="contact-social-links">
            <a href="https://linkedin.com/in/abhilash-banda-50361627a" target="_blank" rel="noopener noreferrer" className="social-icon">
              <FaLinkedin />
            </a>
            <a href="https://github.com/AbhilashBanda7" target="_blank" rel="noopener noreferrer" className="social-icon">
              <FaGithub />
            </a>
          </div>
        </div>

        <div className="contact-form-card glass-effect">
          <h3 className="card-title">Send a Message</h3>
          {formStatus.submitted && (
            <div className={`form-alert ${formStatus.error ? 'error' : 'success'}`}>
              {formStatus.message}
            </div>
          )}
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="input-group">
              <FaUser className="input-icon" />
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-group">
              <FaEnvelope className="input-icon" />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-group">
              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary">
              Send Message <FaPaperPlane />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
