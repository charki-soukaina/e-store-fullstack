import api from './api';

const cartService = {
  // GET /api/cart/{userId}
  getCart: (userId) =>
    api.get(`/cart/${userId}`).then(r => r.data),

  // POST /api/cart/{userId}/add
  addToCart: (userId, productId, quantity) =>
    api.post(`/cart/${userId}/add`, { productId, quantity }).then(r => r.data),

  // PUT /api/cart/{userId}/item/{itemId}?quantity=X
  updateQuantity: (userId, itemId, quantity) =>
    api.put(`/cart/${userId}/item/${itemId}`, null, { params: { quantity } }).then(r => r.data),

  // DELETE /api/cart/{userId}/item/{itemId}
  removeItem: (userId, itemId) =>
    api.delete(`/cart/${userId}/item/${itemId}`).then(r => r.data),
};

export default cartService;