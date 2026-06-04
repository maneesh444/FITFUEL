import React from 'react';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="cart-page empty-cart animate-fade-in">
        <h2>YOUR CART IS EMPTY</h2>
        <p>Looks like you haven't added any supplements yet.</p>
        <a href="/shop" className="btn btn-primary">Go to Store</a>
      </div>
    );
  }

  return (
    <div className="cart-page animate-fade-in">
      <h1 className="page-title">YOUR <span className="gradient-text">CART</span></h1>
      
      <div className="cart-container">
        <div className="cart-items">
          {cartItems.map((item) => (
            <div key={item.product.id} className="cart-item glass-panel">
              <img src={item.product.imageUrl} alt={item.product.name} className="cart-item-image" />
              <div className="cart-item-details">
                <h3>{item.product.name}</h3>
                <span className="cart-item-price">${item.product.price.toFixed(2)}</span>
              </div>
              <div className="cart-item-actions">
                <button 
                  className="btn-quantity" 
                  onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                >-</button>
                <span className="quantity">{item.quantity}</span>
                <button 
                  className="btn-quantity" 
                  onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                >+</button>
              </div>
              <button className="btn-remove" onClick={() => removeFromCart(item.product.id)}>
                ✕
              </button>
            </div>
          ))}
        </div>
        
        <div className="cart-summary glass-panel">
          <h3>ORDER SUMMARY</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>Calculated at checkout</span>
          </div>
          <hr className="summary-divider" />
          <div className="summary-row total">
            <span>Total</span>
            <span className="gradient-text">${cartTotal.toFixed(2)}</span>
          </div>
          <button className="btn btn-primary w-100 mt-4">PROCEED TO CHECKOUT</button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
