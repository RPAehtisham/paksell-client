import api from './auth';

export const initiateCheckout = async (productId: string | number) => {
  const response = await api.post('/api/checkout/initiate', { productId });
  return response.data;
};
