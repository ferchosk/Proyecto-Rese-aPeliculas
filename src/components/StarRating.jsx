import './StarRating.css'

/**
 * Muestra estrellas.
 * Si se pasa `onSelect`, es interactivo (selector).
 * Si no, es solo de visualización.
 */
export default function StarRating({ value = 0, onSelect = null, size = '1.2rem' }) {
  if (onSelect) {
    // Modo interactivo
    return (
      <div className="star-rating interactive">
        {[1, 2, 3, 4, 5].map(n => (
          <button
            key={n}
            type="button"
            className={'star-btn' + (n <= value ? ' filled' : '')}
            onClick={() => onSelect(n)}
            style={{ fontSize: size }}
            aria-label={`${n} estrella${n > 1 ? 's' : ''}`}
          >
            ★
          </button>
        ))}
      </div>
    )
  }

  // Modo display
  return (
    <span className="star-rating display" style={{ fontSize: size }}>
      {'★'.repeat(value)}
      <span className="empty-stars">{'★'.repeat(5 - value)}</span>
    </span>
  )
}
