
import api from './auth';
import axios from 'axios';

export const getDashboardSummary = async () => {
  const response = await api.get('/api/seller/dashboard-summary');
  return response.data;
};

export const getSellerProducts = async () => {
  const response = await api.get('/api/seller/products');
  return response.data;
};

export const deleteProduct = async (id: string) => {
  const response = await api.delete(`/api/products/${id}`);
  return response.data;
};

export const getSellerProfile = async () => {
  const response = await api.get('/api/seller/profile');
  return response.data;
};

export const updateSellerProfile = async (profileData: any) => {
  const response = await api.put('/api/seller/profile', profileData);
  return response.data;
};

export const getPublicStore = async (slug: string) => {
  const baseURL = import.meta.env.VITE_API_URL;
  const response = await axios.get(`${baseURL}/api/products/my-store/${slug}`);
  return response.data;
};
