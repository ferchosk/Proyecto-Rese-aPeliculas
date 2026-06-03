import { useNavigate } from 'react-router-dom'
import StarRating from '../components/StarRating'
import { getReviews } from '../services/reviewsService'
import './Reviews.css'

export default function Reviews() {
  const navigate = useNavigate()
  const reviews  = getReviews()

  return (
    <div className="reviews-page container">
      <h1 className="section-title" style={{ marginTop: '2rem' }}>
        Reseñas <span>recientes</span>
      </h1>

      {reviews.length === 0
        ? (
          <p className="empty">
            Aún no hay reseñas. ¡Busca una película y sé el primero!
          </p>
        )
        : reviews.map(r => (
            <div key={r.id} className="review-card-full">
              <p
                className="review-movie-link"
                onClick={() => navigate(`/movie/${r.imdbId}`)}
              >
                {r.movieTitle}
              </p>
              <div className="review-header">
                <span className="review-name">{r.name}</span>
                <StarRating value={r.stars} size="0.9rem" />
              </div>
              <p className="review-text">{r.text}</p>
              <p className="review-date">{r.date}</p>
            </div>
          ))
      }
    </div>
  )
}
