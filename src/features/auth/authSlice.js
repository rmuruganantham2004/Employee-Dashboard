import { createSlice } from '@reduxjs/toolkit';

// Initial state for authentication
const initialState = {
  isLoggedIn: false,
  user: null,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Action to handle login
    login: (state, action) => {
      state.isLoggedIn = true;
      state.user = action.payload; // payload will be the user object or name
    },
    // Action to handle logout
    logout: (state) => {
      state.isLoggedIn = false;
      state.user = null;
    },
  },
});

export const { login, logout } = authSlice.actions;

export default authSlice.reducer;