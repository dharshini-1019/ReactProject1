// src/pages/Home.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  const handleShopNow = () => {
    navigate('/gallery');
  };

  return (
    <div className="home">
      {/* Hero Banner */}
      <section className="hero-banner">
        <div className="hero-content">
          <h1>Welcome to DazzleDress</h1>
          <p>Discover the perfect dress for every occasion</p>
          <button 
            className="btn btn-primary hero-btn"
            onClick={handleShopNow}
          >
            Shop Now
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;