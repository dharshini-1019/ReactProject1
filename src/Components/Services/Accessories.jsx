// src/pages/Services/Accessories.jsx
import React from 'react';
import '../Services.css';

const Accessories = () => {
  return (
    <div className="service-page">
      <div className="service-hero accessories-hero">
        <h1>Accessories Collection</h1>
        <p>The perfect finishing touches to complete your look</p>
      </div>
      
      <div className="service-container">
        <div className="service-content">
          <h2>Complete Your Style Story</h2>
          
          <div className="service-section">
            <h3>About Our Accessories Collection</h3>
            <p>
              Accessories are the exclamation point of any outfit. Our carefully curated 
              accessories collection features pieces that add personality, elegance, and 
              sophistication to your look. From statement jewelry to practical handbags, 
              each item is designed to complement our clothing collections and elevate 
              your personal style.
            </p>
          </div>

          <div className="service-section">
            <h3>Quality Craftsmanship</h3>
            <p>
              We believe that accessories should be as well-made as the clothing they 
              accompany. Our accessories feature premium materials including genuine 
              leather, sterling silver, natural stones, and high-quality metals. Each 
              piece is crafted with precision and attention to detail, ensuring beauty 
              and durability.
            </p>
          </div>

          <div className="service-section">
            <h3>Accessory Categories</h3>
            <div className="service-features">
              <div className="feature">
                <h4>Jewelry</h4>
                <p>Elegant necklaces, earrings, bracelets, and rings for every occasion</p>
              </div>
              <div className="feature">
                <h4>Handbags & Purses</h4>
                <p>Stylish and functional bags from clutches to everyday totes</p>
              </div>
              <div className="feature">
                <h4>Scarves & Wraps</h4>
                <p>Luxurious fabrics to add color and texture to any outfit</p>
              </div>
              <div className="feature">
                <h4>Belts & More</h4>
                <p>Functional accessories that combine style and practicality</p>
              </div>
            </div>
          </div>

          <div className="service-section">
            <h3>Versatile Styling</h3>
            <p>
              Our accessories are designed to be versatile and timeless. Mix and match 
              pieces to create different looks with the same core wardrobe. We provide 
              styling guides and suggestions to help you make the most of each accessory, 
              whether you're dressing for work, special events, or casual outings.
            </p>
          </div>

          <div className="service-section">
            <h3>Seasonal Collections</h3>
            <p>
              Stay current with our regularly updated seasonal collections. We introduce 
              new colors, materials, and designs that reflect current trends while 
              maintaining the timeless quality that defines DazzleDress. From summer 
              brights to winter warmth, we have accessories for every season.
            </p>
          </div>

          <div className="contact-info">
            <h3>Accessory Styling Consultation</h3>
            <p>📍 Learn to accessorize like a pro</p>
            <p>📞 Style advice: +1 (555) 123-4570</p>
            <p>✉️ accessories@dazzledress.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Accessories;