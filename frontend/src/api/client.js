import axios from 'axios';
 
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
});
 
// Attach JWT on every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('ellipse_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
 
// Handle 401 globally — clear token & redirect
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('ellipse_token');
      localStorage.removeItem('ellipse_user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);
 
export default api;
 