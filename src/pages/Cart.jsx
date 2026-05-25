import React from 'react';
import './Cart.css';

const Cart = () => {
  return (
    <div className="cart-page animate-fade-in">
      <h1 className="serif-font">Your Cart</h1>
      
      <div className="cart-container">
        <div className="cart-items">
          <div className="cart-table-header">
            <span>Product</span>
            <span>Quantity</span>
            <span>Total</span>
          </div>
          
          <div className="cart-item">
            <div className="item-info">
              <img src="https://images.unsplash.com/photo-1596700806497-28564a2753ac?w=200&q=80" alt="Matte Gold Plate" />
              <div>
                <h3>Matte Gold Plate</h3>
                <p>Oatmeal finish, 10 inch</p>
                <button className="remove-btn">Remove</button>
              </div>
            </div>
            <div className="item-qty">
              <input type="number" defaultValue="4" min="1" />
            </div>
            <div className="item-total">$140.00</div>
          </div>
          
          <div className="cart-item">
            <div className="item-info">
              <img src="https://images.unsplash.com/photo-1576020799627-2c93faeb6875?w=200&q=80" alt="Parisian Cutlery Set" />
              <div>
                <h3>Parisian Cutlery Set</h3>
                <p>24 pieces, brass</p>
                <button className="remove-btn">Remove</button>
              </div>
            </div>
            <div className="item-qty">
              <input type="number" defaultValue="1" min="1" />
            </div>
            <div className="item-total">$220.00</div>
          </div>
        </div>

        <div className="cart-summary">
          <h3 className="serif-font">Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>$360.00</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>Calculated at checkout</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>$360.00</span>
          </div>
          <button className="checkout-btn">Proceed to Checkout</button>
          <p className="secure-text">Secure Encrypted Checkout</p>
        </div>
      </div>
    </div>
  );
};

export default Cart;
