import { useState } from 'react';

// =============================================
// StarRating — Composant étoiles
// 2 modes :
//   - readOnly=true  : affiche la note (dans ReviewCard)
//   - readOnly=false : permet de choisir une note (formulaire avis)
// Props :
//   - rating   : note actuelle (1-5)
//   - onChange : fonction appelée quand on choisit une étoile
//   - readOnly : boolean (défaut false)
//   - size     : 'sm' | 'md' | 'lg' (défaut 'md')
// =============================================

const StarRating = ({ rating = 0, onChange, readOnly = false, size = 'md' }) => {
  const [hovered, setHovered] = useState(0);

  const sizes = {
    sm: '14px',
    md: '18px',
    lg: '24px',
  };

  const starStyle = {
    fontSize: sizes[size],
    cursor: readOnly ? 'default' : 'pointer',
    transition: 'color 0.15s ease, transform 0.15s ease',
    display: 'inline-block',
  };

  return (
    <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
      {[1, 2, 3, 4, 5].map((star) => {
        const isFilled = readOnly
          ? star <= Math.round(rating)
          : star <= (hovered || rating);

        return (
          <span
            key={star}
            style={{
              ...starStyle,
              color: isFilled ? 'var(--gold)' : 'rgba(255,255,255,0.2)',
              transform: !readOnly && hovered >= star ? 'scale(1.2)' : 'scale(1)',
            }}
            onClick={() => !readOnly && onChange && onChange(star)}
            onMouseEnter={() => !readOnly && setHovered(star)}
            onMouseLeave={() => !readOnly && setHovered(0)}
          >
            ★
          </span>
        );
      })}

      {/* Affiche la note numérique si readOnly */}
      {readOnly && rating > 0 && (
        <span style={{
          fontSize: sizes[size] === '14px' ? '11px' : '13px',
          color: 'rgba(255,255,255,0.4)',
          marginLeft: '6px',
          fontFamily: "'Outfit', sans-serif",
        }}>
          {Number(rating).toFixed(1)}
        </span>
      )}
    </div>
  );
};

export default StarRating;