import api from './api';

// =============================================
// REVIEW SERVICE
// Domaine : MongoDB (données documentaires)
// Gère : Avis produits stockés dans MongoDB
// Endpoints Spring Boot :
//   POST /api/reviews
//   GET  /api/reviews/product/{productId}
// =============================================

const reviewService = {

  // ── Créer un avis produit ────────────────────────────────────
  // Stocké dans MongoDB (données semi-structurées)
  // reviewData : { productId, userId, authorName, rating, comment }
  createReview: async (reviewData) => {
    const response = await api.post('/reviews', reviewData);
    return response.data;
  },

  // ── Récupérer tous les avis d'un produit ────────────────────
  // Utilisé dans ProductDetail.jsx pour afficher les avis
  getReviewsByProduct: async (productId) => {
    const response = await api.get(`/reviews/product/${productId}`);
    return response.data;
  },

};

export default reviewService;