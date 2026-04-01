import api from './auth';

export const getDownloadUrl = async (orderId: string) => {
  const response = await api.get(`/api/orders/${orderId}/download`);
  return response.data;
};
