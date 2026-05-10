// import api from './api';

// // =============================================
// // INVENTORY SERVICE
// // Domaine : Inventory
// // Gère : Vérification et consultation du stock
// // Endpoints Spring Boot :
// //   GET  /api/inventory/product/{productId}
// // =============================================

// const inventoryService = {

//   // ── Récupérer le stock d'un produit ─────────────────────────
//   // Utilisé dans ProductDetail pour afficher la disponibilité
//   getInventoryByProduct: async (productId) => {
//     const response = await api.get(`/inventory/product/${productId}`);
//     return response.data;
//   },

//   // ── Vérifier si un produit est disponible ───────────────────
//   // Retourne true si quantité > 0
//   isAvailable: async (productId) => {
//     try {
//       const inventory = await inventoryService.getInventoryByProduct(productId);
//       return inventory && inventory.quantity > 0;
//     } catch {
//       return false;
//     }
//   },

// };

// export default inventoryService;

import api from './api';

const inventoryService = {
  getInventoryByProduct: async (productId) => {
    const response = await api.get(`/inventory/${productId}`);
    return response.data;
  },
  isAvailable: async (productId, quantity = 1) => {
    try {
      const response = await api.get(`/inventory/${productId}/available`, {
        params: { quantity },
      });
      return response.data;
    } catch {
      return false;
    }
  },
};

export default inventoryService;