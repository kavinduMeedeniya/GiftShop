import React, { useEffect } from "react";
import "../cssfiles/About.css";
import { Link } from "react-router-dom";

const About = () => {
  useEffect(() => {
    // Simple scroll animation
    const about_ros_observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const about_ros_observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("about_ros_animate_on_scroll");
        }
      });
    }, about_ros_observerOptions);

    document
      .querySelectorAll(
        ".about_ros_service_item, .about_ros_about_content, .about_ros_social_content"
      )
      .forEach((el) => {
        about_ros_observer.observe(el);
      });

    // Cleanup function
    return () => {
      about_ros_observer.disconnect();
    };
  }, []);

  return (
    <div className="about_ros_wrapper">
      {/* Hero Section */}
      <section className="about_ros_hero">
        <div className="about_ros_hero_image"></div>
        <div className="about_ros_hero_content">
          <h1 className="about_ros_hero_title">
            Curated
            <br />
            &amp; Gifting
            <br />
            Redefined
          </h1>
          <p className="about_ros_hero_subtitle">
            Elevated gift boxes, thoughtfully designed to leave lasting
            impressions. Each product is carefully selected to reflect
            intention, elegance, and meaning — perfect for moments that matter.
          </p>
          <Link to="/shop" className="about_ros_btn">
            Explore Now
          </Link>
        </div>
      </section>

      {/* Services Section */}
      <section className="about_ros_services" id="about_ros_services">
        <div className="about_ros_container">
          <h2 className="about_ros_services_title">What We Offer</h2>
          <div className="about_ros_services_grid">
            <div className="about_ros_service_item">
              <div className="about_ros_service_image">
                <img
                  src="https://i.postimg.cc/cJn4s7hD/download-4.jpg"
                  alt="Flower arrangements"
                  loading="lazy"
                />
              </div>
              <h3 className="about_ros_service_title">Custom Gift Boxes</h3>
            </div>
            <div className="about_ros_service_item">
              <div className="about_ros_service_image">
                <img
                  src="https://i.postimg.cc/cLfb0rYR/Prettiest-Peony-Flower-Bouquet-in-Pink-Soft-Romantic-Elegant.jpg"
                  alt="Flower arrangements"
                  loading="lazy"
                />
              </div>
              <h3 className="about_ros_service_title">Flower Arrangements</h3>
            </div>
            <div className="about_ros_service_item">
              <div className="about_ros_service_image">
                <img
                  src="https://i.postimg.cc/gkCTCvwc/download-3.jpg"
                  alt="Flower arrangements"
                  loading="lazy"
                />
              </div>
              <h3 className="about_ros_service_title">Gift Boxes</h3>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about_ros_about">
        <div
          className="about_ros_container"
          style={{ display: "flex", width: "100%" }}
        >
          <div className="about_ros_about_content">
            <h2 className="about_ros_about_title">
              About
              <br />
              Our Story
            </h2>
            <p className="about_ros_about_text">
              Celebrate life's special moments with our thoughtfully curated
              collection of unique gifts and floral arrangements. Whether you're
              surprising a loved one or marking a meaningful occasion, each
              piece is designed with elegance, warmth, and heartfelt intention.
              Our handcrafted items and premium blooms reflect the care and
              creativity we pour into every order.
            </p>
            <p className="about_ros_about_text">
              From custom gift boxes to stunning flower designs, we bring beauty
              to your doorstep with seamless service and attention to detail.
              Enjoy exclusive seasonal offers, personalized touches, and
              reliable delivery options. Let your next gift speak volumes with
              style, emotion, and unforgettable charm.
            </p>
          </div>
          <div className="about_ros_about_image"></div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="about_ros_social_section">
        <div
          className="about_ros_container"
          style={{ display: "flex", width: "100%" }}
        >
          <div className="about_ros_social_image"></div>
          <div className="about_ros_social_content">
            <h2 className="about_ros_social_title">
              Follow Our
              <br />
              &amp;Journey
              <br />
              on Instagram
            </h2>

            <div className="center_about_ros_btn_light">
              <a href="#" className="about_ros_btn about_ros_btn_light">
                View Feed
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
