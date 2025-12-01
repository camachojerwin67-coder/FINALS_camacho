import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Cart.css';

function Cart({ cartItems, onRemoveFromCart }) {
  const navigate = useNavigate();

  const calculateSubtotal = (item) => {
    return item.price * item.cartQuantity;
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      return total + calculateSubtotal(item);
    }, 0);
  };

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h2>🛒 Shopping Cart</h2>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <button
            className="btn-continue-shopping"
            onClick={() => navigate('/')}
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <div className="item-image">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p className="item-category">{item.category}</p>
                  <p className="item-price">${item.price.toFixed(2)} each</p>
                </div>
                <div className="item-quantity">
                  <p>Quantity: <strong>{item.cartQuantity}</strong></p>
                </div>
                <div className="item-subtotal">
                  <p>Subtotal:</p>
                  <p className="subtotal-amount">${calculateSubtotal(item).toFixed(2)}</p>
                </div>
                <button
                  className="btn-remove"
                  onClick={() => onRemoveFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div className="summary-content">
              <div className="summary-item">
                <span>Number of Items:</span>
                <span>{cartItems.length}</span>
              </div>
              <div className="summary-item">
                <span>Total Quantity:</span>
                <span>{cartItems.reduce((sum, item) => sum + item.cartQuantity, 0)}</span>
              </div>
              <div className="summary-item total">
                <span>Total Amount:</span>
                <span>${calculateTotal().toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="cart-actions">
            <button
              className="btn-continue-shopping"
              onClick={() => navigate('/')}
            >
              Continue Shopping
            </button>
            <button className="btn-checkout">
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
