import api from './api';

const catalogService = {

  getAllProducts: async () => {
    const response = await api.get('/catalog/products');
    return response.data;
  },

  getProductById: async (id) => {
    const response = await api.get(`/catalog/products/${id}`);
    return response.data;
  },

  searchProducts: async (keyword) => {
    const response = await api.get('/catalog/products/search', {
      params: { name: keyword },
    });
    return response.data;
  },

  getProductsByCategory: async (categoryId) => {
    const response = await api.get(`/catalog/products/category/${categoryId}`);
    return response.data;
  },

  getAllCategories: async () => {
    const response = await api.get('/catalog/categories');
    return response.data;
  },

};

export default catalogService;