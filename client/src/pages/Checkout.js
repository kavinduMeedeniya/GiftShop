import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../cssfiles/Checkout.css';
function Checkout() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    deliveryDate: '',
    customMessage: ''
  });
  const [phoneError, setPhoneError] = useState('');
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const deliveryFee = subtotal > 10000 ? 0 : 500;
  const total = subtotal + deliveryFee;

  const validatePhone = (phone) => {
    const regex = /^(?:0|94|\+94)?(?:(11|21|23|24|25|26|27|31|32|33|34|35|36|37|38|41|45|47|51|52|54|55|57|63|65|66|67|81|91)(0|2|3|4|5|7|9)|7(0|1|2|5|6|7|8)\d)\d{6}$/;
    return regex.test(phone);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validatePhone(formData.phone)) {
      setPhoneError('Please enter a valid Sri Lankan mobile number with WhatsApp');
      return;
    }
    
    try {
      await axios.post('http://localhost:5000/api/orders', {
        ...formData,
        items: cart,
        status: 'New',
        subtotal,
        deliveryFee,
        total
      });
      localStorage.removeItem('cart');
      navigate('/order-confirmation');
    } catch (error) {
      console.error('Order submission failed:', error);
    }
  };

  return (
    <div className="checkout-container">
      <div className="checkout-header">
        <h1>Complete Your Purchase</h1>
        <p className="checkout-steps">Step 2 of 2</p>
      </div>

      <div className="checkout-layout">
        <div className="checkout-form-container">
          <form onSubmit={handleSubmit} className="checkout-form">
            <h2>Delivery Information</h2>
            
            <div className="form-group">
              <label htmlFor="fullName">Full Name *</label>
              <input
                id="fullName"
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Mobile Number (WhatsApp) *</label>
              <input
                id="phone"
                type="tel"
                placeholder="e.g., 0771234567"
                value={formData.phone}
                onChange={(e) => {
                  setFormData({ ...formData, phone: e.target.value });
                  setPhoneError('');
                }}
                required
              />
              {phoneError && <p className="error-message">{phoneError}</p>}
              <p className="input-note">We'll contact you on WhatsApp for order updates</p>
            </div>

            <div className="form-group">
              <label htmlFor="address">Delivery Address *</label>
              <textarea
                id="address"
                placeholder="Include city and postal code"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="deliveryDate">Preferred Delivery Date *</label>
              <input
                id="deliveryDate"
                type="date"
                min={new Date().toISOString().split('T')[0]}
                value={formData.deliveryDate}
                onChange={(e) => setFormData({ ...formData, deliveryDate: e.target.value })}
                required
              />
              <p className="input-note">Delivery times: 9AM - 6PM</p>
            </div>

            <div className="form-group">
              <label htmlFor="customMessage">Special Instructions (Optional)</label>
              <textarea
                id="customMessage"
                placeholder="Any special delivery instructions?"
                value={formData.customMessage}
                onChange={(e) => setFormData({ ...formData, customMessage: e.target.value })}
              />
            </div>

            <div className="payment-method">
              <h2>Payment Method</h2>
              <div className="payment-option">
                <input type="radio" id="cod" name="payment" checked readOnly />
                <label htmlFor="cod">Cash on Delivery</label>
              </div>
              <p className="payment-note">Pay when you receive your order</p>
            </div>

            <button type="submit" className="submit-order">
              Confirm Order
            </button>
          </form>
        </div>

        <div className="order-summary-container">
          <div className="order-summary">
            <h2>Order Summary</h2>
            <div className="summary-items">
              {cart.map((item, index) => (
                <div key={index} className="summary-item">
                  <div className="item-info">
                    <span className="item-name">{item.product.name}</span>
                    <span className="item-quantity">x{item.quantity}</span>
                  </div>
                  <div className="item-price">LKR {(item.product.price * item.quantity).toFixed(2)}</div>
                </div>
              ))}
            </div>

            <div className="summary-totals">
              <div className="total-row">
                <span>Subtotal</span>
                <span>LKR {subtotal.toFixed(2)}</span>
              </div>
              <div className="total-row">
                <span>Delivery Fee</span>
                <span>{deliveryFee === 0 ? 'FREE' : `LKR ${deliveryFee.toFixed(2)}`}</span>
              </div>
              <div className="total-row grand-total">
                <span>Total</span>
                <span>LKR {total.toFixed(2)}</span>
              </div>
            </div>

            <div className="delivery-info">
              <h3>Delivery Information</h3>
              <p>• Free delivery for orders over LKR 10,000</p>
              <p>• Standard delivery fee: LKR 500</p>
              <p>• Colombo area: 1-2 business days</p>
              <p>• Other areas: 2-4 business days</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;