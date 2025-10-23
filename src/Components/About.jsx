// src/pages/About.jsx
import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-container">
        <div className="about-content">
          <h1>About DazzleDress</h1>
          
          <div className="about-section">
            <h2>Our Story</h2>
            <p>
              Founded in 2010, DazzleDress has been at the forefront of fashion innovation, 
              bringing exquisite designs and unparalleled quality to fashion enthusiasts worldwide. 
              What started as a small boutique in the heart of the city has now blossomed into 
              a premier destination for those who appreciate elegance and style.
            </p>
          </div>

          <div className="about-section">
            <h2>Our Mission</h2>
            <p>
              At DazzleDress, we believe that every individual deserves to feel confident and 
              beautiful in what they wear. Our mission is to create stunning, high-quality 
              dresses that not only make you look good but make you feel extraordinary. 
              We are committed to sustainable fashion practices and ethical manufacturing processes.
            </p>
          </div>

          <div className="about-section">
            <h2>Our Collections</h2>
            <p>
              From elegant evening gowns perfect for special occasions to casual day dresses 
              for everyday wear, our collections are carefully curated to suit every style and 
              occasion. Each piece is crafted with attention to detail, using only the finest 
              fabrics and materials to ensure comfort, durability, and timeless appeal.
            </p>
          </div>

          <div className="about-section">
            <h2>Quality & Craftsmanship</h2>
            <p>
              We take pride in our exceptional craftsmanship. Every dress in our collection 
              undergoes rigorous quality checks to ensure it meets our high standards. 
              Our team of experienced designers and tailors work tirelessly to bring you 
              pieces that combine traditional techniques with contemporary designs.
            </p>
          </div>

          <div className="about-section">
            <h2>Our Commitment</h2>
            <p>
              Beyond creating beautiful clothing, we are committed to making a positive 
              impact. We partner with local artisans, support fair trade practices, and 
              continuously work towards reducing our environmental footprint. When you 
              choose DazzleDress, you're not just buying a dress – you're supporting 
              a community and a vision for a better fashion industry.
            </p>
          </div>

          <div className="about-section">
            <h2>Visit Us</h2>
            <p>
              We invite you to visit our flagship store and experience the DazzleDress 
              difference firsthand. Our knowledgeable staff is always ready to help you 
              find the perfect dress for any occasion. Whether you're preparing for a 
              wedding, a corporate event, or simply want to refresh your wardrobe, 
              we're here to make your shopping experience unforgettable.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;