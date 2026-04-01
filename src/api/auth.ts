import axios from 'axios';

// The base URL should be configured via environment variables, 
// using relative paths here so it can be proxied in dev, or matched in prod.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const login = async (data: any) => {
  const response = await api.post('/api/auth/login', data);
  return response.data;
};

export const register = async (data: any) => {
  const response = await api.post('/api/auth/register', data);
  return response.data;
};

export default api;
