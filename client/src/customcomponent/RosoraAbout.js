import React from "react";
import "../cssfiles/RosoraAbout.css";
import { Link } from "react-router-dom";

const RosoraAbout = () => {
  return (
    <div className="rosora-page-wrapper">
      <div className="rosora-contact-container">
        <h1 className="rosora-main-heading">About Rosora</h1>

        <div className="rosora-quote-text">
          Every flower whispers a feeling, every box holds a story
        </div>

        <div className="rosora-about-description">
          At Rosora, every gift is crafted to speak from the heart. From elegant
          flower bouquets to personalized gift boxes, we blend beauty, emotion,
          and thoughtfulness to make every moment special.
          <br />
          <br />
          What sets us apart is our love for custom gifting — fresh blooms,
          handpicked items, and meaningful details that turn simple gifts into
          lasting memories.
        </div>
      </div>

      <div className="about_but_pink">
        <Link to="/about">
          <button className="rosora-pink-button">More About</button>
        </Link>
      </div>
    </div>
  );
};

export default RosoraAbout;
