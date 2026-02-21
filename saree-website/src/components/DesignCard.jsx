import React from 'react';
import './DesignCard.css';
import { FaShoppingCart } from 'react-icons/fa';
import { SignInButton } from '@clerk/clerk-react';

// Accept the new 'userId' prop
function DesignCard({ imageUrl, isLoggedIn, onAddToCart, userId }) {

  const handleLoggedInClick = (e) => {
    e.stopPropagation(); 
    // Pass both the imageUrl and the userId to the cart function
    onAddToCart(imageUrl, userId); 
  };

  return (
    <div className="design-card-masonry">
      <div className="card-image-wrapper">
        <img 
          src={imageUrl || 'https://via.placeholder.com/400x500.png?text=Saree+Design'} 
          alt="AI Generated Saree Design" 
          className="card-image-masonry" 
        />
      </div>
      
      <div className="card-overlay">
        {isLoggedIn ? (
          // If logged in, call the handler that passes the userId
          <button className="card-btn-overlay" onClick={handleLoggedInClick}>
            <FaShoppingCart /> Add to Cart
          </button>
        ) : (
          // If not logged in, Clerk's button will open the login modal
          <SignInButton mode="modal" afterSignInUrl="/" afterSignUpUrl="/">
            <button className="card-btn-overlay">
              <FaShoppingCart /> Add to Cart
            </button>
          </SignInButton>
        )}
      </div>
    </div>
  );
}

export default DesignCard;