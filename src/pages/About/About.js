import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-page">

      {/* Background decorations */}
      <div className="about-orb about-orb-one"></div>
      <div className="about-orb about-orb-two"></div>

      <div className="about-container">

        {/* Header */}

        <div className="about-header">

          <span className="about-label">
            🍊 OUR STORY
          </span>

          <h1 className="about-title">
            Freshness You Can
            <span> Taste</span>
          </h1>

          <p className="about-subtitle">
            We're passionate about bringing fresh,
            natural and delicious juices to your everyday life.
          </p>

        </div>


        <div className="about-content">

          {/* Our Story */}

          <section className="about-section story-section">

            <div className="about-icon">
              🍊
            </div>

            <div className="about-section-content">

              <span className="section-label">
                OUR STORY
              </span>

              <h2>
                Freshness Starts Here
              </h2>

              <p>
                Fresh Juice Store was founded with a simple
                mission: to bring the freshest, most nutritious
                juices directly to your door.
              </p>

              <p>
                We believe that everyone deserves access to
                healthy, natural beverages that taste amazing.
                That's why every bottle is prepared with care
                and passion.
              </p>

            </div>

          </section>


          {/* Commitment */}

          <section className="about-section commitment-section">

            <div className="about-icon green-icon">
              🌿
            </div>

            <div className="about-section-content">

              <span className="section-label">
                OUR COMMITMENT
              </span>

              <h2>
                Pure Ingredients. Real Taste.
              </h2>

              <p>
                Every juice we create is made from 100%
                natural ingredients, with no preservatives,
                additives, or artificial flavors.
              </p>

              <p>
                We source our fruits from trusted local farms
                and prepare each batch fresh daily to ensure
                maximum flavor and nutrition.
              </p>

            </div>

          </section>


          {/* Why Choose Us */}

          <section className="about-section why-section">

            <div className="why-header">

              <div className="about-icon orange-icon">
                ⭐
              </div>

              <div>

                <span className="section-label">
                  WHY CHOOSE US
                </span>

                <h2>
                  Made Fresh For You
                </h2>

              </div>

            </div>


            <ul className="about-list">

              <li>
                <span>✓</span>
                <div>
                  <strong>
                    100% Natural Ingredients
                  </strong>
                  <small>
                    Nothing artificial, just real fruits.
                  </small>
                </div>
              </li>

              <li>
                <span>✓</span>
                <div>
                  <strong>
                    Freshly Prepared Daily
                  </strong>
                  <small>
                    Fresh taste in every bottle.
                  </small>
                </div>
              </li>

              <li>
                <span>✓</span>
                <div>
                  <strong>
                    No Preservatives
                  </strong>
                  <small>
                    Clean and natural ingredients.
                  </small>
                </div>
              </li>

              <li>
                <span>✓</span>
                <div>
                  <strong>
                    Fast Delivery
                  </strong>
                  <small>
                    Fresh juice delivered to your door.
                  </small>
                </div>
              </li>

              <li>
                <span>✓</span>
                <div>
                  <strong>
                    Health & Taste
                  </strong>
                  <small>
                    Good for your body and your taste buds.
                  </small>
                </div>
              </li>

            </ul>

          </section>


          {/* Bottom Banner */}

          <div className="about-banner">

            <div className="banner-fruit">
              🍊
            </div>

            <div>
              <h3>
                Freshness is our promise.
              </h3>

              <p>
                From our fruits to your doorstep,
                we keep it fresh.
              </p>
            </div>

            <div className="banner-fruits">
              🍋 🍎 🥝
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default About;