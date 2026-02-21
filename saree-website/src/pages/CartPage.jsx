import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaCheckCircle, FaTrash, FaShoppingBag } from 'react-icons/fa';
import './CartPage.css';

function CartPage({ cartItems, isLoggedIn, onRemoveItem, onCheckout }) {
  const [showSuccess, setShowSuccess] = useState(false);
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    mobile: '',
    address: '',
    paymentMethod: 'cod'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    onCheckout(formData);
    setShowSuccess(true);
    setShowCheckoutForm(false);
    setFormData({ firstName: '', lastName: '', mobile: '', address: '', paymentMethod: 'cod' });
  };

  return (
    <div className="cart-page-container">
      <div className="cart-page-header">
        <h1><FaShoppingBag /> Your Shopping Cart</h1>
        {!showSuccess && !showCheckoutForm && cartItems.length > 0 && (
          <span className="cart-count">{cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}</span>
        )}
      </div>

      {/* SUCCESS VIEW */}
      {showSuccess ? (
        <div className="cart-page-success">
          <FaCheckCircle className="success-icon-large" />
          <h2>Thank You, {formData.firstName || 'Customer'}!</h2>
          <p>Your order has been placed successfully.</p>
          <p className="success-subtext">We will contact you shortly.</p>
          <Link to="/" className="continue-shopping-btn">
            Continue Shopping
          </Link>
        </div>

      /* CHECKOUT FORM VIEW */
      ) : showCheckoutForm ? (
        <div className="cart-page-checkout">
          <h2>Complete Your Order</h2>
          <form className="cart-checkout-form" onSubmit={handlePlaceOrder}>
            <div className="form-row">
              <div className="form-group">
                <label>First Name</label>
                <input 
                  type="text" name="firstName" required 
                  value={formData.firstName} onChange={handleInputChange}
                  placeholder="Enter first name"
                />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input 
                  type="text" name="lastName" required 
                  value={formData.lastName} onChange={handleInputChange}
                  placeholder="Enter surname"
                />
              </div>
            </div>
            <div className="form-group">
              <label>Mobile Number</label>
              <input 
                type="tel" name="mobile" required 
                value={formData.mobile} onChange={handleInputChange}
                placeholder="10-digit mobile number"
                pattern="[0-9]{10}"
              />
            </div>
            <div className="form-group">
              <label>Delivery Address</label>
              <textarea 
                name="address" required 
                value={formData.address} onChange={handleInputChange}
                placeholder="Full address with pincode"
                rows="3"
              ></textarea>
            </div>
            <div className="form-group">
              <label>Payment Method</label>
              <select name="paymentMethod" value={formData.paymentMethod} onChange={handleInputChange}>
                <option value="cod">Cash on Delivery</option>
                <option value="upi">UPI / Online Payment</option>
              </select>
            </div>

            <div className="checkout-buttons">
              <button type="button" className="back-btn" onClick={() => setShowCheckoutForm(false)}>
                Back to Cart
              </button>
              <button type="submit" className="place-order-btn">
                Place Order
              </button>
            </div>
          </form>
        </div>

      /* NOT LOGGED IN VIEW */
      ) : !isLoggedIn ? (
        <div className="cart-page-logged-out">
          <p>Please login to view your cart and add items.</p>
          <Link to="/" className="login-button-link">
            Go to Homepage
          </Link>
        </div>

      /* EMPTY CART VIEW */
      ) : cartItems.length === 0 ? (
        <div className="cart-page-empty">
          <FaShoppingBag className="empty-cart-icon" />
          <p>Your cart is currently empty.</p>
          <Link to="/" className="continue-shopping-btn">
            Start Shopping
          </Link>
        </div>

      /* CART ITEMS VIEW */
      ) : (
        <div className="cart-page-content">
          <div className="cart-items-grid">
            {cartItems.map((item, index) => (
              <div className="cart-page-item" key={item._id}>
                <img src={item.imageUrl} alt="Saree Design" className="cart-page-image" />
                <div className="cart-page-item-info">
                  <h3>AI Generated Design #{index + 1}</h3>
                  <p className="item-description">Custom saree design created with AI</p>
                </div>
                <button 
                  className="cart-page-remove-btn"
                  onClick={() => onRemoveItem(item._id)}
                >
                  <FaTrash /> Remove
                </button>
              </div>
            ))}
          </div>
          
          <div className="cart-page-summary">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Total Items:</span>
              <span>{cartItems.length}</span>
            </div>
            <button 
              className="proceed-checkout-btn"
              onClick={() => setShowCheckoutForm(true)}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;