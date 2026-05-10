
// =============================================
// calculateCartTotal.js — Calcul du total panier
// Utilisé par CartContext (Membre 1)
// items : tableau de { price, quantity }
// =============================================

export const calculateCartTotal = (items) => {
  return items.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);
};

