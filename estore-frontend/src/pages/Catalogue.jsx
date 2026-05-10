
// import { useState, useEffect } from 'react';
// import catalogService from '../services/catalogService';
// import ProductCard from '../components/ProductCard';

// const Catalogue = () => {
//   const [products, setProducts] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState('all');
//   const [searchKeyword, setSearchKeyword] = useState('');
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     catalogService.getAllCategories()
//       .then(setCategories)
//       .catch(() => setCategories([]));
//   }, []);

//   useEffect(() => {
//     setLoading(true);
//     setError(null);

//     const fetchProducts = async () => {
//       try {
//         let data;
//         if (searchKeyword.trim()) {
//           data = await catalogService.searchProducts(searchKeyword);
//         } else if (selectedCategory !== 'all') {
//           data = await catalogService.getProductsByCategory(selectedCategory);
//         } else {
//           data = await catalogService.getAllProducts();
//         }
//         setProducts(data);
//       } catch {
//         setError('Impossible de charger les produits.');
//       } finally {
//         setLoading(false);
//       }
//     };

//     const timer = setTimeout(fetchProducts, 300);
//     return () => clearTimeout(timer);
//   }, [searchKeyword, selectedCategory]);

//   return (
//     <div style={{ minHeight: '100vh', background: 'var(--dark, #0F0F0F)', paddingTop: '100px' }}>

//       {/* ── Styles intégrés ─────────────────────────────────── */}
//       <style>{`
//         .prod-grid {
//           display: grid;
//           grid-template-columns: repeat(3, 1fr);
//           gap: 24px;
//         }
//         @media (max-width: 1300px) {
//           .prod-grid { grid-template-columns: repeat(3, 1fr); }
//         }
//         @media (max-width: 900px) {
//           .prod-grid { grid-template-columns: repeat(2, 1fr); }
//         }
//         @media (max-width: 500px) {
//           .prod-grid { grid-template-columns: 1fr; }
//         }

//         .prod-card { cursor: pointer; }

//         .prod-img-wrap {
//           position: relative;
//           overflow: hidden;
//           margin-bottom: 20px;
//           aspect-ratio: 3/4;
//           background: #242424;
//         }

//         .prod-img {
//           width: 100%; height: 100%;
//           object-fit: cover;
//           transition: transform 0.6s ease;
//         }

//         .prod-card:hover .prod-img { transform: scale(1.05); }

//         .prod-badge {
//           position: absolute; top: 14px; left: 14px;
//           padding: 5px 12px; font-size: 10px;
//           letter-spacing: 1px; text-transform: uppercase;
//           font-weight: 600; font-family: 'Outfit', sans-serif;
//         }

//         .badge-gold  { background: #D4AF6A; color: #0F0F0F; }
//         .badge-alert { background: #E05252; color: white; }

//         .prod-overlay {
//           position: absolute; inset: 0;
//           background: rgba(15,15,15,0.75);
//           display: flex; align-items: center; justify-content: center;
//           opacity: 0; transition: opacity 0.3s ease;
//         }

//         .prod-card:hover .prod-overlay { opacity: 1; }

//         .prod-overlay-btn {
//           padding: 14px 28px;
//           background: #D4AF6A; color: #0F0F0F;
//           font-size: 11px; letter-spacing: 2px;
//           text-transform: uppercase; font-weight: 600;
//           border: none; cursor: pointer;
//           font-family: 'Outfit', sans-serif;
//           transform: translateY(10px);
//           transition: all 0.3s ease;
//         }

//         .prod-card:hover .prod-overlay-btn { transform: translateY(0); }

//         .prod-cat {
//           font-size: 10px; letter-spacing: 2px;
//           text-transform: uppercase; color: #D4AF6A;
//           margin-bottom: 6px; font-family: 'Outfit', sans-serif;
//         }

//         .prod-name {
//           font-family: 'Playfair Display', serif;
//           font-size: 17px; color: #FFFFFF;
//           margin-bottom: 12px; line-height: 1.3;
//         }

//         .prod-bottom {
//           display: flex; align-items: center;
//           justify-content: space-between;
//         }

//         .prod-price {
//           font-size: 18px; font-weight: 600;
//           color: #FFFFFF; font-family: 'Outfit', sans-serif;
//         }

//         .prod-stock-ok  { font-size: 11px; color: #4CAF7D; letter-spacing: 1px; }
//         .prod-stock-low { font-size: 11px; color: #E05252; letter-spacing: 1px; }

//         @keyframes spin { to { transform: rotate(360deg); } }
//       `}</style>

//       {/* ── En-tête ─────────────────────────────────────────── */}
//       <div style={{ padding: '60px 56px 0' }}>
//         <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
//           <div style={{ width: '40px', height: '1px', background: '#D4AF6A' }} />
//           <span style={{ fontSize: '11px', letterSpacing: '3px', textTransform: 'uppercase', color: '#D4AF6A' }}>
//             Notre sélection
//           </span>
//         </div>
//         <h1 style={{
//           fontFamily: "'Playfair Display', serif",
//           fontSize: '56px', fontWeight: '400',
//           color: '#FFFFFF', marginBottom: '40px',
//         }}>
//           Notre <em style={{ fontStyle: 'italic', color: '#D4AF6A' }}>collection</em>
//         </h1>
//       </div>

//       {/* ── Barre de recherche + filtres ─────────────────────── */}
//       <div style={{ padding: '0 56px 40px', display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>

//         {/* Recherche */}
//         <div style={{ position: 'relative', flex: '1', minWidth: '240px', maxWidth: '400px' }}>
//           <span style={{
//             position: 'absolute', left: '16px', top: '50%',
//             transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.3)',
//             fontSize: '14px', pointerEvents: 'none',
//           }}>✦</span>
//           <input
//             type="text"
//             placeholder="Rechercher un produit..."
//             value={searchKeyword}
//             onChange={(e) => { setSearchKeyword(e.target.value); setSelectedCategory('all'); }}
//             style={{
//               width: '100%',
//               background: 'rgba(255,255,255,0.04)',
//               border: '1px solid rgba(255,255,255,0.1)',
//               color: '#FFFFFF', padding: '14px 16px 14px 40px',
//               fontSize: '13px', fontFamily: "'Outfit', sans-serif",
//               letterSpacing: '0.5px', outline: 'none', transition: 'border-color 0.2s',
//             }}
//             onFocus={e => e.target.style.borderColor = 'rgba(212,175,106,0.5)'}
//             onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
//           />
//         </div>

//         {/* Filtres catégories */}
//         <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
//           <button
//             onClick={() => { setSelectedCategory('all'); setSearchKeyword(''); }}
//             style={filterBtnStyle(selectedCategory === 'all')}
//           >
//             Tout
//           </button>
//           {categories.map((cat) => (
//             <button
//               key={cat.id}
//               onClick={() => { setSelectedCategory(cat.id); setSearchKeyword(''); }}
//               style={filterBtnStyle(selectedCategory === cat.id)}
//             >
//               {cat.name}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* ── Contenu principal ────────────────────────────────── */}
//       <div style={{ padding: '0 56px 100px' }}>

//         {/* Chargement */}
//         {loading && (
//           <div style={{ textAlign: 'center', padding: '80px 0' }}>
//             <div style={{
//               display: 'inline-block', width: '40px', height: '40px',
//               border: '2px solid rgba(212,175,106,0.2)',
//               borderTopColor: '#D4AF6A', borderRadius: '50%',
//               animation: 'spin 0.8s linear infinite',
//             }} />
//           </div>
//         )}

//         {/* Erreur */}
//         {error && !loading && (
//           <div style={{
//             background: 'rgba(224,82,82,0.1)', border: '1px solid rgba(224,82,82,0.3)',
//             padding: '20px 24px', color: '#E05252', fontSize: '14px', maxWidth: '400px',
//           }}>
//             {error}
//           </div>
//         )}

//         {/* Aucun résultat */}
//         {!loading && !error && products.length === 0 && (
//           <div style={{ textAlign: 'center', padding: '80px 0' }}>
//             <div style={{
//               fontFamily: "'Playfair Display', serif",
//               fontSize: '24px', color: 'rgba(255,255,255,0.3)', marginBottom: '12px',
//             }}>
//               Aucun produit trouvé
//             </div>
//             <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.2)' }}>
//               Essayez une autre recherche ou catégorie.
//             </p>
//           </div>
//         )}

//         {/* Grille produits */}
//         {!loading && !error && products.length > 0 && (
//           <>
//             <p style={{
//               fontSize: '12px', letterSpacing: '1px', textTransform: 'uppercase',
//               color: 'rgba(255,255,255,0.3)', marginBottom: '32px',
//             }}>
//               {products.length} pièce{products.length > 1 ? 's' : ''}
//             </p>
//             <div className="prod-grid">
//               {products.map((product) => (
//                 <ProductCard key={product.id} product={product} />
//               ))}
//             </div>
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// const filterBtnStyle = (active) => ({
//   padding: '10px 20px',
//   background: active ? '#D4AF6A' : 'transparent',
//   border: `1px solid ${active ? '#D4AF6A' : 'rgba(255,255,255,0.1)'}`,
//   color: active ? '#0F0F0F' : 'rgba(255,255,255,0.6)',
//   fontSize: '11px', letterSpacing: '1.5px', textTransform: 'uppercase',
//   fontWeight: active ? '600' : '400',
//   fontFamily: "'Outfit', sans-serif",
//   cursor: 'pointer', transition: 'all 0.2s',
// });

// export default Catalogue;






import { useState, useEffect } from 'react';
import catalogService from '../services/catalogService';
import ProductCard from '../components/ProductCard';

const Catalogue = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    catalogService.getAllCategories()
      .then(setCategories)
      .catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    setLoading(true);
    setError(null);

    const fetchProducts = async () => {
      try {
        let data;
        if (searchKeyword.trim()) {
          data = await catalogService.searchProducts(searchKeyword);
        } else if (selectedCategory !== 'all') {
          data = await catalogService.getProductsByCategory(selectedCategory);
        } else {
          data = await catalogService.getAllProducts();
        }
        setProducts(data);
      } catch {
        setError('Impossible de charger les produits.');
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchProducts, 300);
    return () => clearTimeout(timer);
  }, [searchKeyword, selectedCategory]);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--dark, #0F0F0F)', paddingTop: '100px' }}>

      {/* ── Styles intégrés ─────────────────────────────────── */}
      <style>{`
        .prod-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }
        @media (max-width: 1300px) {
          .prod-grid { grid-template-columns: repeat(4, 1fr); }
        }
        @media (max-width: 900px) {
          .prod-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 500px) {
          .prod-grid { grid-template-columns: 1fr; }
        }

        .prod-card { cursor: pointer; }

        .prod-img-wrap {
          position: relative;
          overflow: hidden;
          margin-bottom: 20px;
          aspect-ratio: 3/4;
          background: #242424;
        }

        .prod-img {
          width: 100%; height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }

        .prod-card:hover .prod-img { transform: scale(1.05); }

        .prod-badge {
          position: absolute; top: 14px; left: 14px;
          padding: 5px 12px; font-size: 10px;
          letter-spacing: 1px; text-transform: uppercase;
          font-weight: 600; font-family: 'Outfit', sans-serif;
        }

        .badge-gold  { background: #D4AF6A; color: #0F0F0F; }
        .badge-alert { background: #E05252; color: white; }

        .prod-overlay {
          position: absolute; inset: 0;
          background: rgba(15,15,15,0.75);
          display: flex; align-items: center; justify-content: center;
          opacity: 0; transition: opacity 0.3s ease;
        }

        .prod-card:hover .prod-overlay { opacity: 1; }

        .prod-overlay-btn {
          padding: 14px 28px;
          background: #D4AF6A; color: #0F0F0F;
          font-size: 11px; letter-spacing: 2px;
          text-transform: uppercase; font-weight: 600;
          border: none; cursor: pointer;
          font-family: 'Outfit', sans-serif;
          transform: translateY(10px);
          transition: all 0.3s ease;
        }

        .prod-card:hover .prod-overlay-btn { transform: translateY(0); }

        .prod-cat {
          font-size: 10px; letter-spacing: 2px;
          text-transform: uppercase; color: #D4AF6A;
          margin-bottom: 6px; font-family: 'Outfit', sans-serif;
        }

        .prod-name {
          font-family: 'Playfair Display', serif;
          font-size: 17px; color: #FFFFFF;
          margin-bottom: 12px; line-height: 1.3;
        }

        .prod-bottom {
          display: flex; align-items: center;
          justify-content: space-between;
        }

        .prod-price {
          font-size: 18px; font-weight: 600;
          color: #FFFFFF; font-family: 'Outfit', sans-serif;
        }

        .prod-stock-ok  { font-size: 11px; color: #4CAF7D; letter-spacing: 1px; }
        .prod-stock-low { font-size: 11px; color: #E05252; letter-spacing: 1px; }

        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>

      {/* ── En-tête ─────────────────────────────────────────── */}
      <div style={{ padding: '60px 56px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
          <div style={{ width: '40px', height: '1px', background: '#D4AF6A' }} />
          <span style={{ fontSize: '11px', letterSpacing: '3px', textTransform: 'uppercase', color: '#D4AF6A' }}>
            Notre sélection
          </span>
        </div>
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '56px', fontWeight: '400',
          color: '#FFFFFF', marginBottom: '40px',
        }}>
          Notre <em style={{ fontStyle: 'italic', color: '#D4AF6A' }}>collection</em>
        </h1>
      </div>

      {/* ── Barre de recherche + filtres ─────────────────────── */}
      <div style={{ padding: '0 56px 40px', display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>

        {/* Recherche */}
        <div style={{ position: 'relative', flex: '1', minWidth: '240px', maxWidth: '400px' }}>
          <span style={{
            position: 'absolute', left: '16px', top: '50%',
            transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.3)',
            fontSize: '14px', pointerEvents: 'none',
          }}>✦</span>
          <input
            type="text"
            placeholder="Rechercher un produit..."
            value={searchKeyword}
            onChange={(e) => { setSearchKeyword(e.target.value); setSelectedCategory('all'); }}
            style={{
              width: '100%',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#FFFFFF', padding: '14px 16px 14px 40px',
              fontSize: '13px', fontFamily: "'Outfit', sans-serif",
              letterSpacing: '0.5px', outline: 'none', transition: 'border-color 0.2s',
            }}
            onFocus={e => e.target.style.borderColor = 'rgba(212,175,106,0.5)'}
            onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
          />
        </div>

        {/* Filtres catégories */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            onClick={() => { setSelectedCategory('all'); setSearchKeyword(''); }}
            style={filterBtnStyle(selectedCategory === 'all')}
          >
            Tout
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => { setSelectedCategory(cat.id); setSearchKeyword(''); }}
              style={filterBtnStyle(selectedCategory === cat.id)}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* ── Contenu principal ────────────────────────────────── */}
      <div style={{ padding: '0 56px 100px' }}>

        {/* Chargement */}
        {loading && (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <div style={{
              display: 'inline-block', width: '40px', height: '40px',
              border: '2px solid rgba(212,175,106,0.2)',
              borderTopColor: '#D4AF6A', borderRadius: '50%',
              animation: 'spin 0.8s linear infinite',
            }} />
          </div>
        )}

        {/* Erreur */}
        {error && !loading && (
          <div style={{
            background: 'rgba(224,82,82,0.1)', border: '1px solid rgba(224,82,82,0.3)',
            padding: '20px 24px', color: '#E05252', fontSize: '14px', maxWidth: '400px',
          }}>
            {error}
          </div>
        )}

        {/* Aucun résultat */}
        {!loading && !error && products.length === 0 && (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '24px', color: 'rgba(255,255,255,0.3)', marginBottom: '12px',
            }}>
              Aucun produit trouvé
            </div>
            <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.2)' }}>
              Essayez une autre recherche ou catégorie.
            </p>
          </div>
        )}

        {/* Grille produits */}
        {!loading && !error && products.length > 0 && (
          <>
            <p style={{
              fontSize: '12px', letterSpacing: '1px', textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.3)', marginBottom: '32px',
            }}>
              {products.length} pièce{products.length > 1 ? 's' : ''}
            </p>
            <div className="prod-grid">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const filterBtnStyle = (active) => ({
  padding: '10px 20px',
  background: active ? '#D4AF6A' : 'transparent',
  border: `1px solid ${active ? '#D4AF6A' : 'rgba(255,255,255,0.1)'}`,
  color: active ? '#0F0F0F' : 'rgba(255,255,255,0.6)',
  fontSize: '11px', letterSpacing: '1.5px', textTransform: 'uppercase',
  fontWeight: active ? '600' : '400',
  fontFamily: "'Outfit', sans-serif",
  cursor: 'pointer', transition: 'all 0.2s',
});

export default Catalogue;