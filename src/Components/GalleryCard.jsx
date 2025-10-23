// src/components/GalleryCard.jsx
import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/slices/cartSlice';
import './GalleryCard.css';

const GalleryCard = ({ dress }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(dress));
    alert(`${dress.name} added to cart!`);
  };

  return (
    <div className="gallery-card">
      <div className="card-image">
        <img src={dress.image} alt={dress.name} />
      </div>
      <div className="card-content">
        <h3>{dress.name}</h3>
        <p className="card-description">{dress.description}</p>
        <div className="card-footer">
          <span className="price">₹{dress.price}</span>
          <button 
            className="btn-cart"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default GalleryCard;