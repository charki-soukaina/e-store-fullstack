import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

// =============================================
// Profile.jsx — Page profil utilisateur
// Page protégée : nécessite connexion
// Fonctionnalités :
//   - Afficher les infos du compte (User + Profile)
//   - Modifier les infos personnelles
//   Endpoints Spring Boot :
//     GET  /api/users/{id}/profile
//     PUT  /api/users/{id}/profile
// =============================================

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Onglet actif : 'info' | 'security'
  const [activeTab, setActiveTab] = useState('info');

  // Données du formulaire profil
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: '',
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // ── Charger le profil depuis le backend ─────────────────────
  useEffect(() => {
    if (!user?.id) { navigate('/login'); return; }

    api.get(`/users/${user.id}/profile`)
      .then((res) => {
       const data = res.data;

setForm({
  firstName: data.firstName || '',
  lastName:  data.lastName  || '',
  email:     data.email     || '',
  phone:     data.phone     || '',
  address:   data.address   || '',
  city:      data.city      || '',
  country:   data.country   || '',
});
      })
      .catch(() => {
        // Si pas de route /users/{id}/profile, charger depuis user local
        setForm({
          firstName: user.firstName || '',
          lastName:  user.lastName  || '',
          email:     user.email     || '',
          phone:     '',
          address:   '',
          city:      '',
          country:   '',
        });
      })
      .finally(() => setLoading(false));
  }, [user, navigate]);

  // ── Mettre à jour le profil ──────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSuccessMsg('');
    setErrorMsg('');

    try {
      await api.put(`/users/${user.id}/profile`, form);
      setSuccessMsg('Profil mis à jour avec succès.');
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch {
      setErrorMsg('Erreur lors de la mise à jour. Réessayez.');
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  // Initiales pour l'avatar
  const initials = `${form.firstName?.[0] || ''}${form.lastName?.[0] || ''}`.toUpperCase() || '?';

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh', background: 'var(--dark)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <div style={{
          width: '48px', height: '48px',
          border: '2px solid rgba(212,175,106,0.2)',
          borderTopColor: 'var(--gold)', borderRadius: '50%',
          animation: 'spin 0.8s linear infinite',
        }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--dark)', paddingTop: '100px' }}>

      {/* ── En-tête ─────────────────────────────────────────── */}
      <div style={{ padding: '60px 56px 48px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
          <div style={{ width: '40px', height: '1px', background: 'var(--gold)' }} />
          <span style={{ fontSize: '11px', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--gold)' }}>
            Mon espace
          </span>
        </div>
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '52px', fontWeight: '400', color: 'var(--white)',
        }}>
          Mon <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>profil</em>
        </h1>
      </div>

      <div style={{ padding: '0 56px 100px', display: 'grid', gridTemplateColumns: '280px 1fr', gap: '40px', alignItems: 'start' }}>

        {/* ── Sidebar gauche ───────────────────────────────── */}
        <div>
          {/* Avatar */}
          <div style={{
            background: 'var(--dark2)', border: '1px solid rgba(255,255,255,0.06)',
            padding: '32px', textAlign: 'center', marginBottom: '16px',
          }}>
            <div style={{
              width: '80px', height: '80px', margin: '0 auto 16px',
              background: 'rgba(212,175,106,0.12)',
              border: '1px solid rgba(212,175,106,0.4)',
              borderRadius: '50%', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              fontSize: '24px', fontWeight: '600', color: 'var(--gold)',
              fontFamily: "'Outfit', sans-serif",
            }}>
              {initials}
            </div>
            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '18px', color: 'var(--white)', marginBottom: '4px',
            }}>
              {form.firstName} {form.lastName}
            </div>
            <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.5px' }}>
              {form.email}
            </div>
          </div>

          {/* Navigation onglets */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {[
              { key: 'info',     label: 'Informations personnelles', icon: '✦' },
              { key: 'security', label: 'Sécurité',                 icon: '◈' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '12px',
                  padding: '14px 20px',
                  background: activeTab === tab.key ? 'rgba(212,175,106,0.1)' : 'transparent',
                  border: `1px solid ${activeTab === tab.key ? 'rgba(212,175,106,0.3)' : 'rgba(255,255,255,0.06)'}`,
                  color: activeTab === tab.key ? 'var(--gold)' : 'rgba(255,255,255,0.5)',
                  fontSize: '12px', letterSpacing: '1px', textTransform: 'uppercase',
                  fontFamily: "'Outfit', sans-serif", cursor: 'pointer',
                  textAlign: 'left', transition: 'all 0.2s',
                }}
              >
                <span>{tab.icon}</span>
                {tab.label}
              </button>
            ))}

            {/* Bouton déconnexion */}
            <button
              onClick={() => { logout(); navigate('/'); }}
              style={{
                display: 'flex', alignItems: 'center', gap: '12px',
                padding: '14px 20px',
                background: 'transparent',
                border: '1px solid rgba(224,82,82,0.2)',
                color: 'rgba(224,82,82,0.7)',
                fontSize: '12px', letterSpacing: '1px', textTransform: 'uppercase',
                fontFamily: "'Outfit', sans-serif", cursor: 'pointer',
                textAlign: 'left', transition: 'all 0.2s', marginTop: '8px',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(224,82,82,0.08)'; e.currentTarget.style.color = 'var(--red)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(224,82,82,0.7)'; }}
            >
              <span>⊗</span>
              Se déconnecter
            </button>
          </div>
        </div>

        {/* ── Contenu principal ────────────────────────────── */}
        <div>

          {/* ── Onglet : Informations personnelles ─────────── */}
          {activeTab === 'info' && (
            <div style={{
              background: 'var(--dark2)', border: '1px solid rgba(255,255,255,0.06)',
              padding: '40px',
            }}>
              <h2 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '24px', color: 'var(--white)', marginBottom: '8px',
              }}>
                Informations personnelles
              </h2>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.35)', marginBottom: '36px', lineHeight: '1.6' }}>
                Ces informations seront utilisées pour la gestion de vos commandes et votre profil.
              </p>

              <form onSubmit={handleSubmit}>

                {/* Ligne 1 : Prénom + Nom */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                  <div>
                    <label style={labelStyle}>Prénom</label>
                    <input
                      type="text" name="firstName" value={form.firstName}
                      onChange={handleChange}
                      style={inputStyle}
                      onFocus={e => e.target.style.borderColor = 'rgba(212,175,106,0.5)'}
                      onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Nom</label>
                    <input
                      type="text" name="lastName" value={form.lastName}
                      onChange={handleChange}
                      style={inputStyle}
                      onFocus={e => e.target.style.borderColor = 'rgba(212,175,106,0.5)'}
                      onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                    />
                  </div>
                </div>

                {/* Email */}
                <div style={{ marginBottom: '20px' }}>
                  <label style={labelStyle}>Adresse e-mail</label>
                  <input
                    type="email" name="email" value={form.email}
                    onChange={handleChange}
                    style={{ ...inputStyle, color: 'rgba(255,255,255,0.5)', cursor: 'not-allowed' }}
                    readOnly
                    title="L'email ne peut pas être modifié"
                  />
                  <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.25)', marginTop: '6px', display: 'block' }}>
                    L'adresse e-mail ne peut pas être modifiée.
                  </span>
                </div>

                {/* Téléphone */}
                <div style={{ marginBottom: '20px' }}>
                  <label style={labelStyle}>Téléphone</label>
                  <input
                    type="tel" name="phone" value={form.phone}
                    onChange={handleChange}
                    placeholder="+212 6XX XXX XXX"
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = 'rgba(212,175,106,0.5)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  />
                </div>

                {/* Séparateur */}
                <div style={{ height: '1px', background: 'rgba(255,255,255,0.06)', margin: '28px 0', position: 'relative' }}>
                  <span style={{
                    position: 'absolute', top: '-9px', left: '0',
                    fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.25)', background: 'var(--dark2)', paddingRight: '12px',
                  }}>
                    Adresse de livraison
                  </span>
                </div>

                {/* Adresse */}
                <div style={{ marginBottom: '20px' }}>
                  <label style={labelStyle}>Adresse</label>
                  <input
                    type="text" name="address" value={form.address}
                    onChange={handleChange}
                    placeholder="Numéro et nom de rue"
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = 'rgba(212,175,106,0.5)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  />
                </div>

                {/* Ville + Pays */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '36px' }}>
                  <div>
                    <label style={labelStyle}>Ville</label>
                    <input
                      type="text" name="city" value={form.city}
                      onChange={handleChange}
                      placeholder="Casablanca"
                      style={inputStyle}
                      onFocus={e => e.target.style.borderColor = 'rgba(212,175,106,0.5)'}
                      onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Pays</label>
                    <input
                      type="text" name="country" value={form.country}
                      onChange={handleChange}
                      placeholder="Maroc"
                      style={inputStyle}
                      onFocus={e => e.target.style.borderColor = 'rgba(212,175,106,0.5)'}
                      onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                    />
                  </div>
                </div>

                {/* Messages feedback */}
                {successMsg && (
                  <div style={{
                    background: 'rgba(76,175,125,0.08)', border: '1px solid rgba(76,175,125,0.3)',
                    padding: '14px 20px', color: 'var(--green)',
                    fontSize: '13px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px',
                  }}>
                    ✓ {successMsg}
                  </div>
                )}
                {errorMsg && (
                  <div style={{
                    background: 'rgba(224,82,82,0.08)', border: '1px solid rgba(224,82,82,0.2)',
                    padding: '14px 20px', color: 'var(--red)',
                    fontSize: '13px', marginBottom: '20px',
                  }}>
                    {errorMsg}
                  </div>
                )}

                {/* Bouton sauvegarder */}
                <button
                  type="submit"
                  disabled={saving}
                  style={{
                    padding: '16px 40px',
                    background: saving ? 'rgba(212,175,106,0.5)' : 'var(--gold)',
                    border: 'none', color: 'var(--dark)',
                    fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase',
                    fontWeight: '600', fontFamily: "'Outfit', sans-serif",
                    cursor: saving ? 'not-allowed' : 'pointer',
                    transition: 'background 0.2s',
                  }}
                >
                  {saving ? 'Enregistrement...' : 'Sauvegarder les modifications'}
                </button>
              </form>
            </div>
          )}

          {/* ── Onglet : Sécurité ───────────────────────────── */}
          {activeTab === 'security' && (
            <div style={{
              background: 'var(--dark2)', border: '1px solid rgba(255,255,255,0.06)',
              padding: '40px',
            }}>
              <h2 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '24px', color: 'var(--white)', marginBottom: '8px',
              }}>
                Sécurité du compte
              </h2>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.35)', marginBottom: '36px' }}>
                Gérez la sécurité de votre compte.
              </p>

              {/* Info email */}
              <div style={{
                padding: '20px 24px', marginBottom: '16px',
                background: 'rgba(212,175,106,0.05)', border: '1px solid rgba(212,175,106,0.15)',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              }}>
                <div>
                  <div style={labelStyle}>Adresse e-mail</div>
                  <div style={{ fontSize: '15px', color: 'rgba(255,255,255,0.7)' }}>{form.email}</div>
                </div>
                <span style={{ fontSize: '11px', color: 'var(--gold)', letterSpacing: '1px' }}>✓ Vérifié</span>
              </div>

              {/* Lien vers commandes */}
              <div style={{ marginTop: '32px' }}>
                <button
                  onClick={() => navigate('/orders')}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '12px',
                    padding: '16px 24px', width: '100%',
                    background: 'transparent',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: 'rgba(255,255,255,0.6)',
                    fontSize: '13px', fontFamily: "'Outfit', sans-serif",
                    cursor: 'pointer', transition: 'all 0.2s', textAlign: 'left',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(212,175,106,0.3)'; e.currentTarget.style.color = 'var(--gold)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; }}
                >
                  <span style={{ fontSize: '16px' }}>→</span>
                  Consulter mon historique de commandes
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

// Styles réutilisables
const labelStyle = {
  display: 'block',
  fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase',
  color: 'rgba(255,255,255,0.35)', marginBottom: '10px',
  fontFamily: "'Outfit', sans-serif",
};

const inputStyle = {
  width: '100%',
  background: 'rgba(255,255,255,0.03)',
  border: '1px solid rgba(255,255,255,0.1)',
  color: 'var(--white)',
  padding: '14px 16px',
  fontSize: '14px',
  fontFamily: "'Outfit', sans-serif",
  outline: 'none',
  transition: 'border-color 0.2s',
};

export default Profile;