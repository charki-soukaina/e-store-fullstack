
// // =============================================
// // ORDER SERVICE
// // Domaine : Billing
// // Gère : Commandes et historique
// // Endpoints Spring Boot :
// //   POST /api/orders
// //   GET  /api/orders/user/{userId}
// //   GET  /api/orders/{orderId}
// // =============================================



// import api from './api';

// const orderService = {
//   createOrder: async (userId) => {
//     const response = await api.post(`/orders/${userId}`);
//     return response.data;
//   },
//   getOrdersByUser: async (userId) => {
//     const response = await api.get(`/orders/${userId}/orders`);
//     return response.data;
//   },
//   getOrderById: async (userId, orderId) => {
//     const response = await api.get(`/orders/${userId}/${orderId}`);
//     return response.data;
//   },
// };

// export default orderService;








import api from './api';

// =============================================
// ORDER SERVICE — Compatible avec BillingService.java
// Endpoints reels :
//   POST /api/orders/{userId}
//   GET  /api/orders/{userId}/orders
//   GET  /api/orders/{userId}/{orderId}
//
// Backend retourne OrderResponse :
//   id, userId, status, totalAmount
//   items[] : productId, productName, imageUrl,
//             quantity, priceAtOrder, subtotal
//   orderedAt
// =============================================

const orderService = {

  // Creer une commande depuis le panier
  // Le backend recupere le panier automatiquement via userId
  createOrder: async (userId) => {
    const response = await api.post(`/orders/${userId}`);
    return response.data;
  },

  // Historique des commandes
  getOrdersByUser: async (userId) => {
    const response = await api.get(`/orders/${userId}/orders`);
    return response.data;
  },

  // Detail d'une commande
  getOrderById: async (userId, orderId) => {
    const response = await api.get(`/orders/${userId}/${orderId}`);
    return response.data;
  },

};

export default orderService;