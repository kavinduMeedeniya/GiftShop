import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../cssfiles/ProductDetails.css';

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/products/${id}`)
      .then(res => {
        setProduct(res.data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error('Error fetching product:', err);
        setIsLoading(false);
      });
  }, [id]);

  const handleAddToCart = () => {
    if (!product.availability) {
      alert('This product is currently unavailable');
      return;
    }
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.push({ product, quantity });
    localStorage.setItem('cart', JSON.stringify(cart));
    navigate('/cart');
  };

  if (isLoading) return (
    <div className="neo-product-loading">
      <div className="neo-loading-spinner"></div>
    </div>
  );

  if (!product) return <div className="neo-product-error">Product not found</div>;

  return (
    <div className="neo-product-container">
      <div className="neo-product-grid">
        <div className="neo-product-image-container">
          <img 
            src={product.image} 
            alt={product.name} 
            className="neo-product-image" 
          />
        </div>
        
        <div className="neo-product-info">
          <h1 className="neo-product-title">{product.name}</h1>
          
          <p className="neo-product-description">{product.description}</p>
          
          <div className="neo-product-meta">
            <span className="neo-product-price">LKR {product.price.toFixed(2)}</span>
            <span className={`neo-product-availability ${product.availability ? 'available' : 'sold-out'}`}>
              {product.availability ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>
          
          <div className="neo-product-controls">
            <div className="neo-quantity-selector">
              <label className="neo-quantity-label">Quantity:</label>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                className="neo-quantity-input"
              />
            </div>
            
            <button 
              onClick={handleAddToCart} 
              disabled={!product.availability}
              className="neo-add-to-cart-btn"
            >
              {product.availability ? 'Add to Cart' : 'Unavailable'}
              <span className="neo-btn-ripple"></span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;