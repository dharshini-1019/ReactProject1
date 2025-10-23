// src/pages/Services/Men.jsx
import React from 'react';
import '../Services.css';

const Men = () => {
  return (
    <div className="service-page">
      <div className="service-hero men-hero">
        <h1>Men's Collection</h1>
        <p>Sharp, sophisticated, and stylish fashion for the modern gentleman</p>
      </div>
      
      <div className="service-container">
        <div className="service-content">
          <h2>Elevate Your Style</h2>
          
          <div className="service-section">
            <h3>About Our Men's Collection</h3>
            <p>
              Our Men's Collection combines classic elegance with contemporary style. 
              Designed for the modern gentleman who values quality, comfort, and sophistication, 
              each piece reflects our commitment to exceptional craftsmanship and timeless design. 
              From formal occasions to casual gatherings, dress to impress with confidence.
            </p>
          </div>

          <div className="service-section">
            <h3>Premium Materials & Construction</h3>
            <p>
              We source only the finest materials including premium wool, Egyptian cotton, 
              Italian silk, and high-quality synthetic blends. Our attention to detail in 
              construction ensures that every garment offers perfect fit, comfort, and 
              long-lasting quality that withstands the test of time.
            </p>
          </div>

          <div className="service-section">
            <h3>Collection Highlights</h3>
            <div className="service-features">
              <div className="feature">
                <h4>Formal Wear</h4>
                <p>Elegant suits, tuxedos, and formal shirts for special occasions</p>
              </div>
              <div className="feature">
                <h4>Business Attire</h4>
                <p>Professional blazers, dress pants, and business-casual options</p>
              </div>
              <div className="feature">
                <h4>Casual Collection</h4>
                <p>Stylish yet comfortable outfits for everyday wear</p>
              </div>
              <div className="feature">
                <h4>Seasonal Essentials</h4>
                <p>Weather-appropriate clothing updated for each season</p>
              </div>
            </div>
          </div>

          <div className="service-section">
            <h3>Custom Tailoring Services</h3>
            <p>
              Achieve the perfect fit with our custom tailoring services. Our experienced 
              tailors work with you to create garments that fit your unique body shape 
              perfectly. From minor alterations to complete custom suits, we ensure you 
              look and feel your best in every outfit.
            </p>
          </div>

          <div className="service-section">
            <h3>Style Guidance</h3>
            <p>
              Not sure what works best for you? Our style consultants are here to help. 
              We offer personalized style recommendations based on your preferences, 
              body type, and occasion needs. Transform your wardrobe with pieces that 
              truly represent your personal style.
            </p>
          </div>

          <div className="contact-info">
            <h3>Professional Styling Services</h3>
            <p>📍 Schedule a personal styling session</p>
            <p>📞 Consultation: +1 (555) 123-4568</p>
            <p>✉️ men@dazzledress.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Men;