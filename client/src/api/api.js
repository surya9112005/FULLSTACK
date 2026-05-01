import axios from 'axios';

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001/api';

const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const attachToken = (token) => {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
};

export const loginUser = (payload) => api.post('/auth/login', payload);
export const registerUser = (payload) => api.post('/auth/register', payload);
export const fetchFeed = (page = 1, limit = 12) => api.get('/videos/feed', { params: { page, limit } });
export const likeVideo = (id) => api.post(`/videos/${id}/like`);
export const uploadVideo = (formData) => api.post('/videos/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export default api;
