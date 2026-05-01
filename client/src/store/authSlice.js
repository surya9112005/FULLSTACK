import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  token: localStorage.getItem('streamforge_token') || null,
  user: JSON.parse(localStorage.getItem('streamforge_user')) || null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(state, action) {
      state.token = action.payload.token;
      state.user = action.payload.user;
      localStorage.setItem('streamforge_token', action.payload.token);
      localStorage.setItem('streamforge_user', JSON.stringify(action.payload.user));
    },
    logout(state) {
      state.token = null;
      state.user = null;
      localStorage.removeItem('streamforge_token');
      localStorage.removeItem('streamforge_user');
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
