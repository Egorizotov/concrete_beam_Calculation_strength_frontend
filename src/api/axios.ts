import axios from 'axios';

// Запросы идут на Vite proxy, поэтому браузер обращается к тому же origin.
export const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
  timeout: 15000,
});

export const authApi = axios.create({
  baseURL: '/api',
  withCredentials: true,
  timeout: 15000,
});

export default api;
