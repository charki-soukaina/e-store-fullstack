
// =============================================
// formatPrice.js — Utilitaire d'affichage des prix
// Exemple : 349.99 → "349,99 €"
// =============================================

export const formatPrice = (price) => {
  if (price === null || price === undefined) return '—';
  return new Intl.NumberFormat('fr-MA', {
    style: 'currency',
    currency: 'MAD',
    minimumFractionDigits: 2,
  }).format(price);
};
// Note : si le backend utilise EUR, remplace 'MAD' par 'EUR'


