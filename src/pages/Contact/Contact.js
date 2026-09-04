import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const phone = process.env.REACT_APP_PHONE;
  const WPhone = process.env.REACT_APP_PHONEWHATSAP;
  const TelData = process.env.REACT_APP_TEL;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(
      "Thank you for your message! We will get back to you soon."
    );

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  const whatsappNumber =
    WPhone || "917895181307";

  const whatsappMessage = encodeURIComponent(
    "Hello Support, I need help with my order."
  );

  return (
    <div className="contact-page">

      {/* Background decorations */}
      <div className="contact-orb contact-orb-one"></div>
      <div className="contact-orb contact-orb-two"></div>

      <div className="contact-container">

        {/* Header */}

        <div className="contact-header">

          <span className="contact-label">
            GET IN TOUCH
          </span>

          <h1 className="contact-title">
            We'd Love to
            <span> Hear From You</span>
          </h1>

          <p className="contact-subtitle">
            Have a question about our fresh juices?
            We're here to help you.
          </p>

        </div>


        {/* Main Content */}

        <div className="contact-content">


          {/* =========================================
              CONTACT INFORMATION
          ========================================= */}

          <div className="contact-info">

            <div className="contact-info-heading">
              <h2>
                Let's Talk
              </h2>

              <p>
                Reach out to us through any of
                these channels.
              </p>
            </div>


            {/* Address */}

            <div className="info-item">

              <div className="info-icon">
                📍
              </div>

              <div className="info-text">
                <span>
                  VISIT US
                </span>

                <h3>
                  Our Location
                </h3>

                <p>
                  Delhi
                  <br />
                  Dwarka Sector 14
                </p>
              </div>

            </div>


            {/* Phone */}

            <div className="info-item">

              <div className="info-icon phone-icon">
                📞
              </div>

              <div className="info-text">

                <span>
                  CALL US
                </span>

                <h3>
                  Phone
                </h3>

                <p>
                  <a
                    href={
                      TelData ||
                      `tel:+91${phone}`
                    }
                  >
                    +91 {phone}
                  </a>
                </p>

                <a
                  className="whatsapp-link"
                  href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  💬 Chat on WhatsApp
                  <span>→</span>
                </a>

              </div>

            </div>


            {/* Email */}

            <div className="info-item">

              <div className="info-icon">
                ✉️
              </div>

              <div className="info-text">

                <span>
                  EMAIL US
                </span>

                <h3>
                  Email
                </h3>

                <p>
                  <a href="mailto:info@juicelook.com">
                    info@juicelook.com
                  </a>
                </p>

              </div>

            </div>


            {/* Hours */}

            <div className="info-item">

              <div className="info-icon">
                🕒
              </div>

              <div className="info-text">

                <span>
                  OPENING HOURS
                </span>

                <h3>
                  When We're Available
                </h3>

                <p>
                  Mon - Sat: 8AM - 8PM
                  <br />
                  Sunday: 10AM - 6PM
                </p>

              </div>

            </div>


            {/* Fresh message */}

            <div className="contact-fresh-box">

              <span>
                🍊
              </span>

              <div>
                <strong>
                  Freshness is our promise
                </strong>

                <p>
                  We're always happy to help.
                </p>
              </div>

            </div>

          </div>


          {/* =========================================
              CONTACT FORM
          ========================================= */}

          <div className="contact-form-wrapper">

            <div className="form-header">

              <span>
                SEND A MESSAGE
              </span>

              <h2>
                How can we help?
              </h2>

              <p>
                Fill out the form and our team
                will get back to you shortly.
              </p>

            </div>


            <form
              onSubmit={handleSubmit}
              className="contact-form"
            >

              {/* Name */}

              <div className="form-group">

                <label htmlFor="name">
                  Your Name
                </label>

                <div className="input-wrapper">

                  <span>
                    👤
                  </span>

                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                  />

                </div>

              </div>


              {/* Email */}

              <div className="form-group">

                <label htmlFor="email">
                  Email Address
                </label>

                <div className="input-wrapper">

                  <span>
                    ✉
                  </span>

                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                  />

                </div>

              </div>


              {/* Message */}

              <div className="form-group">

                <label htmlFor="message">
                  Your Message
                </label>

                <div className="textarea-wrapper">

                  <span>
                    💬
                  </span>

                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help..."
                    rows="5"
                    required
                  ></textarea>

                </div>

              </div>


              {/* Button */}

              <button
                type="submit"
                className="submit-btn"
              >
                <span>
                  Send Message
                </span>

                <b>
                  →
                </b>
              </button>

            </form>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Contact;