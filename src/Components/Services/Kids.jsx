// src/pages/Services/Kids.jsx
import React from 'react';
import '../Services.css';

const Kids = () => {
  return (
    <div className="service-page">
      <div className="service-hero kids-hero">
        <h1>Kids Collection</h1>
        <p>Adorable, comfortable, and safe fashion for your little ones</p>
      </div>
      
      <div className="service-container">
        <div className="service-content">
          <h2>Style and Comfort for Children</h2>
          
          <div className="service-section">
            <h3>About Our Kids Collection</h3>
            <p>
              Our Kids Collection is designed with love, care, and attention to detail. 
              We understand that children need clothing that's not only cute but also 
              comfortable, durable, and safe. From playful everyday wear to special 
              occasion outfits, we create pieces that children love to wear and parents 
              feel good about.
            </p>
          </div>

          <div className="service-section">
            <h3>Child-Safe Materials</h3>
            <p>
              Safety is our top priority. All our children's clothing is made from 
              hypoallergenic, breathable fabrics that are gentle on sensitive skin. 
              We use non-toxic dyes, secure fastenings, and avoid any small parts 
              that could pose choking hazards. Every piece meets international safety 
              standards for children's clothing.
            </p>
          </div>

          <div className="service-section">
            <h3>Age-Appropriate Collections</h3>
            <div className="service-features">
              <div className="feature">
                <h4>Infants (0-24 months)</h4>
                <p>Soft, comfortable onesies and rompers with easy diaper access</p>
              </div>
              <div className="feature">
                <h4>Toddlers (2-4 years)</h4>
                <p>Play-friendly outfits with fun designs and easy movement</p>
              </div>
              <div className="feature">
                <h4>Children (5-12 years)</h4>
                <p>Stylish outfits that reflect their growing personality</p>
              </div>
              <div className="feature">
                <h4>Special Occasions</h4>
                <p>Beautiful dresses and suits for birthdays, weddings, and holidays</p>
              </div>
            </div>
          </div>

          <div className="service-section">
            <h3>Durability & Practicality</h3>
            <p>
              We design kids' clothing to withstand the rigors of play and frequent 
              washing. Reinforced seams, stain-resistant fabrics, and easy-care materials 
              ensure that our clothes look great wash after wash. Practical features like 
              adjustable waistbands and growth-friendly designs make our clothing last longer.
            </p>
          </div>

          <div className="service-section">
            <h3>Fun & Educational Designs</h3>
            <p>
              Our collection features educational patterns, favorite characters, and 
              colorful designs that stimulate children's imagination. We believe clothing 
              should be fun and expressive, allowing children to showcase their unique 
              personalities while learning and growing.
            </p>
          </div>

          <div className="contact-info">
            <h3>Family Styling Services</h3>
            <p>📍 Family outfit consultations available</p>
            <p>📞 Kids specialist: +1 (555) 123-4569</p>
            <p>✉️ kids@dazzledress.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Kids;