import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import MainLayout from '../layouts/MainLayout';
import './Auth.css';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
  e.preventDefault();
  setError('');

  // Vérifications avant envoi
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
  if (form.password.length < 4) {
    setError("Minimum 4 caractères pour le mot de passe.");
    return;
  }

  setLoading(true);
  try {
    await login(form.email, form.password);
    navigate('/');
  } catch (err) {
    setError(err.response?.data?.message || 'Email ou mot de passe incorrect.');
  } finally {
    setLoading(false);
  }
};

  return (
    <MainLayout>
      <div className="auth-page">

        <div className="auth-left">
          <div className="auth-left-bg" />
          <div className="auth-left-content">
            <div className="auth-left-tag">✦ Bienvenue</div>
            <h2 className="auth-left-title">
              Votre espace<br /><em>personnel</em>
            </h2>
            <p className="auth-left-desc">
              Accédez à votre panier, suivez vos commandes
              et gérez votre profil en toute simplicité.
            </p>
          </div>
        </div>

        <div className="auth-right">
          <div className="auth-box">
            <div className="auth-tag">✦ Connexion</div>
            <h1 className="auth-title">Se connecter</h1>
            <p className="auth-subtitle">
              Pas encore de compte ?{' '}
              <Link to="/register" className="auth-link">Créer un compte</Link>
            </p>

            {error && <div className="error-msg">{error}</div>}

            <form onSubmit={handleSubmit}>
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
              <button type="submit" className="btn-gold auth-submit" disabled={loading}>
                {loading ? 'Connexion...' : 'Se connecter'}
              </button>
            </form>
          </div>
        </div>

      </div>
    </MainLayout>
  );
}