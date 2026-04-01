import api from './auth';

export const uploadProduct = async (formData: FormData) => {
  const response = await api.post('/api/products', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const getProductById = async (id: string) => {
  const response = await api.get(`/api/products/${id}`);
  return response.data;
};
