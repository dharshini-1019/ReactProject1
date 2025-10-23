// src/pages/Services/Women.jsx
import React from 'react';
import '../Services.css';

const Women = () => {
  return (
    <div className="service-page">
      <div className="service-hero women-hero">
        <h1>Women's Collection</h1>
        <p>Elegant, sophisticated, and timeless fashion for the modern woman</p>
      </div>
      
      <div className="service-container">
        <div className="service-content">
          <h2>Discover Your Signature Style</h2>
          
          <div className="service-section">
            <h3>About Our Women's Collection</h3>
            <p>
              Our Women's Collection is a celebration of femininity, elegance, and confidence. 
              Each piece is meticulously designed to enhance your natural beauty while providing 
              unparalleled comfort and style. From boardroom meetings to evening galas, our 
              collection ensures you make a lasting impression wherever you go.
            </p>
          </div>

          <div className="service-section">
            <h3>Premium Quality & Craftsmanship</h3>
            <p>
              We believe that quality should never be compromised. Our women's dresses are 
              crafted from the finest fabrics including silk, chiffon, lace, and premium 
              cotton blends. Each garment undergoes rigorous quality checks to ensure perfect 
              stitching, flawless finishes, and long-lasting durability.
            </p>
          </div>

          <div className="service-section">
            <h3>Featured Categories</h3>
            <div className="service-features">
              <div className="feature">
                <h4>Evening Wear</h4>
                <p>Stunning gowns and cocktail dresses for special occasions and formal events</p>
              </div>
              <div className="feature">
                <h4>Office Attire</h4>
                <p>Professional and sophisticated dresses perfect for the workplace</p>
              </div>
              <div className="feature">
                <h4>Casual Collection</h4>
                <p>Comfortable yet stylish dresses for everyday wear and casual outings</p>
              </div>
              <div className="feature">
                <h4>Seasonal Trends</h4>
                <p>Latest fashion trends updated seasonally to keep you ahead in style</p>
              </div>
            </div>
          </div>

          <div className="service-section">
            <h3>Perfect Fit Guarantee</h3>
            <p>
              We understand that every woman is unique. That's why we offer comprehensive 
              size guides and fit recommendations. Our collection includes sizes from XS to 
              Plus sizes, ensuring every woman can find her perfect fit. Not satisfied with 
              the fit? We offer easy exchanges and alterations services.
            </p>
          </div>

          <div className="service-section">
            <h3>Sustainable Fashion</h3>
            <p>
              We are committed to sustainable fashion practices. Our women's collection 
              features eco-friendly fabrics and ethical manufacturing processes. By choosing 
              DazzleDress, you're supporting a brand that cares about the environment and 
              fair labor practices.
            </p>
          </div>

          <div className="contact-info">
            <h3>Personal Styling Consultation</h3>
            <p>📍 Visit our store for personalized styling advice</p>
            <p>📞 Book a consultation: 6789450237</p>
            <p>✉️ women@dazzledress.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Women;