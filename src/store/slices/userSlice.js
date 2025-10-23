// src/store/slices/userSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isLoggedIn: false,
  userData: null,
  loading: false,
  error: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.loading = false;
      state.isLoggedIn = true;
      state.userData = action.payload;
      state.error = null;
      // Save to localStorage for persistence
      localStorage.setItem('user', JSON.stringify(action.payload));
    },
    loginFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
      state.isLoggedIn = false;
      state.userData = null;
    },
    logout: (state) => {
      state.isLoggedIn = false;
      state.userData = null;
      state.error = null;
      localStorage.removeItem('user');
    },
    updateUser: (state, action) => {
      state.userData = { ...state.userData, ...action.payload };
      localStorage.setItem('user', JSON.stringify(state.userData));
    },
  },
});

export const { loginStart, loginSuccess, loginFailure, logout, updateUser } = userSlice.actions;

export default userSlice.reducer;