import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import OrderItem from '../components/OrderItem';
import '../cssfiles/Cart.css';

function Cart() {
  const navigate = useNavigate();
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem('cart') || '[]'));

  const updateCart = (updatedCart) => {
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const handleRemoveItem = (index) => {
    const updatedCart = cart.filter((_, i) => i !== index);
    updateCart(updatedCart);
  };

  const handleQuantityChange = (index, quantity) => {
    const updatedCart = [...cart];
    updatedCart[index].quantity = Number(quantity);
    updateCart(updatedCart);
  };

  const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h1>Your Shopping Cart</h1>
        {cart.length > 0 && (
          <span className="cart-count">{cart.length} {cart.length === 1 ? 'item' : 'items'}</span>
        )}
      </div>
      
      {cart.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is currently empty</p>
          <button className="continue-shopping" onClick={() => navigate('/')}>
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items">
            {cart.map((item, index) => (
              <div key={index} className="cart-item">
                <div className="item-image-container">
                  <img 
                    src={item.product.image} 
                    alt={item.product.name} 
                    className="item-image"
                  />
                </div>
                <div className="item-details">
                  <OrderItem item={item} />
                  <div className="item-actions">
                    <div className="quantity-control">
                      <label>Qty:</label>
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => handleQuantityChange(index, e.target.value)}
                        className="quantity-input"
                      />
                    </div>
                    <button 
                      onClick={() => handleRemoveItem(index)}
                      className="remove-button"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div className="item-price">
                  LKR{(item.product.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>
          
          <div className="cart-summary">
            <div className="summary-content">
              <h3>Order Summary</h3>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>LKR{total.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <span>LKR{total.toFixed(2)}</span>
              </div>
              <button 
                onClick={() => navigate('/checkout')}
                className="checkout-button"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;