// src/store/slices/cartSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  totalAmount: 0,
  totalQuantity: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const newItem = action.payload;
      const existingItem = state.items.find(item => item.id === newItem.id);
      
      // Convert price string to number (remove commas and convert to number)
      const priceValue = parseFloat(newItem.price.replace(/,/g, ''));
      
      if (!existingItem) {
        state.items.push({
          ...newItem,
          quantity: 1,
          totalPrice: priceValue
        });
      } else {
        existingItem.quantity++;
        existingItem.totalPrice += priceValue;
      }
      
      state.totalQuantity++;
      state.totalAmount += priceValue;
    },
    removeFromCart: (state, action) => {
      const id = action.payload;
      const existingItem = state.items.find(item => item.id === id);
      
      if (existingItem) {
        const priceValue = parseFloat(existingItem.price.replace(/,/g, ''));
        
        if (existingItem.quantity === 1) {
          state.items = state.items.filter(item => item.id !== id);
        } else {
          existingItem.quantity--;
          existingItem.totalPrice -= priceValue;
        }
        
        state.totalQuantity--;
        state.totalAmount -= priceValue;
      }
    },
    clearCart: (state) => {
      state.items = [];
      state.totalAmount = 0;
      state.totalQuantity = 0;
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const existingItem = state.items.find(item => item.id === id);
      
      if (existingItem) {
        const priceValue = parseFloat(existingItem.price.replace(/,/g, ''));
        const quantityDifference = quantity - existingItem.quantity;
        
        existingItem.quantity = quantity;
        existingItem.totalPrice = priceValue * quantity;
        
        state.totalQuantity += quantityDifference;
        state.totalAmount += priceValue * quantityDifference;
      }
    },
  },
});

export const { addToCart, removeFromCart, clearCart, updateQuantity } = cartSlice.actions;

export default cartSlice.reducer;