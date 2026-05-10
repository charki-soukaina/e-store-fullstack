// import { useLocation, useNavigate } from 'react-router-dom';
// import { useEffect, useState } from 'react';
// import { formatPrice } from '../utils/formatPrice';

// // =============================================
// // Confirmation.jsx — Page de confirmation commande
// // Affichée après validation du panier
// // Reçoit les données de la commande via location.state
// // =============================================

// const Confirmation = () => {
//   const { state } = useLocation();
//   const navigate = useNavigate();
//   const [visible, setVisible] = useState(false);

//   const order = state?.order;

//   useEffect(() => {
//     const t = setTimeout(() => setVisible(true), 100);
//     return () => clearTimeout(t);
//   }, []);

//   useEffect(() => {
//     if (!order) {
//       const t = setTimeout(() => navigate('/'), 3000);
//       return () => clearTimeout(t);
//     }
//   }, [order, navigate]);

//   const formatDate = (dateStr) =>
//     dateStr
//       ? new Date(dateStr).toLocaleDateString('fr-FR', {
//           year: 'numeric',
//           month: 'long',
//           day: 'numeric',
//         })
//       : new Date().toLocaleDateString('fr-FR', {
//           year: 'numeric',
//           month: 'long',
//           day: 'numeric',
//         });

//   return (
//     <div
//       style={{
//         minHeight: '100vh',
//         background: 'var(--dark)',
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'center',
//         padding: '120px 24px 60px',
//       }}
//     >
//       <div
//         style={{
//           maxWidth: '640px',
//           width: '100%',
//           opacity: visible ? 1 : 0,
//           transform: visible ? 'translateY(0)' : 'translateY(30px)',
//           transition: 'all 0.6s ease',
//         }}
//       >
//         <div style={{ textAlign: 'center', marginBottom: '40px' }}>
//           <div
//             style={{
//               width: '80px',
//               height: '80px',
//               margin: '0 auto 24px',
//               border: '1px solid rgba(76,175,125,0.4)',
//               borderRadius: '50%',
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               fontSize: '32px',
//               color: 'var(--green)',
//               background: 'rgba(76,175,125,0.08)',
//             }}
//           >
//             ✓
//           </div>

//           <div
//             style={{
//               fontSize: '11px',
//               letterSpacing: '3px',
//               textTransform: 'uppercase',
//               color: 'var(--gold)',
//               marginBottom: '16px',
//             }}
//           >
//             ✦ Commande confirmée
//           </div>

//           <h1
//             style={{
//               fontFamily: "'Playfair Display', serif",
//               fontSize: '42px',
//               fontWeight: '400',
//               color: 'var(--white)',
//               marginBottom: '12px',
//               lineHeight: '1.2',
//             }}
//           >
//             Merci pour votre <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>confiance</em>
//           </h1>

//           <p
//             style={{
//               fontSize: '15px',
//               color: 'rgba(255,255,255,0.5)',
//               lineHeight: '1.7',
//               fontWeight: '300',
//               maxWidth: '440px',
//               margin: '0 auto',
//             }}
//           >
//             Votre commande a été enregistrée avec succès.
//             Vous recevrez une confirmation prochainement.
//           </p>
//         </div>

//         {order && (
//           <div
//             style={{
//               background: 'var(--dark2)',
//               border: '1px solid rgba(255,255,255,0.08)',
//               padding: '32px',
//               marginBottom: '32px',
//             }}
//           >
//             <div
//               style={{
//                 display: 'grid',
//                 gridTemplateColumns: '1fr 1fr',
//                 gap: '24px',
//                 marginBottom: '28px',
//                 paddingBottom: '28px',
//                 borderBottom: '1px solid rgba(255,255,255,0.06)',
//               }}
//             >
//               <div>
//                 <div style={infoLabelStyle}>Numéro de commande</div>
//                 <div
//                   style={{
//                     fontFamily: "'Playfair Display', serif",
//                     fontSize: '20px',
//                     color: 'var(--gold)',
//                   }}
//                 >
//                   #{String(order.id).padStart(5, '0')}
//                 </div>
//               </div>

//               <div>
//                 <div style={infoLabelStyle}>Date</div>
//                 <div style={{ fontSize: '15px', color: 'rgba(255,255,255,0.7)' }}>
//                   {formatDate(order.orderDate)}
//                 </div>
//               </div>
//             </div>

//             {order.orderItems && order.orderItems.length > 0 && (
//               <div style={{ marginBottom: '28px' }}>
//                 <div style={{ ...infoLabelStyle, marginBottom: '16px' }}>Articles commandés</div>

//                 <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
//                   {order.orderItems.map((item, idx) => (
//                     <div
//                       key={idx}
//                       style={{
//                         display: 'flex',
//                         justifyContent: 'space-between',
//                         fontSize: '14px',
//                       }}
//                     >
//                       <span style={{ color: 'rgba(255,255,255,0.7)' }}>
//                         {item.product?.name || `Article #${item.productId}`}
//                         <span style={{ color: 'rgba(255,255,255,0.3)', marginLeft: '8px' }}>
//                           × {item.quantity}
//                         </span>
//                       </span>

//                       <span style={{ color: 'var(--white)', fontWeight: '500' }}>
//                         {formatPrice(item.unitPrice * item.quantity)}
//                       </span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}

//             <div
//               style={{
//                 display: 'flex',
//                 justifyContent: 'space-between',
//                 alignItems: 'center',
//                 paddingTop: '20px',
//                 borderTop: '1px solid rgba(255,255,255,0.06)',
//               }}
//             >
//               <span
//                 style={{
//                   fontSize: '12px',
//                   letterSpacing: '2px',
//                   textTransform: 'uppercase',
//                   color: 'rgba(255,255,255,0.4)',
//                 }}
//               >
//                 Total payé
//               </span>

//               <span
//                 style={{
//                   fontSize: '26px',
//                   fontWeight: '600',
//                   color: 'var(--gold)',
//                 }}
//               >
//                 {formatPrice(order.totalAmount)}
//               </span>
//             </div>
//           </div>
//         )}

//         <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
//           <button
//             onClick={() => navigate('/orders')}
//             style={{
//               padding: '16px 32px',
//               background: 'var(--gold)',
//               border: 'none',
//               color: 'var(--dark)',
//               fontSize: '12px',
//               letterSpacing: '2px',
//               textTransform: 'uppercase',
//               fontWeight: '600',
//               fontFamily: "'Outfit', sans-serif",
//               cursor: 'pointer',
//               transition: 'background 0.2s',
//             }}
//             onMouseEnter={(e) => (e.target.style.background = 'var(--gold-light)')}
//             onMouseLeave={(e) => (e.target.style.background = 'var(--gold)')}
//           >
//             Voir mes commandes
//           </button>

//           <button
//             onClick={() => navigate('/catalogue')}
//             style={{
//               padding: '16px 32px',
//               background: 'transparent',
//               border: '1px solid rgba(255,255,255,0.2)',
//               color: 'rgba(255,255,255,0.6)',
//               fontSize: '12px',
//               letterSpacing: '2px',
//               textTransform: 'uppercase',
//               fontFamily: "'Outfit', sans-serif",
//               cursor: 'pointer',
//               transition: 'all 0.2s',
//             }}
//             onMouseEnter={(e) => {
//               e.target.style.borderColor = 'var(--gold)';
//               e.target.style.color = 'var(--gold)';
//             }}
//             onMouseLeave={(e) => {
//               e.target.style.borderColor = 'rgba(255,255,255,0.2)';
//               e.target.style.color = 'rgba(255,255,255,0.6)';
//             }}
//           >
//             Continuer les achats
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// const infoLabelStyle = {
//   fontSize: '10px',
//   letterSpacing: '2px',
//   textTransform: 'uppercase',
//   color: 'rgba(255,255,255,0.3)',
//   marginBottom: '8px',
//   fontFamily: "'Outfit', sans-serif",
// };

// export default Confirmation;






import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { formatPrice } from '../utils/formatPrice';

// =============================================
// Confirmation.jsx — Page de confirmation commande
// Affichée après validation du panier
// Reçoit les données de la commande via location.state
// (transmis depuis Cart.jsx après POST /api/orders)
// =============================================

const Confirmation = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);

  // Données de la commande passées depuis Cart.jsx
  const order = state?.order;

  // Animation d'entrée
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  // Si pas de commande → rediriger vers accueil
  useEffect(() => {
    if (!order) {
      const t = setTimeout(() => navigate('/'), 3000);
      return () => clearTimeout(t);
    }
  }, [order, navigate]);

  const formatDate = (dateStr) =>
    dateStr
      ? new Date(dateStr).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })
      : new Date().toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div style={{
      minHeight: '100vh', background: 'var(--dark)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '120px 24px 60px',
    }}>
      <div style={{
        maxWidth: '640px', width: '100%',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
        transition: 'all 0.6s ease',
      }}>

        {/* Icône succès */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{
            width: '80px', height: '80px', margin: '0 auto 24px',
            border: '1px solid rgba(76,175,125,0.4)',
            borderRadius: '50%', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            fontSize: '32px', color: 'var(--green)',
            background: 'rgba(76,175,125,0.08)',
          }}>
            ✓
          </div>

          <div style={{
            fontSize: '11px', letterSpacing: '3px', textTransform: 'uppercase',
            color: 'var(--gold)', marginBottom: '16px',
          }}>
            ✦ Commande confirmée
          </div>

          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '42px', fontWeight: '400', color: 'var(--white)',
            marginBottom: '12px', lineHeight: '1.2',
          }}>
            Merci pour votre <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>confiance</em>
          </h1>

          <p style={{
            fontSize: '15px', color: 'rgba(255,255,255,0.5)',
            lineHeight: '1.7', fontWeight: '300', maxWidth: '440px', margin: '0 auto',
          }}>
            Votre commande a été enregistrée avec succès.
            Vous recevrez une confirmation prochainement.
          </p>
        </div>

        {/* Détail de la commande */}
        {order && (
          <div style={{
            background: 'var(--dark2)',
            border: '1px solid rgba(255,255,255,0.08)',
            padding: '32px',
            marginBottom: '32px',
          }}>
            {/* Numéro et date */}
            <div style={{
              display: 'grid', gridTemplateColumns: '1fr 1fr',
              gap: '24px', marginBottom: '28px',
              paddingBottom: '28px',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
            }}>
              <div>
                <div style={infoLabelStyle}>Numéro de commande</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '20px', color: 'var(--gold)' }}>
                  #{String(order.id || order.orderId || '?').padStart(5, '0')}
                </div>
              </div>
              <div>
                <div style={infoLabelStyle}>Date</div>
                <div style={{ fontSize: '15px', color: 'rgba(255,255,255,0.7)' }}>
                  {formatDate(order.orderedAt || order.orderDate)}
                </div>
              </div>
            </div>

            {/* Articles */}
            {(order.items || order.orderItems || []).length > 0 && (
              <div style={{ marginBottom: '28px' }}>
                <div style={{ ...infoLabelStyle, marginBottom: '16px' }}>Articles commandés</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {(order.items || order.orderItems || []).map((item, idx) => (
                    <div key={idx} style={{
                      display: 'flex', justifyContent: 'space-between',
                      fontSize: '14px',
                    }}>
                      <span style={{ color: 'rgba(255,255,255,0.7)' }}>
                        {item.productName || item.product?.name || `Article #${item.productId}`}
                        <span style={{ color: 'rgba(255,255,255,0.3)', marginLeft: '8px' }}>
                          × {item.quantity}
                        </span>
                      </span>
                      <span style={{ color: 'var(--white)', fontWeight: '500' }}>
                        {formatPrice((item.priceAtOrder || item.unitPrice || 0) * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Total */}
            <div style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.06)',
            }}>
              <span style={{ fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)' }}>
                Total payé
              </span>
              <span style={{ fontSize: '26px', fontWeight: '600', color: 'var(--gold)' }}>
                {formatPrice(order.totalAmount)}
              </span>
            </div>
          </div>
        )}

        {/* Boutons d'action */}
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <button
            onClick={() => navigate('/orders')}
            style={{
              padding: '16px 32px',
              background: 'var(--gold)', border: 'none',
              color: 'var(--dark)', fontSize: '12px',
              letterSpacing: '2px', textTransform: 'uppercase',
              fontWeight: '600', fontFamily: "'Outfit', sans-serif",
              cursor: 'pointer', transition: 'background 0.2s',
            }}
            onMouseEnter={e => e.target.style.background = 'var(--gold-light)'}
            onMouseLeave={e => e.target.style.background = 'var(--gold)'}
          >
            Voir mes commandes
          </button>
          <button
            onClick={() => navigate('/catalogue')}
            style={{
              padding: '16px 32px',
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.2)',
              color: 'rgba(255,255,255,0.6)',
              fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase',
              fontFamily: "'Outfit', sans-serif",
              cursor: 'pointer', transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.target.style.borderColor = 'var(--gold)'; e.target.style.color = 'var(--gold)'; }}
            onMouseLeave={e => { e.target.style.borderColor = 'rgba(255,255,255,0.2)'; e.target.style.color = 'rgba(255,255,255,0.6)'; }}
          >
            Continuer les achats
          </button>
        </div>
      </div>
    </div>
  );
};

const infoLabelStyle = {
  fontSize: '10px', letterSpacing: '2px',
  textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)',
  marginBottom: '8px', fontFamily: "'Outfit', sans-serif",
};

export default Confirmation;