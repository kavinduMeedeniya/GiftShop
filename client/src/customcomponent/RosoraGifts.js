import React from "react";
import { Link } from "react-router-dom";
import "../cssfiles/RosoraGifts.css";

const RosoraGifts = () => {
  return (
    <div className="rosora-body">
      <div className="rosora-container">
        <div className="rosora-header">
          <h1 className="rosora-main-title">
            Simplicity is the ultimate form of gifting
          </h1>
          <p className="rosora-subtitle">
            A curated gift boutique featuring elegant flower bouquets and custom
            gift boxes — designed to make life's moments more meaningful and
            memorable.
          </p>

          <div className="rosora-header-buttons">
            <Link to="/shop" className="rosora-btn rosora-btn-primary">
              Shop Gifts
            </Link>
            <Link to="/about" className="rosora-btn rosora-btn-secondary">
              Explore Rosora
            </Link>
          </div>
        </div>

        <div className="rosora-gift-grid">
          <div className="rosora-gift-card rosora-card-wide rosora-card-flowers">
            <div className="rosora-card-content">
              <h2 className="rosora-card-title">Flower Arrangements</h2>
              <p className="rosora-card-subtitle">
                Elegant, handcrafted floral bouquets for birthdays,
                anniversaries, and just because.
              </p>
              <Link to="/shop?category=flowers" className="rosora-card-btn">
                Browse Bouquets →
              </Link>
            </div>
          </div>

          <div className="rosora-gift-card rosora-card-tall rosora-card-giftboxes">
            <div className="rosora-card-content">
              <h2 className="rosora-card-title">Gift Boxes</h2>
              <p className="rosora-card-subtitle">
                Thoughtfully curated boxes filled with love, joy, and a personal
                touch for every occasion.
              </p>
              <Link to="/shop?category=gifts" className="rosora-card-btn">
                Find Your Box →
              </Link>
            </div>
          </div>

          <div className="rosora-gift-card rosora-card-promo">
            <div className="rosora-promo-badge">Special Offer</div>
            <h3 className="rosora-promo-title">
              Spend over LKR 10000
              <br />
              and get 10% Off
              <br />
              on your order
            </h3>
            <span className="rosora-promo-code">ROSORA10</span>
          </div>

          <div className="rosora-gift-card rosora-card-surprises">
            <div className="rosora-card-content">
              <h2 className="rosora-card-title">Petite Surprises</h2>
              <p className="rosora-card-subtitle">
                Little treasures — perfect for party favors, thank-yous, or
                unexpected smiles.
              </p>
              <button className="rosora-card-btn">Discover More →</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RosoraGifts;
