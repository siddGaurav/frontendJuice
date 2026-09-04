import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaPinterestP } from "react-icons/fa";

import anime from 'animejs';
import './Footer.css';

const Footer = () => {
  const [email, setEmail] = useState('');
  const footerSectionsRef = useRef([]);
  const socialIconsRef = useRef([]);
  const fruitIconsRef = useRef([]);

  // Footer reveal animation on scroll
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Animate footer sections
          anime({
            targets: footerSectionsRef.current,
            opacity: [0, 1],
            translateY: [30, 0],
            delay: anime.stagger(100),
            duration: 800,
            easing: 'easeOutExpo'
          });

          // Animate social icons with morph effect
          anime({
            targets: socialIconsRef.current,
            scale: [0, 1],
            rotate: [180, 0],
            delay: anime.stagger(100),
            duration: 600,
            easing: 'easeOutElastic(1, .8)'
          });

          // Animate fruit icons
          anime({
            targets: fruitIconsRef.current,
            scale: [0, 1],
            rotate: [0, 360],
            delay: anime.stagger(150),
            duration: 800,
            easing: 'easeOutElastic(1, .8)'
          });

          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    const footer = document.querySelector('.footer');
    if (footer) observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  // Social icon morph animation on hover
  const handleSocialHover = (index) => {
    if (socialIconsRef.current[index]) {
      anime({
        targets: socialIconsRef.current[index],
        scale: [1, 1.2],
        rotate: [0, 360],
        duration: 600,
        easing: 'easeOutElastic(1, .8)'
      });
    }
  };

  const handleSocialLeave = (index) => {
    if (socialIconsRef.current[index]) {
      anime({
        targets: socialIconsRef.current[index],
        scale: [1.2, 1],
        rotate: [360, 0],
        duration: 400,
        easing: 'easeOutQuad'
      });
    }
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      // Animate success
      const form = e.target;
      anime({
        targets: form,
        scale: [1, 1.05, 1],
        duration: 600,
        easing: 'easeOutElastic(1, .8)'
      });
      
      setTimeout(() => {
        alert(`Thank you for subscribing with ${email}!`);
        setEmail('');
      }, 300);
    }
  };

  return (
    <footer className="footer">
      {/* Wave SVG at top */}
      <div className="footer-wave">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path
            d="M0,60 Q300,20 600,60 T1200,60 L1200,120 L0,120 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="footer-content">
        <div className="footer-container">
          {/* Top Section with Logo and Description */}
          <div className="footer-top">
            <div
              ref={el => footerSectionsRef.current[0] = el}
              className="footer-brand"
            >
              <div className="footer-logo">
                <span className="logo-icon">🥤</span>
                <span className="logo-text">Fresh Juice Store</span>
              </div>
              <p className="footer-description">
                Your one-stop destination for 100% natural, freshly squeezed juices. 
                Healthy, delicious, and delivered fresh to your door.
              </p>
              <div className="footer-fruit-icons">
                {['🥭', '🍊', '🍎', '🍉', '🍍', '🍓'].map((fruit, index) => (
                  <span
                    key={index}
                    ref={el => fruitIconsRef.current[index] = el}
                    className="fruit-icon"
                  >
                    {fruit}
                  </span>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div
              ref={el => footerSectionsRef.current[1] = el}
              className="footer-section"
            >
              <h3 className="footer-heading">Quick Links</h3>
              <ul className="footer-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/products">All Juices</Link></li>
                <li><Link to="/products?category=Tropical">Tropical Juices</Link></li>
                <li><Link to="/products?category=Citrus">Citrus Juices</Link></li>
                <li><Link to="/products?category=Berry">Berry Juices</Link></li>
                <li><Link to="/cart">Shopping Cart</Link></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div
              ref={el => footerSectionsRef.current[2] = el}
              className="footer-section"
            >
              <h3 className="footer-heading">Contact Us</h3>
              <ul className="footer-contact">
                <li>
                  <span className="contact-icon">📍</span>
                  <span>123 Fresh Street, Juice City, JC 12345</span>
                </li>
                <li>
                  <span className="contact-icon">📞</span>
                  <span>+91 789-518-1307</span>
                </li>
                <li>
                  <span className="contact-icon">✉️</span>
                  <span>info@freshjuicestore.com</span>
                </li>
                <li>
                  <span className="contact-icon">🕒</span>
                  <span>Mon-Sat: 8AM - 8PM</span>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div
              ref={el => footerSectionsRef.current[3] = el}
              className="footer-section newsletter-section"
            >
              <h3 className="footer-heading">Newsletter</h3>
              <p className="newsletter-text">Subscribe to get special offers and fresh juice tips!</p>
              <form onSubmit={handleNewsletterSubmit} className="newsletter-form">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="newsletter-input"
                  required
                />
                <button type="submit" className="newsletter-button jelly-btn">
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          {/* Social Media Section */}
          <div className="footer-social">
            <h3 className="social-heading">Follow Us</h3>
            <div className="social-icons">
              {[
                { icon: '📘', class: 'facebook' },
                { icon: '📷', class: 'instagram' },
                { icon: '🐦', class: 'twitter' },
                { icon: '📺', class: 'youtube' },
                { icon: '📌', class: 'pinterest' }
              ].map((social, index) => (
                <a
                  key={index}
                  href="#"
                  ref={el => socialIconsRef.current[index] = el}
                  className={`social-icon ${social.class}`}
                  aria-label={social.class}
                  onMouseEnter={() => handleSocialHover(index)}
                  onMouseLeave={() => handleSocialLeave(index)}
                >
                  <span>{social.icon}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="footer-copyright">
        <div className="copyright-container">
          <p>&copy; {new Date().getFullYear()} Fresh Juice Store. All rights reserved.</p>
          <div className="copyright-links">
            <Link to="#">Privacy Policy</Link>
            <span>|</span>
            <Link to="#">Terms of Service</Link>
            <span>|</span>
            <Link to="#">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
