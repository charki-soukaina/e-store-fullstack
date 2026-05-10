


import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import authService from '../services/authService';
import MainLayout from '../layouts/MainLayout';
import './Auth.css';

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    phone: '',
    city: '',
    country: '',
    address: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.firstName.trim()) {
      setError("Le prénom est obligatoire.");
      return;
    }

    if (!form.lastName.trim()) {
      setError("Le nom est obligatoire.");
      return;
    }

    if (!form.email.trim()) {
      setError("L'email est obligatoire.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Format d'email invalide.");
      return;
    }

    if (!form.password.trim()) {
      setError("Le mot de passe est obligatoire.");
      return;
    }

    if (form.password.length < 6) {
      setError("Minimum 6 caractères pour le mot de passe.");
      return;
    }

    if (!form.phone.trim()) {
      setError("Le téléphone est obligatoire.");
      return;
    }

    if (!form.city.trim()) {
      setError("La ville est obligatoire.");
      return;
    }

    if (!form.country.trim()) {
      setError("Le pays est obligatoire.");
      return;
    }

    if (!form.address.trim()) {
      setError("L'adresse est obligatoire.");
      return;
    }

    setLoading(true);

    try {
      await authService.register(form);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de l'inscription.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="auth-page">
        <div className="auth-left">
          <div
            className="auth-left-bg"
            style={{
      
                backgroundImage: "url('/src/assets/images/login-bg.jpeg')",
            }}
          />
          <div className="auth-left-content">
            <div className="auth-left-tag">✦ Rejoignez-nous</div>
            <h2 className="auth-left-title">
              Créez votre
              <br />
              <em>compte</em>
            </h2>
            <p className="auth-left-desc">
              Inscription rapide et gratuite. Accédez à tous nos produits et
              suivez vos commandes en temps réel.
            </p>
          </div>
        </div>

        <div className="auth-right">
          <div className="auth-box auth-box--wide">
            <div className="auth-tag">✦ Inscription</div>
            <h1 className="auth-title">Créer un compte</h1>
            <p className="auth-subtitle">
              Déjà inscrit ?{' '}
              <Link to="/login" className="auth-link">
                Se connecter
              </Link>
            </p>

            {error && <div className="error-msg">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Prénom</label>
                  <input
                    type="text"
                    name="firstName"
                    placeholder="Votre prénom"
                    value={form.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Nom</label>
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Votre nom"
                    value={form.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Adresse e-mail</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="votre@email.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Mot de passe</label>
                  <input
                    type="password"
                    name="password"
                    placeholder="••••••••"
                    value={form.password}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Téléphone</label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+212 6XX XXX XXX"
                    value={form.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Ville</label>
                  <input
                    type="text"
                    name="city"
                    placeholder="Casablanca"
                    value={form.city}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Pays</label>
                  <input
                    type="text"
                    name="country"
                    placeholder="Maroc"
                    value={form.country}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Adresse</label>
                  <input
                    type="text"
                    name="address"
                    placeholder="123 Rue Hassan II"
                    value={form.address}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn-gold auth-submit"
                disabled={loading}
              >
                {loading ? 'Inscription...' : 'Créer mon compte'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}