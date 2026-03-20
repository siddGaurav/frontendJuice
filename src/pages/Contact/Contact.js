import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

    const phone = process.env.REACT_APP_PHONE;
    const WPhone = process.env.PHONEWHATSAP
    const TelData = process.env.TEL

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };


  return (
    <div className="contact-page">
      <div className="contact-container">
        <h1 className="contact-title">Contact Us</h1>
        <p className="contact-subtitle">We'd love to hear from you!</p>

        <div className="contact-content">
          <div className="contact-info">
            <div className="info-item">
              <span className="info-icon">📍</span>
              <div>
                <h3>Address</h3>
                <p>Delhi<br />Dwarka Sectior 14</p>
              </div>
            </div>
            <div className="info-item">
  <span className="info-icon">📞</span>
  <div>
    <h3>Phone</h3>
    <p>
      <a href={TelData}>+91 {phone}</a>
    </p>

    {/* WhatsApp */}
    <p>
      <a
        href="https://wa.me/917895181307?text=Hello%20Support%2C%20I%20need%20help%20with%20my%20order"
        target="_blank"
      
        rel="noopener noreferrer"
        style={{ color: "green", fontWeight: "bold" }}
      >
        💬 Chat on WhatsApp
      </a>
    </p>
  </div>
</div>
            <div className="info-item">
              <span className="info-icon">✉️</span>
              <div>
                <h3>Email</h3>
                <p>info@juicelook.com</p>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon">🕒</span>
              <div>
                <h3>Hours</h3>
                <p>Mon-Sat: 8AM - 8PM<br />Sunday: 10AM - 6PM</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                required
              ></textarea>
            </div>
            <button type="submit" className="submit-btn">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
