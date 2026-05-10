






import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import orderService from '../services/orderService';
import { useAuth } from '../context/AuthContext';
import { formatPrice } from '../utils/formatPrice';

// =============================================
// Orders.jsx — Historique des commandes
// Backend retourne :
//   order.id, order.status, order.totalAmount
//   order.orderedAt  (pas orderDate !)
//   order.items[]    (pas orderItems !)
//     item.productId, item.productName
//     item.imageUrl, item.quantity
//     item.priceAtOrder, item.subtotal
// =============================================

const statusLabel = {
  PENDING:   { text: 'En attente',  color: '#E8C97A' },
  CONFIRMED: { text: 'Confirmée',   color: '#4CAF7D' },
  SHIPPED:   { text: 'Expédiée',    color: '#6BB5F0' },
  DELIVERED: { text: 'Livrée',      color: '#4CAF7D' },
  CANCELLED: { text: 'Annulée',     color: '#E05252' },
};

const Orders = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders]     = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    if (!user?.id) { navigate('/login'); return; }
    orderService.getOrdersByUser(user.id)
      .then(setOrders)
      .catch(() => setError('Impossible de charger vos commandes.'))
      .finally(() => setLoading(false));
  }, [user, navigate]);

  const formatDate = (dateStr) => {
    if (!dateStr) return '—';
    return new Date(dateStr).toLocaleDateString('fr-FR', {
      year: 'numeric', month: 'long', day: 'numeric',
    });
  };

  const toggleExpand = (id) =>
    setExpandedId(prev => prev === id ? null : id);

  return (
    <div style={{ minHeight:'100vh', background:'#0A0A0A', paddingTop:'100px', fontFamily:"'Outfit',sans-serif" }}>
      <style>{`
        @keyframes spin { to { transform:rotate(360deg); } }
        @keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
      `}</style>

      {/* ── En-tête ── */}
      <div style={{ padding:'60px 80px 48px', animation:'fadeUp 0.5s ease both' }}>
        <div style={{ display:'flex', alignItems:'center', gap:'16px', marginBottom:'16px' }}>
          <div style={{ width:'40px', height:'1px', background:'#D4AF6A' }} />
          <span style={{ fontSize:'11px', letterSpacing:'3px', textTransform:'uppercase', color:'#D4AF6A' }}>
            Mon espace
          </span>
        </div>
        <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:'52px', fontWeight:'400', color:'#fff' }}>
          Mes <em style={{ fontStyle:'italic', color:'#D4AF6A' }}>commandes</em>
        </h1>
      </div>

      <div style={{ padding:'0 80px 100px', animation:'fadeUp 0.5s ease 0.1s both' }}>

        {/* Chargement */}
        {loading && (
          <div style={{ textAlign:'center', padding:'80px 0' }}>
            <div style={{
              display:'inline-block', width:'40px', height:'40px',
              border:'2px solid rgba(212,175,106,0.2)',
              borderTopColor:'#D4AF6A', borderRadius:'50%',
              animation:'spin 0.8s linear infinite',
            }} />
          </div>
        )}

        {/* Erreur */}
        {error && !loading && (
          <div style={{
            background:'rgba(224,82,82,0.08)', border:'1px solid rgba(224,82,82,0.2)',
            padding:'20px 24px', color:'#E05252', fontSize:'14px', maxWidth:'400px',
          }}>
            {error}
          </div>
        )}

        {/* Aucune commande */}
        {!loading && !error && orders.length === 0 && (
          <div style={{ textAlign:'center', padding:'80px 0' }}>
            <div style={{
              fontFamily:"'Playfair Display',serif",
              fontSize:'24px', color:'rgba(255,255,255,0.25)', marginBottom:'16px',
            }}>
              Vous n'avez pas encore de commandes
            </div>
            <button
              onClick={() => navigate('/catalogue')}
              style={{
                padding:'14px 32px', background:'#D4AF6A',
                border:'none', color:'#0F0F0F',
                fontSize:'11px', letterSpacing:'2px', textTransform:'uppercase',
                fontWeight:'600', fontFamily:"'Outfit',sans-serif", cursor:'pointer',
              }}
            >
              Découvrir la collection
            </button>
          </div>
        )}

        {/* Liste des commandes */}
        {!loading && !error && orders.length > 0 && (
          <div style={{ display:'flex', flexDirection:'column', gap:'16px' }}>
            {orders.map((order) => {
              const orderId = order.id || order.orderId;
              const isExpanded = expandedId === orderId;
              const status = statusLabel[order.status] || { text: order.status, color:'rgba(255,255,255,0.4)' };

              // Backend retourne "items" pas "orderItems"
              const items = order.items || order.orderItems || [];

              return (
                <div
                  key={order.id || order.orderId}
                  style={{
                    background:'#141414',
                    border:`1px solid ${isExpanded ? 'rgba(212,175,106,0.35)' : 'rgba(255,255,255,0.07)'}`,
                    transition:'border-color 0.3s',
                  }}
                >
                  {/* En-tête commande */}
                  <div
                    onClick={() => toggleExpand(orderId)}
                    style={{
                      padding:'24px 28px',
                      display:'grid',
                      gridTemplateColumns:'1fr 1fr 1fr 1fr auto',
                      alignItems:'center', gap:'24px',
                      cursor:'pointer',
                    }}
                  >
                    {/* Numéro */}
                    <div>
                      <div style={labelStyle}>Commande</div>
                      <div style={{ fontFamily:"'Playfair Display',serif", fontSize:'16px', color:'#fff' }}>
                        #{String(orderId || '?').padStart(5, '0')}
                      </div>
                    </div>

                    {/* Date — backend utilise orderedAt */}
                    <div>
                      <div style={labelStyle}>Date</div>
                      <div style={{ fontSize:'14px', color:'rgba(255,255,255,0.7)' }}>
                        {formatDate(order.orderedAt || order.orderDate)}
                      </div>
                    </div>

                    {/* Nb articles */}
                    <div>
                      <div style={labelStyle}>Articles</div>
                      <div style={{ fontSize:'14px', color:'rgba(255,255,255,0.7)' }}>
                        {items.length} pièce{items.length > 1 ? 's' : ''}
                      </div>
                    </div>

                    {/* Total */}
                    <div>
                      <div style={labelStyle}>Total</div>
                      <div style={{ fontSize:'18px', fontWeight:'600', color:'#fff' }}>
                        {formatPrice(order.totalAmount)}
                      </div>
                    </div>

                    {/* Statut + flèche */}
                    <div style={{ display:'flex', alignItems:'center', gap:'20px' }}>
                      <span style={{
                        padding:'5px 14px',
                        border:`1px solid ${status.color}`,
                        color: status.color,
                        fontSize:'10px', letterSpacing:'1.5px',
                        textTransform:'uppercase', fontWeight:'600',
                      }}>
                        {status.text}
                      </span>
                      <span style={{
                        color:'#D4AF6A', fontSize:'16px',
                        transition:'transform 0.3s',
                        transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                        display:'inline-block',
                      }}>
                        ↓
                      </span>
                    </div>
                  </div>

                  {/* Détail expandable */}
                  {isExpanded && items.length > 0 && (
                    <div style={{
                      borderTop:'1px solid rgba(255,255,255,0.06)',
                      padding:'24px 28px',
                    }}>
                      <div style={{ ...labelStyle, marginBottom:'20px' }}>
                        Détail des articles
                      </div>

                      <div style={{ display:'flex', flexDirection:'column', gap:'16px' }}>
                        {items.map((item, idx) => (
                          <div
                            key={item.productId || idx}
                            style={{
                              display:'flex', justifyContent:'space-between',
                              alignItems:'center', padding:'16px 0',
                              borderBottom: idx < items.length - 1
                                ? '1px solid rgba(255,255,255,0.04)'
                                : 'none',
                            }}
                          >
                            <div style={{ display:'flex', alignItems:'center', gap:'16px' }}>
                              {/* Image — backend retourne imageUrl directement */}
                              {item.imageUrl && (
                                <img
                                  src={item.imageUrl}
                                  alt={item.productName}
                                  style={{
                                    width:'56px', height:'56px',
                                    objectFit:'cover', background:'#1A1A1A',
                                  }}
                                />
                              )}
                              <div>
                                {/* Backend retourne productName pas product.name */}
                                <div style={{
                                  fontSize:'15px', color:'#fff',
                                  fontFamily:"'Playfair Display',serif",
                                  marginBottom:'4px',
                                }}>
                                  {item.productName || item.product?.name || `Produit #${item.productId}`}
                                </div>
                                <div style={{ fontSize:'12px', color:'rgba(255,255,255,0.4)', letterSpacing:'1px' }}>
                                  Qté : {item.quantity}
                                </div>
                                <div style={{ fontSize:'12px', color:'rgba(212,175,106,0.7)', letterSpacing:'1px', marginTop:'4px' }}>
                                  {formatPrice(item.priceAtOrder || item.unitPrice || 0)} / unité
                                </div>
                              </div>
                            </div>

                            {/* Backend retourne priceAtOrder pas unitPrice */}
                            <div style={{ fontSize:'16px', fontWeight:'600', color:'#fff' }}>
                              {formatPrice((item.priceAtOrder || item.unitPrice || 0) * item.quantity)}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Total */}
                      <div style={{
                        display:'flex', justifyContent:'flex-end',
                        paddingTop:'20px',
                        borderTop:'1px solid rgba(255,255,255,0.08)',
                        gap:'24px', alignItems:'center',
                      }}>
                        <span style={{ fontSize:'11px', letterSpacing:'2px', textTransform:'uppercase', color:'rgba(255,255,255,0.4)' }}>
                          Total commande
                        </span>
                        <span style={{ fontSize:'22px', fontWeight:'600', color:'#D4AF6A' }}>
                          {formatPrice(order.totalAmount)}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

const labelStyle = {
  fontSize:'10px', letterSpacing:'2px',
  textTransform:'uppercase', color:'rgba(255,255,255,0.3)',
  marginBottom:'6px', fontFamily:"'Outfit',sans-serif",
};

export default Orders;