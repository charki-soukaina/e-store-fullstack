// import { useNavigate } from 'react-router-dom';
// import { useContext } from 'react';
// import { CartContext } from '../context/CartContext';
// import { formatPrice } from '../utils/formatPrice';

// const ProductCard = ({ product }) => {
//   const navigate = useNavigate();
//   const { addToCart } = useContext(CartContext);

//   const stock =
//     product?.inventory?.quantity ??
//     product?.inventoryQuantity ??
//     product?.stock ??
//     product?.quantity ??
//     10;

//   const isLowStock   = stock > 0 && stock <= 3;
//   const isOutOfStock = stock === 0;

//   const handleAddToCart = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     if (!isOutOfStock) addToCart(product);
//   };

//   const handleDetail = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     navigate(`/product/${product.id}`);
//   };

//   // Note moyenne simulée (sera remplacée par les vrais avis)
//   const rating = product?.averageRating || 4;

//   return (
//     <>
//       <style>{`
//         /* ── Carte principale ── */
//         .pc-card {
//           cursor: pointer;
//           background: #111111;
//           border-radius: 4px;
//           overflow: hidden;
//           position: relative;
//           border: 1px solid rgba(212,175,106,0.3);
//           transition: transform 0.35s ease, box-shadow 0.35s ease, border-color 0.3s ease;
//         }
//         .pc-card:hover {
//           transform: translateY(-5px);
//           box-shadow: 0 20px 45px rgba(0,0,0,0.55);
//           border-color: rgba(212,175,106,0.75);
//         }

//         /* ── Zone image ── */
//         .pc-img-wrap {
//           position: relative;
//           overflow: hidden;
//           aspect-ratio: 4/3;
//           background: #1e1e1e;
//         }

//         .pc-img {
//           width: 100%; height: 100%;
//           object-fit: cover;
//           transition: transform 0.6s ease;
//         }
//         .pc-card:hover .pc-img { transform: scale(1.07); }

//         /* Gradient permanent en bas de l'image */
//         .pc-img-gradient {
//           position: absolute;
//           bottom: 0; left: 0; right: 0;
//           height: 60%;
//           background: linear-gradient(
//             to top,
//             rgba(10,10,10,0.95) 0%,
//             rgba(10,10,10,0.5) 50%,
//             transparent 100%
//           );
//           pointer-events: none;
//           z-index: 1;
//         }

//         /* ── Badge en haut à gauche ── */
//         .pc-badge-top {
//           position: absolute;
//           top: 14px; left: 14px;
//           padding: 4px 12px;
//           font-size: 9px; letter-spacing: 2px;
//           text-transform: uppercase; font-weight: 700;
//           font-family: 'Outfit', sans-serif;
//           z-index: 4; border-radius: 2px;
//         }

//         /* ── Bouton favori en haut à droite ── */
//         .pc-fav-btn {
//           position: absolute;
//           top: 12px; right: 12px;
//           width: 34px; height: 34px;
//           background: rgba(255,255,255,0.15);
//           backdrop-filter: blur(8px);
//           border: none; border-radius: 50%;
//           display: flex; align-items: center; justify-content: center;
//           cursor: pointer; z-index: 4;
//           color: rgba(255,255,255,0.8); font-size: 14px;
//           transition: background 0.2s, color 0.2s;
//         }
//         .pc-fav-btn:hover { background: rgba(255,255,255,0.3); color: #fff; }

//         /* ── Overlay hover avec les boutons ── */
//         .pc-overlay {
//           position: absolute;
//           bottom: 0; left: 0; right: 0;
//           padding: 0 12px 14px;
//           display: flex; flex-direction: column; gap: 6px;
//           z-index: 5;
//           transform: translateY(16px);
//           opacity: 0;
//           transition: transform 0.35s ease, opacity 0.35s ease;
//         }
//         .pc-card:hover .pc-overlay {
//           transform: translateY(0);
//           opacity: 1;
//         }

//         /* Bouton Ajouter au panier — doré plein */
//         .pc-add-btn {
//           width: 100%;
//           padding: 10px 16px;
//           background: #D4AF6A;
//           color: #0F0F0F;
//           font-size: 10px; letter-spacing: 2px;
//           text-transform: uppercase; font-weight: 700;
//           border: none; cursor: pointer;
//           font-family: 'Outfit', sans-serif;
//           transition: background 0.2s;
//           text-align: center;
//         }
//         .pc-add-btn:hover { background: #E8C97A; }

//         /* Bouton Voir le détail — transparent avec bordure blanche */
//         .pc-detail-btn {
//           width: 100%;
//           padding: 9px 16px;
//           background: rgba(255,255,255,0.08);
//           backdrop-filter: blur(6px);
//           border: 1px solid rgba(255,255,255,0.5);
//           color: #ffffff;
//           font-size: 10px; letter-spacing: 2px;
//           text-transform: uppercase;
//           font-family: 'Outfit', sans-serif;
//           cursor: pointer;
//           display: flex; align-items: center; justify-content: center; gap: 8px;
//           transition: background 0.2s, border-color 0.2s, color 0.2s;
//         }
//         .pc-detail-btn:hover {
//           background: rgba(212,175,106,0.15);
//           border-color: #D4AF6A;
//           color: #D4AF6A;
//         }

//         .pc-arrow {
//           display: inline-block;
//           transition: transform 0.2s ease;
//           font-size: 13px;
//         }
//         .pc-detail-btn:hover .pc-arrow { transform: translateX(4px); }

//         /* ── Zone infos sous l'image ── */
//         .pc-info {
//           padding: 12px 14px 14px;
//           background: #111111;
//         }

//         /* Ligne : catégorie + étoiles */
//         .pc-meta {
//           display: flex; justify-content: space-between;
//           align-items: center; margin-bottom: 8px;
//         }

//         .pc-cat {
//           font-size: 9px; letter-spacing: 2.5px;
//           text-transform: uppercase; color: #D4AF6A;
//           font-family: 'Outfit', sans-serif;
//         }

//         .pc-stars {
//           display: flex; gap: 2px;
//           font-size: 11px; color: #D4AF6A;
//         }

//         /* Nom du produit */
//         .pc-name {
//           font-family: 'Playfair Display', serif;
//           font-size: 14px; font-weight: 400;
//           color: #ffffff;
//           line-height: 1.3; margin-bottom: 5px;
//           display: -webkit-box;
//           -webkit-line-clamp: 1;
//           -webkit-box-orient: vertical;
//           overflow: hidden;
//         }

//         /* Description courte */
//         .pc-desc {
//           display: none;
//         }

//         /* Ligne prix + stock */
//         .pc-bottom {
//           display: flex; align-items: center;
//           justify-content: space-between;
//           padding-top: 8px;
//           border-top: 1px solid rgba(212,175,106,0.15);
//         }

//         .pc-price {
//           font-size: 16px; font-weight: 700;
//           color: #ffffff; font-family: 'Outfit', sans-serif;
//         }

//         .pc-stock {
//           display: flex; align-items: center; gap: 5px;
//           font-size: 10px; letter-spacing: 1px;
//           text-transform: uppercase; font-family: 'Outfit', sans-serif;
//         }

//         .pc-dot { width: 6px; height: 6px; border-radius: 50%; display: inline-block; }
//       `}</style>

//       <div className="pc-card" onClick={handleDetail}>

//         {/* ── Zone image ─────────────────────────────────── */}
//         <div className="pc-img-wrap">
//           <img
//             className="pc-img"
//             src={product.imageUrl || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80'}
//             alt={product.name}
//           />

//           {/* Gradient */}
//           <div className="pc-img-gradient" />

//           {/* Badge haut gauche */}
//           {isLowStock && !isOutOfStock && (
//             <span className="pc-badge-top" style={{ background:'rgba(212,175,106,0.9)', color:'#0F0F0F' }}>
//               Limité
//             </span>
//           )}
//           {!isLowStock && !isOutOfStock && (
//             <span className="pc-badge-top" style={{ background:'rgba(224,82,82,0.85)', color:'#fff' }}>
//               Populaire
//             </span>
//           )}

//           {/* Bouton favori haut droite */}
//           <button
//             className="pc-fav-btn"
//             onClick={(e) => e.stopPropagation()}
//           >
//             ♡
//           </button>

//           {/* Overlay avec boutons — visible au hover */}
//           {!isOutOfStock ? (
//             <div className="pc-overlay">
//               <button className="pc-add-btn" onClick={handleAddToCart}>
//                 Ajouter au panier
//               </button>
//               <button className="pc-detail-btn" onClick={handleDetail}>
//                 Voir le détail <span className="pc-arrow">→</span>
//               </button>
//             </div>
//           ) : (
//             <div style={{
//               position:'absolute', inset:0, zIndex:5,
//               background:'rgba(10,10,10,0.65)',
//               display:'flex', alignItems:'center', justifyContent:'center',
//             }}>
//               <span style={{
//                 fontSize:10, letterSpacing:2, textTransform:'uppercase',
//                 color:'rgba(255,255,255,0.4)', fontFamily:"'Outfit', sans-serif",
//                 border:'1px solid rgba(255,255,255,0.15)', padding:'8px 18px',
//               }}>
//                 Indisponible
//               </span>
//             </div>
//           )}
//         </div>

//         {/* ── Infos ──────────────────────────────────────── */}
//         <div className="pc-info">

//           {/* Catégorie + étoiles */}
//           <div className="pc-meta">
//             <span className="pc-cat">✦ {product.category?.name || 'Collection'}</span>
//             <span className="pc-stars">
//               {[1,2,3,4,5].map(s => (
//                 <span key={s} style={{ color: s <= rating ? '#D4AF6A' : 'rgba(255,255,255,0.2)' }}>★</span>
//               ))}
//             </span>
//           </div>

//           {/* Nom */}
//           <div className="pc-name">{product.name}</div>

//           {/* Description courte */}
//           {product.description && (
//             <div className="pc-desc">{product.description}</div>
//           )}

//           {/* Prix + stock */}
//           <div className="pc-bottom">
//             <span className="pc-price">{formatPrice(product.price)}</span>
//             <span className="pc-stock">
//               {isOutOfStock ? (
//                 <><span className="pc-dot" style={{ background:'#E05252' }}/><span style={{ color:'#E05252' }}>Rupture</span></>
//               ) : isLowStock ? (
//                 <><span className="pc-dot" style={{ background:'#E8C97A' }}/><span style={{ color:'#E8C97A' }}>{stock} restants</span></>
//               ) : (
//                 <><span className="pc-dot" style={{ background:'#4CAF7D' }}/><span style={{ color:'#4CAF7D' }}>En stock</span></>
//               )}
//             </span>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default ProductCard;









import { useNavigate } from 'react-router-dom';
import { useContext, useState, useEffect } from 'react';
import { CartContext } from '../context/CartContext';
import inventoryService from '../services/inventoryService';
import { formatPrice } from '../utils/formatPrice';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  // Stock depuis le produit (si disponible)
  const staticStock =
    product?.inventory?.quantity ??
    product?.inventoryQuantity ??
    product?.stock ??
    product?.quantity ??
    null;

  // Stock chargé dynamiquement depuis l'API si pas dispo dans le produit
  const [dynamicStock, setDynamicStock] = useState(null);

  useEffect(() => {
    if (staticStock === null && product?.id) {
      inventoryService.getInventoryByProduct(product.id)
        .then(inv => setDynamicStock(inv?.quantity ?? 10))
        .catch(() => setDynamicStock(10));
    }
  }, [product?.id, staticStock]);

  const stock = staticStock !== null ? staticStock : (dynamicStock ?? 10);
  const isLowStock   = stock > 0 && stock <= 3;
  const isOutOfStock = stock === 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isOutOfStock) addToCart(product);
  };

  const handleDetail = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigate(`/product/${product.id}`);
  };

  // Note moyenne simulée (sera remplacée par les vrais avis)
  const rating = product?.averageRating || 4;

  return (
    <>
      <style>{`
        /* ── Carte principale ── */
        .pc-card {
          cursor: pointer;
          background: #111111;
          border-radius: 4px;
          overflow: hidden;
          position: relative;
          border: 1px solid rgba(212,175,106,0.3);
          transition: transform 0.35s ease, box-shadow 0.35s ease, border-color 0.3s ease;
        }
        .pc-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 45px rgba(0,0,0,0.55);
          border-color: rgba(212,175,106,0.75);
        }

        /* ── Zone image ── */
        .pc-img-wrap {
          position: relative;
          overflow: hidden;
          aspect-ratio: 4/3;
          background: #1e1e1e;
        }

        .pc-img {
          width: 100%; height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }
        .pc-card:hover .pc-img { transform: scale(1.07); }

        /* Gradient permanent en bas de l'image */
        .pc-img-gradient {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 60%;
          background: linear-gradient(
            to top,
            rgba(10,10,10,0.95) 0%,
            rgba(10,10,10,0.5) 50%,
            transparent 100%
          );
          pointer-events: none;
          z-index: 1;
        }

        /* ── Badge en haut à gauche ── */
        .pc-badge-top {
          position: absolute;
          top: 14px; left: 14px;
          padding: 4px 12px;
          font-size: 9px; letter-spacing: 2px;
          text-transform: uppercase; font-weight: 700;
          font-family: 'Outfit', sans-serif;
          z-index: 4; border-radius: 2px;
        }

        /* ── Bouton favori en haut à droite ── */
        .pc-fav-btn {
          position: absolute;
          top: 12px; right: 12px;
          width: 34px; height: 34px;
          background: rgba(255,255,255,0.15);
          backdrop-filter: blur(8px);
          border: none; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; z-index: 4;
          color: rgba(255,255,255,0.8); font-size: 14px;
          transition: background 0.2s, color 0.2s;
        }
        .pc-fav-btn:hover { background: rgba(255,255,255,0.3); color: #fff; }

        /* ── Overlay hover avec les boutons ── */
        .pc-overlay {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          padding: 0 12px 14px;
          display: flex; flex-direction: column; gap: 6px;
          z-index: 5;
          transform: translateY(16px);
          opacity: 0;
          transition: transform 0.35s ease, opacity 0.35s ease;
        }
        .pc-card:hover .pc-overlay {
          transform: translateY(0);
          opacity: 1;
        }

        /* Bouton Ajouter au panier — doré plein */
        .pc-add-btn {
          width: 100%;
          padding: 10px 16px;
          background: #D4AF6A;
          color: #0F0F0F;
          font-size: 10px; letter-spacing: 2px;
          text-transform: uppercase; font-weight: 700;
          border: none; cursor: pointer;
          font-family: 'Outfit', sans-serif;
          transition: background 0.2s;
          text-align: center;
        }
        .pc-add-btn:hover { background: #E8C97A; }

        /* Bouton Voir le détail — transparent avec bordure blanche */
        .pc-detail-btn {
          width: 100%;
          padding: 9px 16px;
          background: rgba(255,255,255,0.08);
          backdrop-filter: blur(6px);
          border: 1px solid rgba(255,255,255,0.5);
          color: #ffffff;
          font-size: 10px; letter-spacing: 2px;
          text-transform: uppercase;
          font-family: 'Outfit', sans-serif;
          cursor: pointer;
          display: flex; align-items: center; justify-content: center; gap: 8px;
          transition: background 0.2s, border-color 0.2s, color 0.2s;
        }
        .pc-detail-btn:hover {
          background: rgba(212,175,106,0.15);
          border-color: #D4AF6A;
          color: #D4AF6A;
        }

        .pc-arrow {
          display: inline-block;
          transition: transform 0.2s ease;
          font-size: 13px;
        }
        .pc-detail-btn:hover .pc-arrow { transform: translateX(4px); }

        /* ── Zone infos sous l'image ── */
        .pc-info {
          padding: 12px 14px 14px;
          background: #111111;
        }

        /* Ligne : catégorie + étoiles */
        .pc-meta {
          display: flex; justify-content: space-between;
          align-items: center; margin-bottom: 8px;
        }

        .pc-cat {
          font-size: 9px; letter-spacing: 2.5px;
          text-transform: uppercase; color: #D4AF6A;
          font-family: 'Outfit', sans-serif;
        }

        .pc-stars {
          display: flex; gap: 2px;
          font-size: 11px; color: #D4AF6A;
        }

        /* Nom du produit */
        .pc-name {
          font-family: 'Playfair Display', serif;
          font-size: 14px; font-weight: 400;
          color: #ffffff;
          line-height: 1.3; margin-bottom: 5px;
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        /* Description courte */
        .pc-desc {
          display: none;
        }

        /* Ligne prix + stock */
        .pc-bottom {
          display: flex; align-items: center;
          justify-content: space-between;
          padding-top: 8px;
          border-top: 1px solid rgba(212,175,106,0.15);
        }

        .pc-price {
          font-size: 16px; font-weight: 700;
          color: #ffffff; font-family: 'Outfit', sans-serif;
        }

        .pc-stock {
          display: flex; align-items: center; gap: 5px;
          font-size: 10px; letter-spacing: 1px;
          text-transform: uppercase; font-family: 'Outfit', sans-serif;
        }

        .pc-dot { width: 6px; height: 6px; border-radius: 50%; display: inline-block; }
      `}</style>

      <div className="pc-card" onClick={handleDetail}>

        {/* ── Zone image ─────────────────────────────────── */}
        <div className="pc-img-wrap">
          <img
            className="pc-img"
            src={product.imageUrl || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80'}
            alt={product.name}
          />

          {/* Gradient */}
          <div className="pc-img-gradient" />

          {/* Badge haut gauche */}
          {isLowStock && !isOutOfStock && (
            <span className="pc-badge-top" style={{ background:'rgba(212,175,106,0.9)', color:'#0F0F0F' }}>
              Limité
            </span>
          )}
          {!isLowStock && !isOutOfStock && (
            <span className="pc-badge-top" style={{ background:'rgba(224,82,82,0.85)', color:'#fff' }}>
              Populaire
            </span>
          )}

          {/* Bouton favori haut droite */}
          <button
            className="pc-fav-btn"
            onClick={(e) => e.stopPropagation()}
          >
            ♡
          </button>

          {/* Overlay avec boutons — visible au hover */}
          {!isOutOfStock ? (
            <div className="pc-overlay">
              <button className="pc-add-btn" onClick={handleAddToCart}>
                Ajouter au panier
              </button>
              <button className="pc-detail-btn" onClick={handleDetail}>
                Voir le détail <span className="pc-arrow">→</span>
              </button>
            </div>
          ) : (
            <div style={{
              position:'absolute', inset:0, zIndex:5,
              background:'rgba(10,10,10,0.65)',
              display:'flex', alignItems:'center', justifyContent:'center',
            }}>
              <span style={{
                fontSize:10, letterSpacing:2, textTransform:'uppercase',
                color:'rgba(255,255,255,0.4)', fontFamily:"'Outfit', sans-serif",
                border:'1px solid rgba(255,255,255,0.15)', padding:'8px 18px',
              }}>
                Indisponible
              </span>
            </div>
          )}
        </div>

        {/* ── Infos ──────────────────────────────────────── */}
        <div className="pc-info">

          {/* Catégorie + étoiles */}
          <div className="pc-meta">
            <span className="pc-cat">✦ {product.category?.name || 'Collection'}</span>
            <span className="pc-stars">
              {[1,2,3,4,5].map(s => (
                <span key={s} style={{ color: s <= rating ? '#D4AF6A' : 'rgba(255,255,255,0.2)' }}>★</span>
              ))}
            </span>
          </div>

          {/* Nom */}
          <div className="pc-name">{product.name}</div>

          {/* Description courte */}
          {product.description && (
            <div className="pc-desc">{product.description}</div>
          )}

          {/* Prix + stock */}
          <div className="pc-bottom">
            <span className="pc-price">{formatPrice(product.price)}</span>
            <span className="pc-stock">
              {isOutOfStock ? (
                <><span className="pc-dot" style={{ background:'#E05252' }}/><span style={{ color:'#E05252' }}>Rupture</span></>
              ) : isLowStock ? (
                <><span className="pc-dot" style={{ background:'#E8C97A' }}/><span style={{ color:'#E8C97A' }}>{stock} restants</span></>
              ) : (
                <><span className="pc-dot" style={{ background:'#4CAF7D' }}/><span style={{ color:'#4CAF7D' }}>En stock</span></>
              )}
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductCard;
