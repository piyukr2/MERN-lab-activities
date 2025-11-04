// Redux slice for authentication state management
import { createSlice } from '@reduxjs/toolkit';

// Initial state for authentication
const initialState = {
  token: null,  // JWT token for API requests
  user: null    // User object with user information
};

// Create authentication slice with reducers
const authSlice = createSlice({
  name: 'auth', // Name of the slice
  initialState, // Initial state defined above
  reducers: {
    // Action to set authentication data after login/signup
    setCredentials: (state, action) => {
      const { token, user } = action.payload;
      state.token = token; // Store the JWT token
      state.user = user;   // Store user information
    },
    
    // Action to clear authentication data after logout
    clearCredentials: (state) => {
      state.token = null; // Clear the token
      state.user = null;  // Clear user information
    },
    
    // Action to update only the token (useful for token refresh)
    setToken: (state, action) => {
      state.token = action.payload; // Update only the token
    }
  }
});

// Export the action creators
export const { setCredentials, clearCredentials, setToken } = authSlice.actions;

// Export the reducer
export default authSlice.reducer;

// Selector to get authentication state
export const selectAuth = (state) => state.auth;

// Selector to check if user is authenticated
export const selectIsAuthenticated = (state) => !!state.auth.token;

