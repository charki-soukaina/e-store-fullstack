import { createContext, useContext, useState, useEffect } from 'react';
import cartService from '../services/cartService';
import { useAuth } from './AuthContext';

export const CartContext = createContext(null); // ✅ IMPORTANT

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [cart, setCart] = useState(null);

  useEffect(() => {
    if (user?.id) fetchCart();
    else setCart(null);
  }, [user]);

  const fetchCart = async () => {
    try {
      setCart(await cartService.getCart(user.id));
    } catch {
      setCart(null);
    }
  };

  // ⚠️ IMPORTANT : maintenant compatible avec ProductCard
  const addToCart = async (productOrId, quantity = 1) => {
    if (!user?.id) return;

    const productId =
      typeof productOrId === 'object' ? productOrId.id : productOrId;

    setCart(await cartService.addToCart(user.id, productId, quantity));
  };

  const updateQuantity = async (itemId, quantity) => {
    if (!user?.id) return;
    setCart(await cartService.updateQuantity(user.id, itemId, quantity));
  };

  const removeItem = async (itemId) => {
    if (!user?.id) return;
    setCart(await cartService.removeItem(user.id, itemId));
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        items: cart?.items ?? [],
        itemCount: cart?.itemCount ?? 0,
        total: cart?.total ?? 0,
        addToCart,
        updateQuantity,
        removeItem,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}