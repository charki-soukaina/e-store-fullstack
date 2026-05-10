import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

// =============================================
// NotFound.jsx — Page 404
// Affichée quand une route n'existe pas
// =============================================

const NotFound = () => {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--dark)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '120px 24px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          fontFamily: "'Playfair Display', serif",
          fontSize: '400px',
          fontWeight: '700',
          color: 'rgba(212,175,106,0.03)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
          userSelect: 'none',
          letterSpacing: '-20px',
        }}
      >
        404
      </div>

      <div
        style={{
          position: 'relative',
          textAlign: 'center',
          maxWidth: '520px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(24px)',
          transition: 'all 0.6s ease',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            marginBottom: '32px',
          }}
        >
          <div style={{ width: '40px', height: '1px', background: 'rgba(212,175,106,0.4)' }} />
          <span
            style={{
              fontSize: '11px',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              color: 'var(--gold)',
            }}
          >
            Erreur 404
          </span>
          <div style={{ width: '40px', height: '1px', background: 'rgba(212,175,106,0.4)' }} />
        </div>

        <h1
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '52px',
            fontWeight: '400',
            color: 'var(--white)',
            marginBottom: '20px',
            lineHeight: '1.1',
          }}
        >
          Page <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>introuvable</em>
        </h1>

        <p
          style={{
            fontSize: '16px',
            color: 'rgba(255,255,255,0.45)',
            lineHeight: '1.8',
            fontWeight: '300',
            marginBottom: '48px',
          }}
        >
          La page que vous recherchez n'existe pas ou a été déplacée.
          <br />
          Retournez à l'accueil pour continuer votre navigation.
        </p>

        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <button
            onClick={() => navigate('/')}
            style={{
              padding: '16px 36px',
              background: 'var(--gold)',
              border: 'none',
              color: 'var(--dark)',
              fontSize: '12px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              fontWeight: '600',
              fontFamily: "'Outfit', sans-serif",
              cursor: 'pointer',
              transition: 'background 0.2s',
            }}
            onMouseEnter={(e) => (e.target.style.background = '#E8C97A')}
            onMouseLeave={(e) => (e.target.style.background = 'var(--gold)')}
          >
            Retour à l'accueil
          </button>

          <button
            onClick={() => navigate('/catalogue')}
            style={{
              padding: '16px 36px',
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.15)',
              color: 'rgba(255,255,255,0.55)',
              fontSize: '12px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              fontFamily: "'Outfit', sans-serif",
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.target.style.borderColor = 'var(--gold)';
              e.target.style.color = 'var(--gold)';
            }}
            onMouseLeave={(e) => {
              e.target.style.borderColor = 'rgba(255,255,255,0.15)';
              e.target.style.color = 'rgba(255,255,255,0.55)';
            }}
          >
            Voir la collection
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;