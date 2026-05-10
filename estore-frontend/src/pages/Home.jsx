import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BadgeCheck, Truck, ShieldCheck } from "lucide-react";
import { RotateCcw, MessageCircle, Package } from "lucide-react";
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import api from '../services/api';
import { formatPrice } from '../utils/formatPrice';
import MainLayout from '../layouts/MainLayout';
import './Home.css';

const PROD_IMAGES = [
  'https://images.unsplash.com/photo-1513506003901-1e6a35f37e3c?w=600&q=85',
  'https://images.unsplash.com/photo-1618220179428-22790b461013?w=600&q=85',
  'https://images.unsplash.com/photo-1567016432779-094069958ea5?w=600&q=85',
  'https://images.unsplash.com/photo-1612196808214-b7e239e5f6b0?w=600&q=85',
];

const CAT_IMAGES = [
  '/src/assets/images/P1.jpeg',
  '/src/assets/images/P2.jpeg',
  '/src/assets/images/P3.jpeg',
  '/src/assets/images/P4.jpeg',
  '/src/assets/images/P5.jpeg',
];

const MARQUEE = [
  'Luminaires & Bougies', 'Mobilier Design', 'Textiles & Coussins',
  'Objets Décoratifs', 'Art de la Table', 'Livraison Gratuite',
];

const HOME_REVIEWS = [
  { id: 1, username: 'Sara M.', rating: 5, comment: 'La lampe suspension est magnifique ! Elle illumine parfaitement mon salon.', product: 'Lampe suspension dorée' },
  { id: 2, username: 'Karim B.', rating: 5, comment: 'Le miroir est encore plus beau en vrai. Livraison rapide et emballage soigné.', product: 'Miroir arche doré' },
  { id: 3, username: 'Nadia R.', rating: 4, comment: 'Les coussins sont super doux et les couleurs sont exactement comme sur les photos.', product: 'Coussin velours bouclé' },
];

export default function Home() {
  const { isLoggedIn } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [errorProducts, setErrorProducts] = useState('');
  const [categories, setCategories] = useState([]);
  const [errorCategories, setErrorCategories] = useState('');
  const [toast, setToast] = useState({ show: false, msg: '' });
  const [wishlist, setWishlist] = useState([]);
  const [addingId, setAddingId] = useState(null);
  const [search, setSearch] = useState('');

  const cursorRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (window.innerWidth <= 768) return;
    const move = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + 'px';
        cursorRef.current.style.top = e.clientY + 'px';
      }
      if (ringRef.current) {
        ringRef.current.style.left = e.clientX + 'px';
        ringRef.current.style.top = e.clientY + 'px';
      }
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  useEffect(() => {
    api.get('/catalog/products')
      .then(r => setProducts(r.data.slice(0, 4)))
      .catch(() => setProducts([]))
      .finally(() => setLoadingProducts(false));

    api.get('/catalog/categories')
      .then(r => setCategories(r.data.slice(0, 5)))
      .catch(() => {
        setCategories([]);
        setErrorCategories('Impossible de charger les catégories.');
      });
  }, []);

  const showToast = (msg) => {
    setToast({ show: true, msg });
    setTimeout(() => setToast({ show: false, msg: '' }), 3000);
  };

  const handleAddToCart = async (product) => {
    if (!isLoggedIn) { navigate('/login'); return; }
    try {
      setAddingId(product.id);
      await addToCart(product.id, 1);
      showToast(product.name + ' ajouté au panier');
    } catch {
      showToast('Erreur ou stock insuffisant.');
    } finally {
      setAddingId(null);
    }
  };

  const toggleWishlist = (id) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate('/catalogue?search=' + search.trim());
  };

  const renderStars = (n) => {
    let s = '';
    for (let i = 0; i < 5; i++) s += i < n ? '★' : '☆';
    return s;
  };

  const defaultCats = [
    { id: 1, name: 'Luminaires' },
    { id: 2, name: 'Mobilier' },
    { id: 3, name: 'Textiles et coussins' },
    { id: 4, name: 'Objets décoratifs' },
    { id: 5, name: 'Cuisine et art de la table' },
  ];

  const displayedCategories = defaultCats;
  const averageRating = HOME_REVIEWS.reduce((sum, r) => sum + r.rating, 0) / HOME_REVIEWS.length;

  return (
    <>
      {window.innerWidth > 768 && (
        <>
          <div className="hc-cursor" ref={cursorRef} />
          <div className="hc-ring" ref={ringRef} />
        </>
      )}
      <div className={'hc-toast' + (toast.show ? ' show' : '')}>
        <span>✦</span>
        <span>{toast.msg}</span>
      </div>

      <MainLayout>

        {/* ══ 1. HERO ══ */}
        <section className="hc-hero">
         <div className="hc-hero-left">
  <div className="hc-label-row">
    <div className="hc-label-line" />
    <span className="hc-label-text">Boutique déco maison 2025</span>
  </div>

  <h1 className="hc-hero-title">
    L'art de
    <em>décorer</em>
    votre maison
  </h1>

  <p className="hc-hero-desc">
    Découvrez notre collection exclusive de décoration intérieure.
    Des pièces soigneusement sélectionnées pour sublimer
    chaque espace de votre maison.
  </p>

  <div className="hc-hero-btns">
    <Link to="/catalogue" className="hc-btn-primary hc-btn-hero">
      Explorer le catalogue <span className="hc-btn-arrow">→</span>
    </Link>
  </div>

  <div className="hc-hero-features">
  <div className="hc-feature-item">
    <div className="hc-feature-icon">
      <BadgeCheck size={34} strokeWidth={1.8} />
    </div>
    <div className="hc-feature-title">Pièces uniques</div>
    <div className="hc-feature-text">Sélectionnées avec soin</div>
  </div>

  <div className="hc-feature-item">
    <div className="hc-feature-icon">
      <Truck size={34} strokeWidth={1.8} />
    </div>
    <div className="hc-feature-title">Livraison rapide</div>
    <div className="hc-feature-text">Offerte dès 100€</div>
  </div>

  <div className="hc-feature-item">
    <div className="hc-feature-icon">
      <ShieldCheck size={34} strokeWidth={1.8} />
    </div>
    <div className="hc-feature-title">Paiement sécurisé</div>
    <div className="hc-feature-text">Transactions protégées</div>
  </div>
</div>

  <div className="hc-collection-card">
    <div className="hc-collection-image">
      <img src="/src/assets/images/hero-pic.jpeg" alt="Nouvelle collection déco" />
    </div>

    <div className="hc-collection-content">
      <div className="hc-collection-tag">Nouvelle collection</div>
      <h3 className="hc-collection-title-card">
        Élégance &<br />Authenticité
      </h3>
      <Link to="/catalogue" className="hc-collection-link">
        Découvrir maintenant <span>→</span>
      </Link>
    </div>
  </div>
</div>

          <div className="hc-hero-right">
            <img src="/src/assets/images/hero.jpeg" alt="Décoration maison" />
            <div className="hc-hero-grad" />
          </div>
          <div className="hc-scroll-ind" />
        </section>

        {/* ══ 2. MARQUEE ══ */}
        <div className="hc-marquee">
          <div className="hc-marquee-track">
            {[...MARQUEE, ...MARQUEE].map((item, i) => (
              <span key={i} className="hc-marquee-item">
                {item} <span className="hc-marquee-dot" />
              </span>
            ))}
          </div>
        </div>

        {/* ══ 3. RECHERCHE ══ */}
        <div className="hc-search-section">
          <div className="hc-search-inner">
            <div className="hc-search-tag">✦ Trouvez votre pièce idéale</div>
            <h2 className="hc-search-title">Rechercher un produit</h2>
            <form className="hc-search-form" onSubmit={handleSearch}>
              <input
                className="hc-search-input"
                type="text"
                placeholder="Ex: lampe, vase, miroir, coussin..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              <button className="hc-search-btn" type="submit">Rechercher</button>
            </form>
            <div className="hc-search-suggestions">
              <span className="hc-sugg-label">Populaires :</span>
              {['Luminaires', 'Miroirs', 'Vases', 'Coussins', 'Tapis'].map(s => (
                <button key={s} className="hc-sugg-tag"
                  onClick={() => navigate('/catalogue?search=' + s)}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ══ 4. CATEGORIES ══ */}
        <section className="hc-cats">
         <div className="hc-section-head hc-section-head-center">
  <div className="hc-collection-head">
    <div className="hc-section-tag">✦ NOS UNIVERS</div>

    <div className="hc-collection-subtitle">COLLECTION</div>

    <div className="hc-collection-divider">
      <span></span>
    </div>

    <h2 className="hc-collection-title">
      EXPLORE <span>COLLECTION</span>
    </h2>

    <div className="hc-collection-divider">
      <span></span>
    </div>

    <p className="hc-collection-desc">
      Découvrez des pièces uniques, pensées pour sublimer
      chaque moment et révéler votre style avec élégance.
    </p>
  </div>
</div>
          {errorCategories && <p className="hc-error-msg">{errorCategories}</p>}

          <div className="hc-cat-grid">
            {displayedCategories.map((cat, i) => (
              <div
                key={cat.id}
                className={'hc-cat-card' + (i === 0 ? ' large' : '')}
                onClick={() => navigate('/catalogue?category=' + cat.id)}
              >
                <img
                  src={CAT_IMAGES[i % CAT_IMAGES.length]}
                  alt={cat.name}
                />
                <div className="hc-cat-body">
                  <div className="hc-cat-name">{cat.name}</div>
                  <div className="hc-cat-sub">Voir les produits →</div>
                </div>
              </div>
            ))}
          </div>

          <div className="hc-cats-more">
            <Link to="/catalogue" className="hc-btn-outline-gold">
              Voir toutes les collections
            </Link>
          </div>
        </section>

        {/* ══ 5. PRODUITS ══ */}
        <section className="hc-prods">
         <div className="hc-section-head hc-section-head-center">

  <div className="hc-collection-head">

    <div className="hc-section-tag">✦ SÉLECTION DU MOMENT</div>

    <h2 className="hc-collection-title">
      PIÈCES <span>PHARES</span>
    </h2>

  </div>

</div>

<div className="hc-prods-link-center">
 
</div>
          {errorProducts && <p className="hc-error-msg">{errorProducts}</p>}
          {loadingProducts ? (
            <div className="hc-prod-grid">
              {[0, 1, 2, 3].map(i => (
                <div key={i} className="hc-prod-card hc-skeleton">
                  <div className="hc-skel-img" />
                  <div className="hc-skel-body">
                    <div className="hc-skel-line short" />
                    <div className="hc-skel-line" />
                    <div className="hc-skel-line medium" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="hc-prod-grid">
              {products.map((p, i) => (
                <div key={p.id} className="hc-prod-card">
                  <div className="hc-prod-img">
                    <img
                      src={p.imageUrl ? p.imageUrl : PROD_IMAGES[i % PROD_IMAGES.length]}
                      alt={p.name}
                      onError={(e) => { e.target.src = PROD_IMAGES[i % PROD_IMAGES.length]; }}
                    />
                    {i === 0 && <div className="hc-tags"><span className="hc-tag new">Nouveau</span></div>}
                    {i === 1 && <div className="hc-tags"><span className="hc-tag hot">Populaire</span></div>}
                    {i === 3 && <div className="hc-tags"><span className="hc-tag new">Exclusif</span></div>}
                    <button
                      className={'hc-wish' + (wishlist.includes(p.id) ? ' on' : '')}
                      onClick={e => { e.stopPropagation(); toggleWishlist(p.id); }}
                    >
                      {wishlist.includes(p.id) ? '♥' : '♡'}
                    </button>
                    <div className="hc-prod-ov">
                      <button className="hc-ov-cart"
                        onClick={() => handleAddToCart(p)}
                        disabled={addingId === p.id}>
                        {addingId === p.id ? 'Ajout...' : 'Ajouter au panier'}
                      </button>
                      <button className="hc-ov-detail"
                        onClick={() => navigate('/product/' + p.id)}>
                        Voir le détail
                      </button>
                    </div>
                  </div>
                  <div className="hc-prod-body">
                    <div className="hc-prod-row">
                      <span className="hc-prod-cat">✦ {p.categoryName || 'Collection'}</span>
                      <span className="hc-prod-stars">★★★★★</span>
                    </div>
                    <div className="hc-prod-name">{p.name}</div>
                    <div className="hc-prod-desc">
                      {p.description
                        ? p.description.slice(0, 60) + (p.description.length > 60 ? '...' : '')
                        : 'Pièce décorative soigneusement sélectionnée'}
                    </div>
                    <div className="hc-prod-foot">
                      <span className="hc-prod-price">{formatPrice(p.price)}</span>
                      <span className={'hc-prod-stock ' + (p.stock && p.stock > 0 ? 'ok' : 'no')}>
                        {p.stock && p.stock > 0 ? '● En stock' : '● Rupture'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className="hc-prods-more">
            <Link to="/catalogue" className="hc-btn-outline-gold">Voir tous les produits</Link>
          </div>
        </section>

        {/* ══ 6. ABOUT ══ */}
        <section className="hc-about">
          <div className="hc-about-imgs">
            <img className="hc-about-img1"
              src="/src/assets/images/about1.jpeg"
              alt="Intérieur" />
            <img className="hc-about-img2"
              src="/src/assets/images/about2.jpeg"
              alt="Décoration maison" />
            <div className="hc-about-badge">
              <div className="hc-about-badge-num">5+</div>
              <div className="hc-about-badge-txt">ans d'expérience</div>
            </div>
          </div>
          <div className="hc-about-right">
            <div className="hc-section-tag">✦ Qui sommes-nous</div>
            <h2 className="hc-section-title">La décoration,<br /><em>notre passion</em></h2>
            <p className="hc-about-desc">
              E.Store est né d'une passion pour la décoration intérieure. Nous
              sélectionnons chaque pièce avec soin pour vous offrir ce qu'il y a de mieux.
            </p>
            <p className="hc-about-desc">
              Notre mission est de rendre votre intérieur unique, en vous proposant
              des produits de qualité à des prix accessibles.
            </p>
           <div className="hc-about-features">
  <div className="hc-about-feature">
    <span className="hc-about-icon">
      <BadgeCheck size={28} strokeWidth={1.8} />
    </span>
    <div>
      <h4>Design curé</h4>
      <p>Chaque produit sélectionné par nos experts</p>
    </div>
  </div>

  <div className="hc-about-feature">
    <span className="hc-about-icon">
      <ShieldCheck size={28} strokeWidth={1.8} />
    </span>
    <div>
      <h4>Qualité garantie</h4>
      <p>Matériaux durables et finitions soignées</p>
    </div>
  </div>

  <div className="hc-about-feature">
    <span className="hc-about-icon">
      <Truck size={28} strokeWidth={1.8} />
    </span>
    <div>
      <h4>Livraison rapide</h4>
      <p>Livraison gratuite partout au Maroc</p>
    </div>
  </div>
</div>
            <Link to="/catalogue" className="hc-btn-primary hc-about-btn">
              Découvrir nos produits
            </Link>
          </div>
        </section>

        {/* ══ 7. CONFIANCE ══ */}
     <div className="hc-trust">
  <div className="hc-trust-item">
    <div className="hc-trust-icon">
      <Truck size={26} strokeWidth={1.5} />
    </div>
    <div className="hc-trust-title">Livraison gratuite</div>
    <div className="hc-trust-desc">Partout au Maroc</div>
  </div>

  <div className="hc-trust-sep" />

  <div className="hc-trust-item">
    <div className="hc-trust-icon">
      <ShieldCheck size={26} strokeWidth={1.5} />
    </div>
    <div className="hc-trust-title">Paiement sécurisé</div>
    <div className="hc-trust-desc">100% sécurisé</div>
  </div>

  <div className="hc-trust-sep" />

  <div className="hc-trust-item">
    <div className="hc-trust-icon">
      <RotateCcw size={26} strokeWidth={1.5} />
    </div>
    <div className="hc-trust-title">Retour facile</div>
    <div className="hc-trust-desc">Sous 30 jours</div>
  </div>

  <div className="hc-trust-sep" />

  <div className="hc-trust-item">
    <div className="hc-trust-icon">
      <MessageCircle size={26} strokeWidth={1.5} />
    </div>
    <div className="hc-trust-title">Support client</div>
    <div className="hc-trust-desc">7j/7 disponible</div>
  </div>

  <div className="hc-trust-sep" />

  <div className="hc-trust-item">
    <div className="hc-trust-icon">
      <Package size={26} strokeWidth={1.5} />
    </div>
    <div className="hc-trust-title">Stock temps réel</div>
    <div className="hc-trust-desc">Disponibilité garantie</div>
  </div>
</div>


        {/* ══ 8. AVIS ══ */}
        <section className="hc-reviews">
          <div className="hc-reviews-head">
            <div className="hc-section-tag">✦ Ce que disent nos clients</div>
            <h2 className="hc-section-title">Avis <em>vérifiés</em></h2>
            <div className="hc-reviews-avg">
              <div className="hc-reviews-stars">★★★★★</div>
              <div className="hc-reviews-score">{averageRating.toFixed(1)} / 5</div>
              <div className="hc-reviews-count">Basé sur {HOME_REVIEWS.length} avis</div>
            </div>
          </div>
          <div className="hc-reviews-grid">
            {HOME_REVIEWS.map(r => (
              <div key={r.id} className="hc-review-card">
                <div className="hc-review-top">
                  <div className="hc-review-avatar">{r.username.charAt(0)}</div>
                  <div>
                    <div className="hc-review-name">{r.username}</div>
                    <div className="hc-review-product">Acheté : {r.product}</div>
                  </div>
                  <div className="hc-review-stars">{renderStars(r.rating)}</div>
                </div>
                <p className="hc-review-comment">{r.comment}</p>
                <div className="hc-review-verified">✓ Achat vérifié</div>
              </div>
            ))}
          </div>
        </section>

        {/* ══ 9. CTA ══ */}
        <section className="hc-cta">
          <div className="hc-cta-bg" />
          <div className="hc-cta-overlay" />
          <div className="hc-cta-inner">
            <div className="hc-section-tag">✦ Rejoignez-nous</div>
            <h2 className="hc-cta-title">Votre intérieur,<br /><em>votre style</em></h2>
            <p className="hc-cta-desc">
              Créez votre compte gratuitement. Parcourez notre catalogue,
              ajoutez vos coups de coeur et commandez en quelques clics.
            </p>
            <div className="hc-cta-btns">
              {isLoggedIn ? (
                <Link to="/catalogue" className="hc-btn-primary">Découvrir le catalogue</Link>
              ) : (
                <>
                  <Link to="/register" className="hc-btn-primary">Créer mon compte</Link>
                  <Link to="/catalogue" className="hc-btn-outline">Explorer</Link>
                </>
              )}
            </div>
          </div>
        </section>

      </MainLayout>
    </>
  );
}