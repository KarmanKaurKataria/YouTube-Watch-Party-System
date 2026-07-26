import axios from 'axios';

/**
 * Central axios instance. Base URL is read from env so the frontend can be
 * pointed at the real Node/Express backend once it exists, without any
 * code changes here.
 */
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('watchparty_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
