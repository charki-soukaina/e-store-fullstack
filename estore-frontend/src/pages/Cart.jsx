// import { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { useCart } from '../context/CartContext';
// import { useAuth } from '../context/AuthContext';
// import CartItem from '../components/CartItem';
// import { formatPrice } from '../utils/formatPrice';
// import api from '../services/api';
// import MainLayout from '../layouts/MainLayout';
// import './Cart.css';

// export default function Cart() {
//   const { items, total, itemCount } = useCart();
//   const { user, isLoggedIn } = useAuth();
//   const navigate = useNavigate();
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const handleOrder = async () => {
//     if (!user?.id) { navigate('/login'); return; }
//     setError('');
//     setLoading(true);
//     try {
//       await api.post(`/orders/${user.id}`);
//       navigate('/confirmation');
//     } catch (err) {
//       setError(err.response?.data?.message || 'Erreur lors de la commande.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (!isLoggedIn) {
//     return (
//       <MainLayout>
//         <div className="cart-empty-page">
//           <div className="cart-empty-icon">✦</div>
//           <h2>Connectez-vous pour voir votre panier</h2>
//           <p>Votre sélection vous attend.</p>
//           <Link to="/login" className="btn-gold">Se connecter</Link>
//         </div>
//       </MainLayout>
//     );
//   }

//   if (items.length === 0) {
//     return (
//       <MainLayout>
//         <div className="cart-empty-page">
//           <div className="cart-empty-icon">✦</div>
//           <h2>Votre panier est vide</h2>
//           <p>Découvrez notre collection et ajoutez vos coups de cœur.</p>
//           <Link to="/catalogue" className="btn-gold">Explorer le catalogue</Link>
//         </div>
//       </MainLayout>
//     );
//   }

//   return (
//     <MainLayout>
//       <div className="cart-page">

//         <div className="cart-header">
//           <div className="cart-header-tag">✦ Mon panier</div>
//           <h1 className="cart-header-title">Ma sélection</h1>
//           <p className="cart-header-sub">
//             {itemCount} article{itemCount > 1 ? 's' : ''}
//           </p>
//         </div>

//         <div className="cart-layout">

//           {/* Liste des articles */}
//           <div className="cart-items">
//             {items.map(item => (
//               <CartItem key={item.itemId} item={item} />
//             ))}
//           </div>

//           {/* Résumé commande */}
//           <div className="cart-summary">
//             <div className="cart-summary-tag">✦ Récapitulatif</div>
//             <h3 className="cart-summary-title">Votre commande</h3>

//             <div className="cart-summary-rows">
//               <div className="cart-summary-row">
//                 <span>Sous-total ({itemCount} article{itemCount > 1 ? 's' : ''})</span>
//                 <span>{formatPrice(total)}</span>
//               </div>
//               <div className="cart-summary-row">
//                 <span>Livraison</span>
//                 <span className="cart-free">Gratuite</span>
//               </div>
//             </div>

//             <div className="cart-summary-total">
//               <span>Total</span>
//               <span>{formatPrice(total)}</span>
//             </div>

//             {error && <div className="error-msg" style={{ marginTop: '1rem' }}>{error}</div>}

//             <button
//               className="btn-gold cart-order-btn"
//               onClick={handleOrder}
//               disabled={loading}
//             >
//               {loading ? 'Traitement...' : 'Valider la commande'}
//             </button>

//             <Link to="/catalogue" className="cart-continue">
//               ← Continuer mes achats
//             </Link>
//           </div>

//         </div>
//       </div>
//     </MainLayout>
//   );
// }








import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import CartItem from '../components/CartItem';
import { formatPrice } from '../utils/formatPrice';
import api from '../services/api';
import MainLayout from '../layouts/MainLayout';
import './Cart.css';

export default function Cart() {
  const { items, total, itemCount, fetchCart } = useCart();
  const { user, isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleOrder = async () => {
    if (!user?.id) { navigate('/login'); return; }
    setError('');
    setLoading(true);
    try {
      // ✅ CORRECTION : on récupère la réponse et on l'envoie à Confirmation.jsx
      const response = await api.post(`/orders/${user.id}`);
      // Vider le panier côté frontend après commande réussie
      await fetchCart();
      navigate('/confirmation', { state: { order: response.data } });
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la commande.');
    } finally {
      setLoading(false);
    }
  };

  if (!isLoggedIn) {
    return (
      <MainLayout>
        <div className="cart-empty-page">
          <div className="cart-empty-icon">✦</div>
          <h2>Connectez-vous pour voir votre panier</h2>
          <p>Votre sélection vous attend.</p>
          <Link to="/login" className="btn-gold">Se connecter</Link>
        </div>
      </MainLayout>
    );
  }

  if (items.length === 0) {
    return (
      <MainLayout>
        <div className="cart-empty-page">
          <div className="cart-empty-icon">✦</div>
          <h2>Votre panier est vide</h2>
          <p>Découvrez notre collection et ajoutez vos coups de cœur.</p>
          <Link to="/catalogue" className="btn-gold">Explorer le catalogue</Link>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="cart-page">

        <div className="cart-header">
          <div className="cart-header-tag">✦ Mon panier</div>
          <h1 className="cart-header-title">Ma sélection</h1>
          <p className="cart-header-sub">
            {itemCount} article{itemCount > 1 ? 's' : ''}
          </p>
        </div>

        <div className="cart-layout">

          {/* Liste des articles */}
          <div className="cart-items">
            {items.map(item => (
              <CartItem key={item.itemId} item={item} />
            ))}
          </div>

          {/* Résumé commande */}
          <div className="cart-summary">
            <div className="cart-summary-tag">✦ Récapitulatif</div>
            <h3 className="cart-summary-title">Votre commande</h3>

            <div className="cart-summary-rows">
              <div className="cart-summary-row">
                <span>Sous-total ({itemCount} article{itemCount > 1 ? 's' : ''})</span>
                <span>{formatPrice(total)}</span>
              </div>
              <div className="cart-summary-row">
                <span>Livraison</span>
                <span className="cart-free">Gratuite</span>
              </div>
            </div>

            <div className="cart-summary-total">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>

            {error && (
              <div className="error-msg" style={{ marginTop: '1rem' }}>
                {error}
              </div>
            )}

            <button
              className="btn-gold cart-order-btn"
              onClick={handleOrder}
              disabled={loading}
            >
              {loading ? 'Traitement...' : 'Valider la commande'}
            </button>

            <Link to="/catalogue" className="cart-continue">
              ← Continuer mes achats
            </Link>
          </div>

        </div>
      </div>
    </MainLayout>
  );
}