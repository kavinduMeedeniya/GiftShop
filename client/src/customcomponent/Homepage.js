import React from "react";
import "../cssfiles/Homepage.css";
import { Link } from 'react-router-dom';

const Homepage = () => {
  return (
    <div className="luxPageWrapper">
      <video className="luxBackdropReel" autoPlay muted loop playsInline>
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-luxury-gift-boxes-48423-large.mp4"
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>
      <div className="luxCrystalFrame">
        <div className="luxIdentityMark">
          <div>
            <div className="luxEmblemCore">ROSORA</div>
            <div className="luxEmblemTagline">Gift Collections</div>
          </div>
        </div>

        <div className="luxPartitionLine"></div>

        <p className="luxPromoNarrative">
          Discover our{" "}
          <span className="luxEmphasisGlow">exclusive gift collection</span>{" "}
          featuring fresh floral arrangements and beautifully curated gift
          boxes.
          <span className="luxEmphasisGlow">Free delivery</span> on orders over
          Rs. 10000 across Sri Lanka.
        </p>

        <div className="luxActionPromptContainer">
  <Link to="/shop">
    <button className="luxActionPrompt">Explore</button>
  </Link>
</div>
      </div>
    </div>
  );
};

export default Homepage;
