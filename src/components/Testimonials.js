import React from 'react';
import './Testimonials.css'; 

const testimonialsData = [
  {
    id: 1,
    text: "This portfolio is outstanding! It showcases amazing work.",
    name: "John Doe",
    position: "Software Engineer",
  },
  {
    id: 2,
    text: "A remarkable presentation of skills and projects!",
    name: "Jane Smith",
    position: "Project Manager",
  },
  {
    id: 3,
    text: "Highly impressed with the attention to detail and design.",
    name: "Alice Johnson",
    position: "UX Designer",
  },
];

const Testimonials = () => {
  return (
    <div id="testimonials" className="testimonials-container">
      <h1>Testimonials</h1>
      <div className="testimonials">
        {testimonialsData.map((testimonial) => (
          <div key={testimonial.id} className="testimonial-card">
            <p>"{testimonial.text}"</p>
            <h3>- {testimonial.name}</h3>
            <p>{testimonial.position}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
