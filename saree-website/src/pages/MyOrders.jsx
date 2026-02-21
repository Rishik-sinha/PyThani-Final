import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '@clerk/clerk-react';
import { FaBox, FaCheckCircle, FaClock, FaTimesCircle, FaShoppingBag } from 'react-icons/fa';
import './MyOrders.css';

const API_URL = 'http://localhost:5001';

function MyOrders() {
  const { user, isSignedIn, isLoaded } = useUser();
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isLoaded) {
      if (isSignedIn && user) {
        fetchUserOrders();
      } else {
        setIsLoading(false);
      }
    }
  }, [isLoaded, isSignedIn, user]);

  const fetchUserOrders = async () => {
    setIsLoading(true);
    setError(null);
    try {
      console.log("Fetching orders for user:", user.id);
      const response = await fetch(`${API_URL}/api/orders/user/${user.id}`);
      console.log("Response status:", response.status);
      if (response.ok) {
        const data = await response.json();
        console.log("Orders fetched:", data);
        setOrders(data);
      } else {
        setError("Failed to fetch orders");
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
      setError("Cannot connect to server. Please make sure the server is running.");
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Accepted':
        return <FaCheckCircle className="status-icon accepted" />;
      case 'Cancelled':
        return <FaTimesCircle className="status-icon cancelled" />;
      default:
        return <FaClock className="status-icon processing" />;
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'Accepted':
        return 'status-accepted';
      case 'Cancelled':
        return 'status-cancelled';
      default:
        return 'status-processing';
    }
  };

  if (!isLoaded) {
    return <div className="myorders-loading">Loading...</div>;
  }

  if (!isSignedIn) {
    return (
      <div className="myorders-container">
        <div className="myorders-not-logged-in">
          <FaBox className="not-logged-icon" />
          <h2>Please Log In</h2>
          <p>You need to be logged in to view your orders.</p>
          <Link to="/" className="go-home-btn">Go to Homepage</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="myorders-container">
      <div className="myorders-header">
        <h1><FaBox /> My Orders</h1>
        <p>Track and view your order history</p>
      </div>

      {isLoading ? (
        <div className="myorders-loading">Loading your orders...</div>
      ) : error ? (
        <div className="myorders-empty">
          <FaTimesCircle className="empty-icon" style={{color: '#e74c3c'}} />
          <h2>Error Loading Orders</h2>
          <p>{error}</p>
          <button onClick={fetchUserOrders} className="start-shopping-btn">Try Again</button>
        </div>
      ) : orders.length === 0 ? (
        <div className="myorders-empty">
          <FaShoppingBag className="empty-icon" />
          <h2>No Orders Yet</h2>
          <p>You haven't placed any orders yet. Start shopping!</p>
          <Link to="/" className="start-shopping-btn">Start Shopping</Link>
        </div>
      ) : (
        <div className="myorders-list">
          {orders.map((order) => (
            <div className="order-card" key={order._id}>
              <div className="order-card-header">
                <div className="order-info">
                  <span className="order-id">Order #{order._id.slice(-8).toUpperCase()}</span>
                  <span className="order-date">
                    {new Date(order.createdAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </span>
                </div>
                <div className={`order-status ${getStatusClass(order.status)}`}>
                  {getStatusIcon(order.status)}
                  <span>{order.status || 'Processing'}</span>
                </div>
              </div>

              <div className="order-items">
                {order.items && order.items.map((item, index) => (
                  <div className="order-item" key={index}>
                    <img src={item.imageUrl} alt={`Design ${index + 1}`} className="order-item-image" />
                  </div>
                ))}
              </div>

              <div className="order-card-footer">
                <div className="delivery-info">
                  <strong>Delivery to:</strong>
                  <p>{order.userDetails?.firstName} {order.userDetails?.lastName}</p>
                  <p className="address">{order.userDetails?.address}</p>
                </div>
                <div className="order-meta">
                  <span className="items-count">{order.items?.length || 0} item(s)</span>
                  <span className="payment-method">
                    {(order.userDetails?.paymentMethod || 'COD').toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyOrders;
