import { createSlice } from '@reduxjs/toolkit';

const videosSlice = createSlice({
  name: 'videos',
  initialState: {
    items: [],
    page: 1,
    total: 0,
    loading: false,
    error: null,
  },
  reducers: {
    fetchStart(state) {
      state.loading = true;
      state.error = null;
    },
    fetchSuccess(state, action) {
      state.loading = false;
      state.items = [...state.items, ...action.payload.videos];
      state.page = action.payload.page;
      state.total = action.payload.total;
    },
    fetchReset(state) {
      state.items = [];
      state.page = 1;
      state.total = 0;
    },
    likeOptimistic(state, action) {
      const video = state.items.find((item) => item._id === action.payload.id);
      if (video) video.likeCount += 1;
    },
    setError(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { fetchStart, fetchSuccess, fetchReset, likeOptimistic, setError } = videosSlice.actions;
export default videosSlice.reducer;
