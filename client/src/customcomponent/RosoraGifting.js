import React from 'react';
import '../cssfiles/RosoraGifting.css';

const RosoraGifting = () => {
  return (
    <div className="wellness-body">
      <div className="wellness-container">
        <div className="wellness-header">
          <div className="wellness-left-section">
            <div className="wellness-brand">Love is best expressed in the little things — a flower, a gift, a moment</div>
            <h1 className="wellness-main-title">Gifting Moments with Grace & Bloom</h1>
          </div>
          <div className="wellness-right-section">
            <p className="wellness-subtitle">
              Discover handcrafted flower arrangements and custom gift boxes — thoughtfully curated to celebrate love, joy, and every little occasion in life.
            </p>
            <div className="wellness-header-buttons">
              <a href="#" className="wellness-btn wellness-btn-primary"><span>Shop Now</span></a>
              <a href="#" className="wellness-btn wellness-btn-secondary"><span>Get in Touch</span></a>
            </div>
          </div>
        </div>

        {/* First Marquee (Left to Right) */}
        <div className="wellness-marquee-container">
          <div className="wellness-marquee">
            {[1, 2, 3, 4, 1, 2, 3, 4].map((item, index) => (
              <div key={`first-${index}`} className={`wellness-marquee-item wellness-item-${item}`}>
                <div className="wellness-item-overlay"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Second Marquee (Right to Left) */}
        <div className="wellness-marquee-container" style={{ marginTop: '20px' }}>
          <div className="wellness-marquee wellness-marquee-reverse">
            {[5, 6, 1, 2, 5, 6, 1, 2].map((item, index) => (
              <div key={`second-${index}`} className={`wellness-marquee-item wellness-item-${item}`}>
                <div className="wellness-item-overlay"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RosoraGifting;