import React from 'react';
import { Link } from 'react-router-dom';
import '../cssfiles/ProductCard.css';

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="product-image" style={{ backgroundImage: `url(${product.image})` }}></div>
      <div className="product-content">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">LKR {product.price.toFixed(2)}</p>
        <span className={`product-availability ${product.availability ? 'available' : 'unavailable'}`}>
          {product.availability ? 'In Stock' : 'Out of Stock'}
        </span>
        <Link to={`/product/${product._id}`} className="view-details-btn">
          View Details
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;