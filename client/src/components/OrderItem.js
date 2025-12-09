import React from 'react';

function OrderItem({ item }) {
  return (
    <div className="cart-item-content">
      <img src={item.product.image} alt={item.product.name} style={{ width: '100px' }} />
      <div>
        <h4>{item.product.name}</h4>
        <p>Price: LKR{item.product.price}</p>
        <p>Quantity: {item.quantity}</p>
      </div>
    </div>
  );
}

export default OrderItem;