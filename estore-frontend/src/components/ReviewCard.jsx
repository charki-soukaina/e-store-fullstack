// import StarRating from './StarRating';

// // =============================================
// // ReviewCard — Affiche un avis client (MongoDB)
// // Props :
// //   - review.authorName  : nom de l'auteur
// //   - review.rating      : note (1-5)
// //   - review.comment     : texte de l'avis
// //   - review.createdAt   : date (ISO string)
// // =============================================

// const ReviewCard = ({ review }) => {
//   // Formater la date
//   const formatDate = (dateStr) => {
//     if (!dateStr) return '';
//     return new Date(dateStr).toLocaleDateString('fr-FR', {
//       year: 'numeric',
//       month: 'long',
//       day: 'numeric',
//     });
//   };

//   // Initiales de l'auteur pour l'avatar
//   const initials = review.authorName
//     ? review.authorName.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
//     : '??';

//   return (
//     <div style={{
//       background: 'var(--dark3)',
//       border: '1px solid rgba(255,255,255,0.06)',
//       padding: '24px',
//       transition: 'border-color 0.3s',
//     }}
//     onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(212,175,106,0.2)'}
//     onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'}
//     >
//       {/* En-tête : avatar + nom + date */}
//       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
//         <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
//           {/* Avatar avec initiales */}
//           <div style={{
//             width: '40px', height: '40px',
//             background: 'rgba(212,175,106,0.15)',
//             border: '1px solid rgba(212,175,106,0.3)',
//             borderRadius: '50%',
//             display: 'flex', alignItems: 'center', justifyContent: 'center',
//             fontSize: '13px', fontWeight: '600',
//             color: 'var(--gold)',
//             fontFamily: "'Outfit', sans-serif",
//             flexShrink: 0,
//           }}>
//             {initials}
//           </div>
//           <div>
//             <div style={{
//               fontFamily: "'Playfair Display', serif",
//               fontSize: '15px',
//               color: 'var(--white)',
//               marginBottom: '4px',
//             }}>
//               {review.authorName}
//             </div>
//             <StarRating rating={review.rating} readOnly size="sm" />
//           </div>
//         </div>

//         {/* Date */}
//         <span style={{
//           fontSize: '11px',
//           color: 'rgba(255,255,255,0.3)',
//           letterSpacing: '1px',
//           fontFamily: "'Outfit', sans-serif",
//           marginTop: '4px',
//         }}>
//           {formatDate(review.createdAt)}
//         </span>
//       </div>

//       {/* Commentaire */}
//       <p style={{
//         fontSize: '14px',
//         color: 'rgba(255,255,255,0.65)',
//         lineHeight: '1.7',
//         fontWeight: '300',
//         fontFamily: "'Outfit', sans-serif",
//         margin: 0,
//       }}>
//         {review.comment}
//       </p>
//     </div>
//   );
// };

// export default ReviewCard;





import StarRating from './StarRating';

// =============================================
// ReviewCard — Affiche un avis client (MongoDB)
// Compatible avec le backend qui retourne :
//   review.username   (champ principal)
//   review.authorName (champ alternatif)
// =============================================

const ReviewCard = ({ review }) => {

  // Nom affiché — cherche dans tous les champs possibles
  const displayName =
    review?.username ||
    review?.authorName ||
    'Anonyme';

  // Initiales pour l'avatar
  const initials = displayName
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  // Formater la date
  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('fr-FR', {
      year: 'numeric', month: 'long', day: 'numeric',
    });
  };

  return (
    <div style={{
      background: '#1A1A1A',
      border: '1px solid rgba(255,255,255,0.07)',
      padding: '24px',
      borderRadius: '2px',
      transition: 'border-color 0.3s',
    }}
    onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(212,175,106,0.25)'}
    onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'}
    >
      {/* En-tête : avatar + nom + date */}
      <div style={{
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'flex-start', marginBottom: '16px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>

          {/* Avatar initiales */}
          <div style={{
            width: '42px', height: '42px',
            background: 'rgba(212,175,106,0.12)',
            border: '1px solid rgba(212,175,106,0.35)',
            borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '13px', fontWeight: '600',
            color: '#D4AF6A', fontFamily: "'Outfit', sans-serif",
            flexShrink: 0,
          }}>
            {initials}
          </div>

          {/* Nom + étoiles */}
          <div>
            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '15px', color: '#fff',
              marginBottom: '6px',
            }}>
              {displayName}
            </div>
            <StarRating rating={review.rating} readOnly size="sm" />
          </div>
        </div>

        {/* Date */}
        <span style={{
          fontSize: '11px', color: 'rgba(255,255,255,0.3)',
          letterSpacing: '1px', fontFamily: "'Outfit', sans-serif",
          marginTop: '4px',
        }}>
          {formatDate(review.createdAt)}
        </span>
      </div>

      {/* Commentaire */}
      <p style={{
        fontSize: '14px', color: 'rgba(255,255,255,0.6)',
        lineHeight: '1.7', fontWeight: '300',
        fontFamily: "'Outfit', sans-serif", margin: 0,
      }}>
        {review.comment}
      </p>
    </div>
  );
};

export default ReviewCard;