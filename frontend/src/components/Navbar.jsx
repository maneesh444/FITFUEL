import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { cartCount } = useCart();

  return (
    <nav className="navbar glass-panel">
      <div className="container nav-container">
        <Link to="/" className="nav-logo">
          FIT<span className="gradient-text">FUEL</span>
        </Link>
        <div className="nav-links">
          <Link to="/shop" className="nav-link">Shop Supplements</Link>
          <Link to="/diet-planner" className="nav-link highlight">Diet Planner</Link>
        </div>
        <div className="nav-actions">
          <Link to="/cart" className="btn btn-secondary">Cart ({cartCount})</Link>
          <Link to="/login" className="btn btn-primary">Login</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
