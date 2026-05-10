import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Navbar.css';

export default function Navbar() {
  const { isLoggedIn, user, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <nav className={'navbar' + (scrolled ? ' navbar--scrolled' : '')}>

        {/* LOGO */}
        <Link to="/" className="navbar__logo">
          E<span>.</span>STORE
        </Link>

        {/* LIENS DESKTOP */}
        <ul className="navbar__links">
          <li>
            <Link to="/" className={'navbar__link' + (isActive('/') ? ' active' : '')}>
              Accueil
            </Link>
          </li>
          <li>
            <Link to="/catalogue" className={'navbar__link' + (isActive('/catalogue') ? ' active' : '')}>
              Catalogue
            </Link>
          </li>
          <li>
            <Link to="/orders" className={'navbar__link' + (isActive('/orders') ? ' active' : '')}>
              Commandes
            </Link>

          </li>
       
            
              <li>
  <Link to="/about" className={'navbar__link' + (isActive('/about') ? ' active' : '')}>
    À propos
  </Link>
</li>
             
        
        </ul>

        {/* ACTIONS DESKTOP */}
        <div className="navbar__actions">

          {/* Icone panier */}
          <Link to="/cart" className="navbar__cart-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            {itemCount > 0 && (
              <span className="navbar__cart-badge">{itemCount}</span>
            )}
          </Link>

          {isLoggedIn ? (
            <div className="navbar__user">
              <div className="navbar__avatar">
                {user?.email?.charAt(0).toUpperCase()}
              </div>
              <div className="navbar__dropdown">
                <div className="navbar__dropdown-email">{user?.email}</div>
                {/* <Link to={'/profile' + user?.id} className="navbar__dropdown-item">
                  👤 Mon profil
                </Link> */}
                <Link to="/profile" className="navbar__dropdown-item">
                  👤 Mon profil
                </Link>
                <Link to="/orders" className="navbar__dropdown-item">
                  📦 Mes commandes
                </Link>
                <Link to="/cart" className="navbar__dropdown-item">
                  🛒 Mon panier
                </Link>
                <button className="navbar__dropdown-logout" onClick={handleLogout}>
                  🚪 Déconnexion
                </button>
              </div>
            </div>
          ) : (
            <div className="navbar__auth">
              <Link to="/login" className="navbar__login">Connexion</Link>
              <Link to="/register" className="navbar__register">S'inscrire</Link>
            </div>
          )}

          {/* Hamburger mobile */}
          <button
            className={'navbar__hamburger' + (menuOpen ? ' open' : '')}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span /><span /><span />
          </button>

        </div>
      </nav>

      {/* MENU MOBILE */}
      <div className={'navbar__mobile' + (menuOpen ? ' open' : '')}>
        <div className="navbar__mobile-logo">E<span>.</span>STORE</div>

        <Link to="/" className="navbar__mobile-link">Accueil</Link>
        <Link to="/catalogue" className="navbar__mobile-link">Catalogue</Link>
         <Link to="/About" className="navbar__mobile-link">A propos</Link>
        <Link to="/cart" className="navbar__mobile-link">
          Panier
          {itemCount > 0 && (
            <span className="navbar__mobile-badge">{itemCount}</span>
          )}
        </Link>

        {isLoggedIn ? (
          <>
            <Link to="/orders" className="navbar__mobile-link">Mes commandes</Link>

            {/* <Link to={'/profile/' + user?.id} className="navbar__mobile-link">Mon profil</Link> */}
            <Link to="/profile" className="navbar__mobile-link">Mon profil</Link>
            <button className="navbar__mobile-logout" onClick={handleLogout}>
              Déconnexion
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="navbar__mobile-link">Connexion</Link>
            <Link to="/register" className="navbar__mobile-link navbar__mobile-register">
              S'inscrire
            </Link>
          </>
        )}
      </div>

      {menuOpen && (
        <div className="navbar__overlay" onClick={() => setMenuOpen(false)} />
      )}
    </>
  );
}