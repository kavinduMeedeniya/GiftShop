import React from 'react';
import '../cssfiles/ShopDet.css';

const ShopDet = () => {
  return (
    <div className="shop_det_body">
      <div className="shop_det_container">
        <div className="shop_det_left-section">
          <div className="shop_det_tagline">Celebrate Every Moment</div>

          <h1 className="shop_det_main-title">
            Gifting with <br />
            <span className="shop_det_highlight">Meaning</span>,<br />
            Wrapped in<br />
            Beauty.
          </h1>

          <div className="shop_det_featured-section">
            <h2 className="shop_det_featured-title">Rosora Specials: Thoughtful, Timeless, Yours</h2>
            <p className="shop_det_featured-subtitle">
              Explore curated flower bouquets and custom gift boxes designed to express love, gratitude, and joy — made for life's most cherished moments.
            </p>
          </div>
        </div>

        <div className="shop_det_right-section">
          <p className="shop_det_content-text">
            At Rosora, we believe every gift tells a story. That's why our creations blend elegant design, heartfelt emotion, and a personal touch — crafted just for you.
          </p>

          <p className="shop_det_content-text">
            From fresh floral arrangements to handpicked gift boxes, each product is made to make someone feel seen, loved, and remembered. Perfect for birthdays, anniversaries, or just because.
          </p>

          <a href="#" className="shop_det_cta-button">Explore the Collection</a>
        </div>
      </div>
    </div>
  );
};

export default ShopDet;