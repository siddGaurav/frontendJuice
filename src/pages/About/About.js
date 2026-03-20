import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-container">
        <h1 className="about-title">About Fresh Juice Store</h1>
        <div className="about-content">
          <section className="about-section">
            <h2>Our Story</h2>
            <p>
              Fresh Juice Store was founded with a simple mission: to bring the freshest, 
              most nutritious juices directly to your door. We believe that everyone deserves 
              access to healthy, natural beverages that taste amazing.
            </p>
          </section>

          <section className="about-section">
            <h2>Our Commitment</h2>
            <p>
              Every juice we create is made from 100% natural ingredients, with no preservatives, 
              additives, or artificial flavors. We source our fruits from trusted local farms and 
              prepare each batch fresh daily to ensure maximum flavor and nutrition.
            </p>
          </section>

          <section className="about-section">
            <h2>Why Choose Us</h2>
            <ul className="about-list">
              <li>100% Natural Ingredients</li>
              <li>Freshly Squeezed Daily</li>
              <li>No Preservatives or Additives</li>
              <li>Fast Delivery Service</li>
              <li>Health Benefits Guaranteed</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;
