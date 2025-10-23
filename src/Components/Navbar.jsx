// src/components/Navbar.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout, loginStart, loginSuccess, loginFailure } from '../store/slices/userSlice';
import './Navbar.css';

const Navbar = () => {
  const { isLoggedIn, userData } = useSelector((state) => state.user);
  const { totalQuantity } = useSelector((state) => state.cart);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showSignInModal, setShowSignInModal] = useState(false);
  const dropdownRef = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSignOut = () => {
    dispatch(logout());
    setShowDropdown(false);
    navigate('/');
  };

  return (
    <>
      <nav className="navbar">
        <div className="nav-container">
          <Link to="/" className="nav-logo">
            <img src="data:image/jpeg;base64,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" alt="DazzleDress" className="logo"/>
            DazzleDress
          </Link> <br /> <br />
          
          <div className="nav-menu">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/about" className="nav-link">About</Link>
            
            <div 
              className="nav-link dropdown-trigger" 
              onMouseEnter={() => setShowDropdown(true)}
              ref={dropdownRef}
            >
              Services
              {showDropdown && (
                <div className="dropdown-menu" onMouseLeave={() => setShowDropdown(false)}>
                  <Link to="/services/women" className="dropdown-item">Women</Link>
                  <Link to="/services/men" className="dropdown-item">Men</Link>
                  <Link to="/services/kids" className="dropdown-item">Kids</Link>
                  <Link to="/services/accessories" className="dropdown-item">Accessories</Link>
                </div>
              )}
            </div>
            
            <Link to="/gallery" className="nav-link">Gallery</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
            <Link to="/cart" className="nav-link">
              Cart {totalQuantity > 0 && <span className="cart-count">{totalQuantity}</span>}
            </Link>
            
            {isLoggedIn ? (
              <div className="user-section">
                <div 
                  className="user-avatar"
                  onClick={() => setShowDropdown(!showDropdown)}
                >
                  <span className="avatar">👤</span>
                  <span className="username">{userData?.name}</span>
                </div>
                {showDropdown && (
                  <div className="dropdown-menu">
                    <button onClick={handleSignOut} className="dropdown-item">Sign Out</button>
                  </div>
                )}
              </div>
            ) : (
              <div className="auth-buttons">
                <button 
                  className="btn-signin"
                  onClick={() => setShowSignInModal(true)}
                >
                  Sign In
                </button>
                <Link to="/registration" className="btn-signup">
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </nav>

      {showSignInModal && (
        <SignInModal 
          onClose={() => setShowSignInModal(false)}
        />
      )}
    </>
  );
};

// SignInModal Component
const SignInModal = ({ onClose }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.user);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginStart());
    
    // Simulate sign in - in real app, you'd verify credentials via API
    const user = localStorage.getItem('user');
    if (user) {
      const userData = JSON.parse(user);
      if (userData.email === formData.email && userData.password === formData.password) {
        dispatch(loginSuccess(userData));
        onClose();
      } else {
        dispatch(loginFailure('Invalid credentials'));
      }
    } else {
      dispatch(loginFailure('No user found. Please sign up first.'));
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>Sign In</h2>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Password:</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>
        <p>
          Don't have an account?{' '}
          <Link to="/registration" onClick={onClose}>
            Sign up here
          </Link>
        </p>
        <button onClick={onClose} className="btn-close">Close</button>
      </div>
    </div>
  );
};

export default Navbar;