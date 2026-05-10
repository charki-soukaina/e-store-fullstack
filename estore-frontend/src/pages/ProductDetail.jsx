
import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import catalogService from '../services/catalogService';
import reviewService from '../services/reviewService';
import inventoryService from '../services/inventoryService';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import ReviewCard from '../components/ReviewCard';
import StarRating from '../components/StarRating';
import { formatPrice } from '../utils/formatPrice';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);

  const [product, setProduct]     = useState(null);
  const [stock, setStock]         = useState(null);
  const [reviews, setReviews]     = useState([]);
  const [loading, setLoading]     = useState(true);
  const [quantity, setQuantity]   = useState(1);
  const [added, setAdded]         = useState(false);

  // Formulaire avis
  const [showForm, setShowForm]       = useState(false);
  const [newRating, setNewRating]     = useState(0);
  const [newComment, setNewComment]   = useState('');
  const [revLoading, setRevLoading]   = useState(false);
  const [revError, setRevError]       = useState('');

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      try {
        const [prod, inv, revs] = await Promise.all([
          catalogService.getProductById(id),
          inventoryService.getInventoryByProduct(id).catch(() => null),
          reviewService.getReviewsByProduct(id).catch(() => []),
        ]);
        setProduct(prod);
        const qty = inv?.quantity ?? prod?.stock ?? prod?.inventory?.quantity ?? 10;
        setStock(qty);
        setReviews(revs);
      } catch {
        navigate('/not-found');
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, [id, navigate]);

  const handleAddToCart = () => {
    if (!product || isOutOfStock) return;
    // for (let i = 0; i < quantity; i++) addToCart(product);
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  const handleReview = async (e) => {
    e.preventDefault();
    if (!newRating) { setRevError('Choisissez une note.'); return; }
    if (!newComment.trim()) { setRevError('Écrivez un commentaire.'); return; }
    setRevLoading(true); setRevError('');
    try {
      const rev = await reviewService.createReview({
        productId: Number(id),
        userId: user?.id ? Number(user.id) : null,
        username: (() => {
          // Le backend stocke uniquement id + email
          // On utilise la partie avant @ comme nom affiché
          try {
            const stored = JSON.parse(localStorage.getItem('user') || '{}');
            const email = stored?.email || user?.email || '';
            if (email) {
              const name = email.split('@')[0];
              // Capitaliser la première lettre
              return name.charAt(0).toUpperCase() + name.slice(1);
            }
          } catch {}
          return 'Anonyme';
        })(),
        rating: newRating,
        comment: newComment.trim(),
      });
      setReviews(p => [rev, ...p]);
      setNewRating(0); setNewComment(''); setShowForm(false);
    } catch { setRevError("Impossible d'envoyer l'avis."); }
    finally { setRevLoading(false); }
  };

  const isOutOfStock = stock !== null && stock === 0;
  const isLowStock   = stock !== null && stock > 0 && stock <= 3;
  const avgRating    = reviews.length
    ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;

  if (loading) return (
    <div style={{ minHeight:'100vh', background:'#0A0A0A', display:'flex', alignItems:'center', justifyContent:'center' }}>
      <style>{`@keyframes spin { to { transform:rotate(360deg); } }`}</style>
      <div style={{ width:44, height:44, border:'2px solid rgba(212,175,106,0.15)', borderTopColor:'#D4AF6A', borderRadius:'50%', animation:'spin 0.8s linear infinite' }} />
    </div>
  );
  if (!product) return null;

  return (
    <div style={{ minHeight:'100vh', background:'#0A0A0A', color:'#fff', fontFamily:"'Outfit',sans-serif" }}>
      <style>{`
        @keyframes spin   { to { transform:rotate(360deg); } }
        @keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
        @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }

        /* ── Layout principal ── */
        .pd-main {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          padding: 32px 80px 80px;
          max-width: 1400px;
          margin: 0 auto;
          animation: fadeUp 0.5s ease 0.1s both;
        }
        @media (max-width: 900px) {
          .pd-main { grid-template-columns:1fr; gap:40px; padding:32px 24px 60px; }
          .pd-breadcrumb { padding: 24px 24px 0; }
        }

        /* ── Colonne image ── */
        .pd-img-col { position: sticky; top: 100px; }

        .pd-img-main {
          position: relative;
          aspect-ratio: 4/5;
          overflow: hidden;
          background: #161616;
          border: 1px solid rgba(212,175,106,0.12);
          margin-bottom: 12px;
        }

        .pd-img-main img {
          width:100%; height:100%;
          object-fit: cover;
          transition: transform 0.7s ease;
        }
        .pd-img-main:hover img { transform: scale(1.04); }

        /* Badge sur image */
        .pd-img-badge {
          position: absolute; top:16px; left:16px;
          padding: 5px 14px; font-size:9px;
          letter-spacing:2px; text-transform:uppercase;
          font-weight:700; font-family:'Outfit',sans-serif;
          z-index:2;
        }

        /* ── Colonne infos ── */
        .pd-info-col { padding-top: 8px; }

        .pd-tag {
          font-size:10px; letter-spacing:3px;
          text-transform:uppercase; color:#D4AF6A;
          margin-bottom:16px; display:block;
        }

        .pd-title {
          font-family:'Playfair Display',serif;
          font-size:42px; font-weight:400;
          color:#fff; line-height:1.15;
          margin-bottom:20px;
        }

        /* Rating */
        .pd-rating-row {
          display:flex; align-items:center; gap:12px;
          margin-bottom:24px;
        }
        .pd-rating-count {
          font-size:12px; color:rgba(255,255,255,0.35);
          letter-spacing:1px;
        }

        /* Prix */
        .pd-price-wrap { margin-bottom:24px; }
        .pd-price {
          font-size:40px; font-weight:700;
          color:#fff; letter-spacing:'-1px';
          line-height:1;
        }

        /* Stock pill */
        .pd-stock {
          display:inline-flex; align-items:center; gap:8px;
          padding:6px 14px; border-radius:20px;
          font-size:11px; letter-spacing:1.5px;
          text-transform:uppercase; font-family:'Outfit',sans-serif;
          margin-bottom:28px;
        }
        .pd-stock-dot { width:7px; height:7px; border-radius:50%; }

        /* Divider doré */
        .pd-divider {
          height:1px;
          background: linear-gradient(to right, rgba(212,175,106,0.4), transparent);
          margin-bottom:28px;
        }

        /* Description */
        .pd-desc {
          font-size:14px; color:rgba(255,255,255,0.55);
          line-height:1.85; font-weight:300;
          margin-bottom:32px;
          padding-left:16px;
          border-left:2px solid rgba(212,175,106,0.35);
        }

        /* Sélecteur quantité */
        .pd-qty-row {
          display:flex; gap:12px; align-items:center;
          margin-bottom:16px;
        }
        .pd-qty-wrap {
          display:flex; align-items:center;
          border:1px solid rgba(255,255,255,0.12);
          background:rgba(255,255,255,0.03);
        }
        .pd-qty-btn {
          width:44px; height:50px;
          background:transparent; border:none;
          color:rgba(255,255,255,0.7); font-size:18px;
          cursor:pointer; transition:color 0.2s;
          display:flex; align-items:center; justify-content:center;
        }
        .pd-qty-btn:hover { color:#D4AF6A; }
        .pd-qty-val {
          padding:0 20px; font-size:16px;
          font-weight:500; color:#fff;
          min-width:48px; text-align:center;
          border-left:1px solid rgba(255,255,255,0.08);
          border-right:1px solid rgba(255,255,255,0.08);
          line-height:50px;
        }

        /* Bouton panier principal */
        .pd-cart-btn {
          flex:1; height:50px;
          font-size:11px; letter-spacing:2.5px;
          text-transform:uppercase; font-weight:700;
          font-family:'Outfit',sans-serif;
          cursor:pointer; border:none;
          transition:all 0.3s;
        }

        /* Bouton favori */
        .pd-fav-btn {
          width:50px; height:50px;
          background:transparent;
          border:1px solid rgba(255,255,255,0.15);
          color:rgba(255,255,255,0.5); font-size:18px;
          cursor:pointer; display:flex;
          align-items:center; justify-content:center;
          transition:all 0.2s;
        }
        .pd-fav-btn:hover { border-color:#D4AF6A; color:#D4AF6A; }

        /* ── Section Avis ── */
        .pd-reviews {
          max-width:1400px; margin:0 auto;
          padding:0 80px 100px;
          border-top:1px solid rgba(255,255,255,0.05);
          animation: fadeUp 0.5s ease 0.2s both;
        }
        @media (max-width:900px) {
          .pd-reviews { padding:0 24px 60px; }
        }

        .pd-reviews-header {
          display:flex; justify-content:space-between;
          align-items:flex-end;
          padding:56px 0 40px;
        }

        .pd-review-btn {
          padding:12px 26px;
          font-size:10px; letter-spacing:2px;
          text-transform:uppercase; font-weight:600;
          font-family:'Outfit',sans-serif; cursor:pointer;
          transition:all 0.2s;
        }

        /* Formulaire avis */
        .pd-review-form {
          background:#141414;
          border:1px solid rgba(212,175,106,0.2);
          padding:32px; margin-bottom:40px;
        }

        .pd-input {
          width:100%;
          background:rgba(255,255,255,0.04);
          border:1px solid rgba(255,255,255,0.1);
          color:#fff; padding:13px 16px;
          font-size:14px; font-family:'Outfit',sans-serif;
          outline:none; resize:vertical;
          transition:border-color 0.2s;
        }
        .pd-input:focus { border-color:rgba(212,175,106,0.5); }

        .pd-label {
          display:block; font-size:9px;
          letter-spacing:2.5px; text-transform:uppercase;
          color:rgba(255,255,255,0.35);
          margin-bottom:10px; font-family:'Outfit',sans-serif;
        }

        /* Grid avis */
        .pd-reviews-grid {
          display:grid;
          grid-template-columns:repeat(auto-fill,minmax(340px,1fr));
          gap:16px;
        }
      `}</style>

      {/* ── Bouton retour collection ─────────────────────── */}
      <div style={{ padding:'100px 80px 0', display:'flex', alignItems:'center', gap:'16px' }}>
        <button
          onClick={() => navigate('/catalogue')}
          style={{
            display:'inline-flex', alignItems:'center', gap:'10px',
            background:'rgba(212,175,106,0.08)',
            border:'1px solid rgba(212,175,106,0.4)',
            color:'#D4AF6A',
            padding:'12px 24px',
            fontSize:'10px', letterSpacing:'2.5px',
            textTransform:'uppercase', fontWeight:'600',
            fontFamily:"'Outfit',sans-serif",
            cursor:'pointer',
            transition:'all 0.25s',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'rgba(212,175,106,0.18)';
            e.currentTarget.style.borderColor = '#D4AF6A';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'rgba(212,175,106,0.08)';
            e.currentTarget.style.borderColor = 'rgba(212,175,106,0.4)';
          }}
        >
          ← Retour à la collection
        </button>
        <span style={{
          fontSize:'11px', color:'rgba(255,255,255,0.25)',
          letterSpacing:'1px', fontFamily:"'Outfit',sans-serif",
        }}>
          / {product?.category?.name} / {product?.name?.slice(0,30)}{product?.name?.length > 30 ? '…' : ''}
        </span>
      </div>

      {/* ── Layout principal ───────────────────────────────── */}
      <div className="pd-main">

        {/* ── Colonne gauche : images ── */}
        <div className="pd-img-col">
          <div className="pd-img-main">
            <img
              src={product.imageUrl || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80'}
              alt={product.name}
            />
            {/* Badge */}
            {isLowStock && (
              <span className="pd-img-badge" style={{ background:'rgba(232,201,122,0.9)', color:'#0F0F0F' }}>
                {stock} restants
              </span>
            )}
            {!isLowStock && !isOutOfStock && (
              <span className="pd-img-badge" style={{ background:'rgba(212,175,106,0.85)', color:'#0F0F0F' }}>
                Populaire
              </span>
            )}
          </div>
        </div>

        {/* ── Colonne droite : infos ── */}
        <div className="pd-info-col">

          {/* Tag catégorie */}
          <span className="pd-tag">✦ {product.category?.name || 'Collection'}</span>

          {/* Titre */}
          <h1 className="pd-title">{product.name}</h1>

          {/* Note */}
          {reviews.length > 0 && (
            <div className="pd-rating-row">
              <StarRating rating={avgRating} readOnly size="md" />
              <span className="pd-rating-count">
                {avgRating.toFixed(1)} · {reviews.length} avis
              </span>
            </div>
          )}

          {/* Prix */}
          <div className="pd-price-wrap">
            <div className="pd-price">{formatPrice(product.price)}</div>
          </div>

          {/* Stock pill */}
          <div className="pd-stock" style={{
            background: isOutOfStock
              ? 'rgba(224,82,82,0.1)'
              : isLowStock
              ? 'rgba(232,201,122,0.1)'
              : 'rgba(76,175,125,0.1)',
            border: `1px solid ${isOutOfStock ? 'rgba(224,82,82,0.3)' : isLowStock ? 'rgba(232,201,122,0.3)' : 'rgba(76,175,125,0.3)'}`,
            color: isOutOfStock ? '#E05252' : isLowStock ? '#E8C97A' : '#4CAF7D',
          }}>
            <span className="pd-stock-dot" style={{
              background: isOutOfStock ? '#E05252' : isLowStock ? '#E8C97A' : '#4CAF7D'
            }} />
            {isOutOfStock ? 'Rupture de stock'
              : isLowStock ? `Seulement ${stock} restant${stock > 1 ? 's' : ''}`
              : 'En stock — Expédition 24h'}
          </div>

          {/* Divider */}
          <div className="pd-divider" />

          {/* Description */}
          {product.description && (
            <p className="pd-desc">{product.description}</p>
          )}

          {/* Quantité + boutons */}
          {!isOutOfStock ? (
            <div className="pd-qty-row">
              <div className="pd-qty-wrap">
                <button className="pd-qty-btn" onClick={() => setQuantity(q => Math.max(1, q-1))}>−</button>
                <span className="pd-qty-val">{quantity}</span>
                <button className="pd-qty-btn" onClick={() => setQuantity(q => Math.min(stock||99, q+1))}>+</button>
              </div>
              <button
                className="pd-cart-btn"
                onClick={handleAddToCart}
                style={{
                  background: added ? 'rgba(76,175,125,0.15)' : '#D4AF6A',
                  color: added ? '#4CAF7D' : '#0F0F0F',
                  border: added ? '1px solid rgba(76,175,125,0.4)' : 'none',
                }}
              >
                {added ? '✓ Ajouté avec succès' : 'Ajouter au panier'}
              </button>
              <button className="pd-fav-btn">♡</button>
            </div>
          ) : (
            <div style={{
              padding:'16px 20px', marginBottom:16,
              background:'rgba(224,82,82,0.07)',
              border:'1px solid rgba(224,82,82,0.2)',
              fontSize:12, color:'#E05252',
              letterSpacing:1.5, textTransform:'uppercase',
            }}>
              Ce produit est actuellement indisponible
            </div>
          )}

        </div>
      </div>

      {/* ── Section Avis ──────────────────────────────────── */}
      <div className="pd-reviews">
        <div className="pd-reviews-header">
          <div>
            <div style={{ fontSize:10, letterSpacing:3, textTransform:'uppercase', color:'#D4AF6A', marginBottom:12 }}>
              ✦ Avis clients
            </div>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:34, fontWeight:400, color:'#fff' }}>
              {reviews.length} avis{reviews.length !== 1 ? '' : ''}
              {avgRating > 0 && (
                <span style={{ fontSize:18, color:'rgba(255,255,255,0.4)', marginLeft:16, fontFamily:"'Outfit',sans-serif", fontWeight:300 }}>
                  · {avgRating.toFixed(1)} / 5
                </span>
              )}
            </h2>
          </div>

          {user && (
            <button
              className="pd-review-btn"
              onClick={() => setShowForm(!showForm)}
              style={{
                background: showForm ? 'transparent' : '#D4AF6A',
                color: showForm ? 'rgba(255,255,255,0.5)' : '#0F0F0F',
                border: showForm ? '1px solid rgba(255,255,255,0.15)' : 'none',
              }}
            >
              {showForm ? 'Annuler' : '✦ Laisser un avis'}
            </button>
          )}
        </div>

        {/* Formulaire */}
        {showForm && (
          <form className="pd-review-form" onSubmit={handleReview}>
            <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:20, color:'#fff', marginBottom:24 }}>
              Votre avis
            </h3>
            <div style={{ marginBottom:20 }}>
              <label className="pd-label">Note *</label>
              <StarRating rating={newRating} onChange={setNewRating} size="lg" />
            </div>
            <div style={{ marginBottom:20 }}>
              <label className="pd-label">Commentaire *</label>
              <textarea
                className="pd-input"
                rows={4}
                value={newComment}
                onChange={e => setNewComment(e.target.value)}
                placeholder="Partagez votre expérience avec ce produit..."
              />
            </div>
            {revError && <p style={{ color:'#E05252', fontSize:13, marginBottom:16 }}>{revError}</p>}
            <button
              type="submit"
              disabled={revLoading}
              style={{
                padding:'12px 32px',
                background: revLoading ? 'rgba(212,175,106,0.4)' : '#D4AF6A',
                border:'none', color:'#0F0F0F',
                fontSize:10, letterSpacing:2, textTransform:'uppercase',
                fontWeight:700, fontFamily:"'Outfit',sans-serif",
                cursor: revLoading ? 'not-allowed' : 'pointer',
              }}
            >
              {revLoading ? 'Envoi...' : 'Publier'}
            </button>
          </form>
        )}

        {/* Liste avis */}
        {reviews.length === 0 ? (
          <div style={{
            textAlign:'center', padding:'60px 0',
            fontFamily:"'Playfair Display',serif",
            fontSize:22, color:'rgba(255,255,255,0.2)',
          }}>
            Aucun avis pour le moment
            {!user && (
              <p style={{ fontSize:13, fontFamily:"'Outfit',sans-serif", marginTop:12, color:'rgba(255,255,255,0.15)' }}>
                Connectez-vous pour laisser le premier avis.
              </p>
            )}
          </div>
        ) : (
          <div className="pd-reviews-grid">
            {reviews.map((r, i) => <ReviewCard key={r.id || i} review={r} />)}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;














// import { useState, useEffect, useContext } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import catalogService from '../services/catalogService';
// import reviewService from '../services/reviewService';
// import inventoryService from '../services/inventoryService';
// import { CartContext } from '../context/CartContext';
// import { useAuth } from '../context/AuthContext';
// import ReviewCard from '../components/ReviewCard';
// import StarRating from '../components/StarRating';
// import { formatPrice } from '../utils/formatPrice';

// const ProductDetail = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const { addToCart } = useContext(CartContext);
//   const { user } = useAuth();

//   const [product, setProduct]     = useState(null);
//   const [stock, setStock]         = useState(null);
//   const [reviews, setReviews]     = useState([]);
//   const [loading, setLoading]     = useState(true);
//   const [quantity, setQuantity]   = useState(1);
//   const [added, setAdded]         = useState(false);

//   // Formulaire avis
//   const [showForm, setShowForm]       = useState(false);
//   const [newRating, setNewRating]     = useState(0);
//   const [newComment, setNewComment]   = useState('');
//   const [revLoading, setRevLoading]   = useState(false);
//   const [revError, setRevError]       = useState('');

//   useEffect(() => {
//     const fetchAll = async () => {
//       setLoading(true);
//       try {
//         const [prod, inv, revs] = await Promise.all([
//           catalogService.getProductById(id),
//           inventoryService.getInventoryByProduct(id).catch(() => null),
//           reviewService.getReviewsByProduct(id).catch(() => []),
//         ]);
//         setProduct(prod);
//         const qty = inv?.quantity ?? prod?.stock ?? prod?.inventory?.quantity ?? 10;
//         setStock(qty);
//         setReviews(revs);
//       } catch {
//         navigate('/not-found');
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchAll();
//   }, [id, navigate]);

//   const handleAddToCart = () => {
//     if (!product || isOutOfStock) return;
//     // Passer directement le produit avec la quantité choisie
//     addToCart(product, quantity);
//     setAdded(true);
//     setTimeout(() => setAdded(false), 2500);
//   };

//   const handleReview = async (e) => {
//     e.preventDefault();
//     if (!newRating) { setRevError('Choisissez une note.'); return; }
//     if (!newComment.trim()) { setRevError('Écrivez un commentaire.'); return; }
//     setRevLoading(true); setRevError('');
//     try {
//       const rev = await reviewService.createReview({
//         productId: Number(id),
//         userId: user?.id ? Number(user.id) : null,
//         username: (() => {
//           // Le backend stocke uniquement id + email
//           // On utilise la partie avant @ comme nom affiché
//           try {
//             const stored = JSON.parse(localStorage.getItem('user') || '{}');
//             const email = stored?.email || user?.email || '';
//             if (email) {
//               const name = email.split('@')[0];
//               // Capitaliser la première lettre
//               return name.charAt(0).toUpperCase() + name.slice(1);
//             }
//           } catch {}
//           return 'Anonyme';
//         })(),
//         rating: newRating,
//         comment: newComment.trim(),
//       });
//       setReviews(p => [rev, ...p]);
//       setNewRating(0); setNewComment(''); setShowForm(false);
//     } catch { setRevError("Impossible d'envoyer l'avis."); }
//     finally { setRevLoading(false); }
//   };

//   const isOutOfStock = stock !== null && stock === 0;
//   const isLowStock   = stock !== null && stock > 0 && stock <= 3;
//   const avgRating    = reviews.length
//     ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;

//   if (loading) return (
//     <div style={{ minHeight:'100vh', background:'#0A0A0A', display:'flex', alignItems:'center', justifyContent:'center' }}>
//       <style>{`@keyframes spin { to { transform:rotate(360deg); } }`}</style>
//       <div style={{ width:44, height:44, border:'2px solid rgba(212,175,106,0.15)', borderTopColor:'#D4AF6A', borderRadius:'50%', animation:'spin 0.8s linear infinite' }} />
//     </div>
//   );
//   if (!product) return null;

//   return (
//     <div style={{ minHeight:'100vh', background:'#0A0A0A', color:'#fff', fontFamily:"'Outfit',sans-serif" }}>
//       <style>{`
//         @keyframes spin   { to { transform:rotate(360deg); } }
//         @keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
//         @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }

//         /* ── Layout principal ── */
//         .pd-main {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 80px;
//           padding: 32px 80px 80px;
//           max-width: 1400px;
//           margin: 0 auto;
//           animation: fadeUp 0.5s ease 0.1s both;
//         }
//         @media (max-width: 900px) {
//           .pd-main { grid-template-columns:1fr; gap:40px; padding:32px 24px 60px; }
//           .pd-breadcrumb { padding: 24px 24px 0; }
//         }

//         /* ── Colonne image ── */
//         .pd-img-col { position: sticky; top: 100px; }

//         .pd-img-main {
//           position: relative;
//           aspect-ratio: 4/5;
//           overflow: hidden;
//           background: #161616;
//           border: 1px solid rgba(212,175,106,0.12);
//           margin-bottom: 12px;
//         }

//         .pd-img-main img {
//           width:100%; height:100%;
//           object-fit: cover;
//           transition: transform 0.7s ease;
//         }
//         .pd-img-main:hover img { transform: scale(1.04); }

//         /* Badge sur image */
//         .pd-img-badge {
//           position: absolute; top:16px; left:16px;
//           padding: 5px 14px; font-size:9px;
//           letter-spacing:2px; text-transform:uppercase;
//           font-weight:700; font-family:'Outfit',sans-serif;
//           z-index:2;
//         }

//         /* ── Colonne infos ── */
//         .pd-info-col { padding-top: 8px; }

//         .pd-tag {
//           font-size:10px; letter-spacing:3px;
//           text-transform:uppercase; color:#D4AF6A;
//           margin-bottom:16px; display:block;
//         }

//         .pd-title {
//           font-family:'Playfair Display',serif;
//           font-size:42px; font-weight:400;
//           color:#fff; line-height:1.15;
//           margin-bottom:20px;
//         }

//         /* Rating */
//         .pd-rating-row {
//           display:flex; align-items:center; gap:12px;
//           margin-bottom:24px;
//         }
//         .pd-rating-count {
//           font-size:12px; color:rgba(255,255,255,0.35);
//           letter-spacing:1px;
//         }

//         /* Prix */
//         .pd-price-wrap { margin-bottom:24px; }
//         .pd-price {
//           font-size:40px; font-weight:700;
//           color:#fff; letter-spacing:'-1px';
//           line-height:1;
//         }

//         /* Stock pill */
//         .pd-stock {
//           display:inline-flex; align-items:center; gap:8px;
//           padding:6px 14px; border-radius:20px;
//           font-size:11px; letter-spacing:1.5px;
//           text-transform:uppercase; font-family:'Outfit',sans-serif;
//           margin-bottom:28px;
//         }
//         .pd-stock-dot { width:7px; height:7px; border-radius:50%; }

//         /* Divider doré */
//         .pd-divider {
//           height:1px;
//           background: linear-gradient(to right, rgba(212,175,106,0.4), transparent);
//           margin-bottom:28px;
//         }

//         /* Description */
//         .pd-desc {
//           font-size:14px; color:rgba(255,255,255,0.55);
//           line-height:1.85; font-weight:300;
//           margin-bottom:32px;
//           padding-left:16px;
//           border-left:2px solid rgba(212,175,106,0.35);
//         }

//         /* Sélecteur quantité */
//         .pd-qty-row {
//           display:flex; gap:12px; align-items:center;
//           margin-bottom:16px;
//         }
//         .pd-qty-wrap {
//           display:flex; align-items:center;
//           border:1px solid rgba(255,255,255,0.12);
//           background:rgba(255,255,255,0.03);
//         }
//         .pd-qty-btn {
//           width:44px; height:50px;
//           background:transparent; border:none;
//           color:rgba(255,255,255,0.7); font-size:18px;
//           cursor:pointer; transition:color 0.2s;
//           display:flex; align-items:center; justify-content:center;
//         }
//         .pd-qty-btn:hover { color:#D4AF6A; }
//         .pd-qty-val {
//           padding:0 20px; font-size:16px;
//           font-weight:500; color:#fff;
//           min-width:48px; text-align:center;
//           border-left:1px solid rgba(255,255,255,0.08);
//           border-right:1px solid rgba(255,255,255,0.08);
//           line-height:50px;
//         }

//         /* Bouton panier principal */
//         .pd-cart-btn {
//           flex:1; height:50px;
//           font-size:11px; letter-spacing:2.5px;
//           text-transform:uppercase; font-weight:700;
//           font-family:'Outfit',sans-serif;
//           cursor:pointer; border:none;
//           transition:all 0.3s;
//         }

//         /* Bouton favori */
//         .pd-fav-btn {
//           width:50px; height:50px;
//           background:transparent;
//           border:1px solid rgba(255,255,255,0.15);
//           color:rgba(255,255,255,0.5); font-size:18px;
//           cursor:pointer; display:flex;
//           align-items:center; justify-content:center;
//           transition:all 0.2s;
//         }
//         .pd-fav-btn:hover { border-color:#D4AF6A; color:#D4AF6A; }

//         /* ── Section Avis ── */
//         .pd-reviews {
//           max-width:1400px; margin:0 auto;
//           padding:0 80px 100px;
//           border-top:1px solid rgba(255,255,255,0.05);
//           animation: fadeUp 0.5s ease 0.2s both;
//         }
//         @media (max-width:900px) {
//           .pd-reviews { padding:0 24px 60px; }
//         }

//         .pd-reviews-header {
//           display:flex; justify-content:space-between;
//           align-items:flex-end;
//           padding:56px 0 40px;
//         }

//         .pd-review-btn {
//           padding:12px 26px;
//           font-size:10px; letter-spacing:2px;
//           text-transform:uppercase; font-weight:600;
//           font-family:'Outfit',sans-serif; cursor:pointer;
//           transition:all 0.2s;
//         }

//         /* Formulaire avis */
//         .pd-review-form {
//           background:#141414;
//           border:1px solid rgba(212,175,106,0.2);
//           padding:32px; margin-bottom:40px;
//         }

//         .pd-input {
//           width:100%;
//           background:rgba(255,255,255,0.04);
//           border:1px solid rgba(255,255,255,0.1);
//           color:#fff; padding:13px 16px;
//           font-size:14px; font-family:'Outfit',sans-serif;
//           outline:none; resize:vertical;
//           transition:border-color 0.2s;
//         }
//         .pd-input:focus { border-color:rgba(212,175,106,0.5); }

//         .pd-label {
//           display:block; font-size:9px;
//           letter-spacing:2.5px; text-transform:uppercase;
//           color:rgba(255,255,255,0.35);
//           margin-bottom:10px; font-family:'Outfit',sans-serif;
//         }

//         /* Grid avis */
//         .pd-reviews-grid {
//           display:grid;
//           grid-template-columns:repeat(auto-fill,minmax(340px,1fr));
//           gap:16px;
//         }
//       `}</style>

//       {/* ── Bouton retour collection ─────────────────────── */}
//       <div style={{ padding:'100px 80px 0', display:'flex', alignItems:'center', gap:'16px' }}>
//         <button
//           onClick={() => navigate('/catalogue')}
//           style={{
//             display:'inline-flex', alignItems:'center', gap:'10px',
//             background:'rgba(212,175,106,0.08)',
//             border:'1px solid rgba(212,175,106,0.4)',
//             color:'#D4AF6A',
//             padding:'12px 24px',
//             fontSize:'10px', letterSpacing:'2.5px',
//             textTransform:'uppercase', fontWeight:'600',
//             fontFamily:"'Outfit',sans-serif",
//             cursor:'pointer',
//             transition:'all 0.25s',
//           }}
//           onMouseEnter={e => {
//             e.currentTarget.style.background = 'rgba(212,175,106,0.18)';
//             e.currentTarget.style.borderColor = '#D4AF6A';
//           }}
//           onMouseLeave={e => {
//             e.currentTarget.style.background = 'rgba(212,175,106,0.08)';
//             e.currentTarget.style.borderColor = 'rgba(212,175,106,0.4)';
//           }}
//         >
//           ← Retour à la collection
//         </button>
//         <span style={{
//           fontSize:'11px', color:'rgba(255,255,255,0.25)',
//           letterSpacing:'1px', fontFamily:"'Outfit',sans-serif",
//         }}>
//           / {product?.category?.name} / {product?.name?.slice(0,30)}{product?.name?.length > 30 ? '…' : ''}
//         </span>
//       </div>

//       {/* ── Layout principal ───────────────────────────────── */}
//       <div className="pd-main">

//         {/* ── Colonne gauche : images ── */}
//         <div className="pd-img-col">
//           <div className="pd-img-main">
//             <img
//               src={product.imageUrl || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80'}
//               alt={product.name}
//             />
//             {/* Badge */}
//             {isLowStock && (
//               <span className="pd-img-badge" style={{ background:'rgba(232,201,122,0.9)', color:'#0F0F0F' }}>
//                 {stock} restants
//               </span>
//             )}
//             {!isLowStock && !isOutOfStock && (
//               <span className="pd-img-badge" style={{ background:'rgba(212,175,106,0.85)', color:'#0F0F0F' }}>
//                 Populaire
//               </span>
//             )}
//           </div>
//         </div>

//         {/* ── Colonne droite : infos ── */}
//         <div className="pd-info-col">

//           {/* Tag catégorie */}
//           <span className="pd-tag">✦ {product.category?.name || 'Collection'}</span>

//           {/* Titre */}
//           <h1 className="pd-title">{product.name}</h1>

//           {/* Note */}
//           {reviews.length > 0 && (
//             <div className="pd-rating-row">
//               <StarRating rating={avgRating} readOnly size="md" />
//               <span className="pd-rating-count">
//                 {avgRating.toFixed(1)} · {reviews.length} avis
//               </span>
//             </div>
//           )}

//           {/* Prix */}
//           <div className="pd-price-wrap">
//             <div className="pd-price">{formatPrice(product.price)}</div>
//           </div>

//           {/* Stock pill */}
//           <div className="pd-stock" style={{
//             background: isOutOfStock
//               ? 'rgba(224,82,82,0.1)'
//               : isLowStock
//               ? 'rgba(232,201,122,0.1)'
//               : 'rgba(76,175,125,0.1)',
//             border: `1px solid ${isOutOfStock ? 'rgba(224,82,82,0.3)' : isLowStock ? 'rgba(232,201,122,0.3)' : 'rgba(76,175,125,0.3)'}`,
//             color: isOutOfStock ? '#E05252' : isLowStock ? '#E8C97A' : '#4CAF7D',
//           }}>
//             <span className="pd-stock-dot" style={{
//               background: isOutOfStock ? '#E05252' : isLowStock ? '#E8C97A' : '#4CAF7D'
//             }} />
//             {isOutOfStock ? 'Rupture de stock'
//               : isLowStock ? `Seulement ${stock} restant${stock > 1 ? 's' : ''}`
//               : 'En stock — Expédition 24h'}
//           </div>

//           {/* Divider */}
//           <div className="pd-divider" />

//           {/* Description */}
//           {product.description && (
//             <p className="pd-desc">{product.description}</p>
//           )}

//           {/* Quantité + boutons */}
//           {!isOutOfStock ? (
//             <div className="pd-qty-row">
//               <div className="pd-qty-wrap">
//                 <button className="pd-qty-btn" onClick={() => setQuantity(q => Math.max(1, q-1))}>−</button>
//                 <span className="pd-qty-val">{quantity}</span>
//                 <button className="pd-qty-btn" onClick={() => setQuantity(q => Math.min(stock||99, q+1))}>+</button>
//               </div>
//               <button
//                 className="pd-cart-btn"
//                 onClick={handleAddToCart}
//                 style={{
//                   background: added ? 'rgba(76,175,125,0.15)' : '#D4AF6A',
//                   color: added ? '#4CAF7D' : '#0F0F0F',
//                   border: added ? '1px solid rgba(76,175,125,0.4)' : 'none',
//                 }}
//               >
//                 {added ? '✓ Ajouté avec succès' : 'Ajouter au panier'}
//               </button>
//               <button className="pd-fav-btn">♡</button>
//             </div>
//           ) : (
//             <div style={{
//               padding:'16px 20px', marginBottom:16,
//               background:'rgba(224,82,82,0.07)',
//               border:'1px solid rgba(224,82,82,0.2)',
//               fontSize:12, color:'#E05252',
//               letterSpacing:1.5, textTransform:'uppercase',
//             }}>
//               Ce produit est actuellement indisponible
//             </div>
//           )}

//         </div>
//       </div>

//       {/* ── Section Avis ──────────────────────────────────── */}
//       <div className="pd-reviews">
//         <div className="pd-reviews-header">
//           <div>
//             <div style={{ fontSize:10, letterSpacing:3, textTransform:'uppercase', color:'#D4AF6A', marginBottom:12 }}>
//               ✦ Avis clients
//             </div>
//             <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:34, fontWeight:400, color:'#fff' }}>
//               {reviews.length} avis{reviews.length !== 1 ? '' : ''}
//               {avgRating > 0 && (
//                 <span style={{ fontSize:18, color:'rgba(255,255,255,0.4)', marginLeft:16, fontFamily:"'Outfit',sans-serif", fontWeight:300 }}>
//                   · {avgRating.toFixed(1)} / 5
//                 </span>
//               )}
//             </h2>
//           </div>

//           {user && (
//             <button
//               className="pd-review-btn"
//               onClick={() => setShowForm(!showForm)}
//               style={{
//                 background: showForm ? 'transparent' : '#D4AF6A',
//                 color: showForm ? 'rgba(255,255,255,0.5)' : '#0F0F0F',
//                 border: showForm ? '1px solid rgba(255,255,255,0.15)' : 'none',
//               }}
//             >
//               {showForm ? 'Annuler' : '✦ Laisser un avis'}
//             </button>
//           )}
//         </div>

//         {/* Formulaire */}
//         {showForm && (
//           <form className="pd-review-form" onSubmit={handleReview}>
//             <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:20, color:'#fff', marginBottom:24 }}>
//               Votre avis
//             </h3>
//             <div style={{ marginBottom:20 }}>
//               <label className="pd-label">Note *</label>
//               <StarRating rating={newRating} onChange={setNewRating} size="lg" />
//             </div>
//             <div style={{ marginBottom:20 }}>
//               <label className="pd-label">Commentaire *</label>
//               <textarea
//                 className="pd-input"
//                 rows={4}
//                 value={newComment}
//                 onChange={e => setNewComment(e.target.value)}
//                 placeholder="Partagez votre expérience avec ce produit..."
//               />
//             </div>
//             {revError && <p style={{ color:'#E05252', fontSize:13, marginBottom:16 }}>{revError}</p>}
//             <button
//               type="submit"
//               disabled={revLoading}
//               style={{
//                 padding:'12px 32px',
//                 background: revLoading ? 'rgba(212,175,106,0.4)' : '#D4AF6A',
//                 border:'none', color:'#0F0F0F',
//                 fontSize:10, letterSpacing:2, textTransform:'uppercase',
//                 fontWeight:700, fontFamily:"'Outfit',sans-serif",
//                 cursor: revLoading ? 'not-allowed' : 'pointer',
//               }}
//             >
//               {revLoading ? 'Envoi...' : 'Publier'}
//             </button>
//           </form>
//         )}

//         {/* Liste avis */}
//         {reviews.length === 0 ? (
//           <div style={{
//             textAlign:'center', padding:'60px 0',
//             fontFamily:"'Playfair Display',serif",
//             fontSize:22, color:'rgba(255,255,255,0.2)',
//           }}>
//             Aucun avis pour le moment
//             {!user && (
//               <p style={{ fontSize:13, fontFamily:"'Outfit',sans-serif", marginTop:12, color:'rgba(255,255,255,0.15)' }}>
//                 Connectez-vous pour laisser le premier avis.
//               </p>
//             )}
//           </div>
//         ) : (
//           <div className="pd-reviews-grid">
//             {reviews.map((r, i) => <ReviewCard key={r.id || i} review={r} />)}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ProductDetail;



