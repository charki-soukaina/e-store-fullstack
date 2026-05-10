import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <div className="f-logo">E<span>.</span>STORE</div>
          <p className="f-desc">
            L'art de vivre autrement. Une curation exclusive de produits pour un quotidien unique.
          </p>
        </div>
        <div>
          <div className="f-col-title">Navigation</div>
          <ul className="f-links">
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/catalogue">Collection</Link></li>
          </ul>
        </div>
        <div>
          <div className="f-col-title">Mon espace</div>
          <ul className="f-links">
            <li><Link to="/login">Connexion</Link></li>
            <li><Link to="/register">Inscription</Link></li>
            <li><Link to="/orders">Mes commandes</Link></li>
          </ul>
        </div>
        <div>
          <div className="f-col-title">Contact</div>
          <ul className="f-links">
            <li><a href="mailto:estore@hassan2.ma">estore@hassan2.ma</a></li>
            <li><span>Casablanca, Maroc</span></li>
            <li><span>Faculté Ben M'Sick</span></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2025 E.STORE — Tous droits réservés</span>
       
      </div>
    </footer>
  );
}