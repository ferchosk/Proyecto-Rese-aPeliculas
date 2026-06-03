import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import ReviewForm from '../components/ReviewForm'
import StarRating from '../components/StarRating'
import { getMovieById } from '../services/omdbService'
import { getReviewsByMovie, saveReview, getAverageRating } from '../services/reviewsService'
import './MovieDetail.css'

export default function MovieDetail({ onToast }) {
  const { id }      = useParams()
  const navigate    = useNavigate()

  const [movie,    setMovie]    = useState(null)
  const [reviews,  setReviews]  = useState([])
  const [loading,  setLoading]  = useState(true)

  useEffect(() => {
    window.scrollTo(0, 0)
    setLoading(true)
    getMovieById(id).then(data => {
      setMovie(data)
      setLoading(false)
    })
    setReviews(getReviewsByMovie(id))
  }, [id])

  function handleReview(review) {
    saveReview(review)
    setReviews(getReviewsByMovie(id))
    onToast('¡Reseña publicada!')
  }

  if (loading) return <div className="loading"><div className="spinner" /></div>
  if (!movie || movie.Response === 'False') {
    return <p className="empty">No se encontró la película.</p>
  }

  const genres    = movie.Genre   ? movie.Genre.split(', ')   : []
  const countries = movie.Country ? movie.Country.split(', ') : []
  const avg = getAverageRating(id)

  return (
    <div className="detail container">
      <button className="detail-back" onClick={() => navigate(-1)}>
        ← Volver
      </button>

      {/* INFORMACIÓN PRINCIPAL */}
      <div className="detail-top">
        <div className="detail-poster">
          {movie.Poster && movie.Poster !== 'N/A'
            ? <img src={movie.Poster} alt={movie.Title} />
            : <div className="detail-no-poster">Sin póster</div>
          }
        </div>

        <div className="detail-info">
          <h1 className="detail-title">{movie.Title}</h1>

          <div className="detail-meta">
            {movie.Year    && <span className="tag">{movie.Year}</span>}
            {movie.Runtime && movie.Runtime !== 'N/A' && <span className="tag">{movie.Runtime}</span>}
            {genres.map(g  => <span key={g} className="tag">{g}</span>)}
            {countries.map(c => <span key={c} className="tag">{c}</span>)}
          </div>

          {movie.Director && movie.Director !== 'N/A' && (
            <p className="detail-crew">
              <strong>Director:</strong> {movie.Director}
            </p>
          )}
          {movie.Actors && movie.Actors !== 'N/A' && (
            <p className="detail-crew">
              <strong>Reparto:</strong> {movie.Actors}
            </p>
          )}

          <div className="detail-ratings">
            {movie.imdbRating && movie.imdbRating !== 'N/A' && (
              <div className="rating-badge imdb">
                <span className="rating-label">IMDb</span>
                <span className="rating-value">★ {movie.imdbRating}</span>
              </div>
            )}
            {avg && (
              <div className="rating-badge users">
                <span className="rating-label">Usuarios ({reviews.length})</span>
                <span className="rating-value">★ {avg}</span>
              </div>
            )}
          </div>

          {movie.Plot && movie.Plot !== 'N/A' && (
            <p className="detail-plot">{movie.Plot}</p>
          )}
        </div>
      </div>

      {/* FORMULARIO DE RESEÑA */}
      <ReviewForm movie={movie} onSubmit={handleReview} />

      {/* RESEÑAS */}
      <section className="detail-reviews">
        <h2 className="section-title">
          Reseñas <span>({reviews.length})</span>
        </h2>

        {reviews.length === 0
          ? <p className="empty">Sé el primero en dejar una reseña.</p>
          : reviews.map(r => (
              <div key={r.id} className="review-card">
                <div className="review-header">
                  <span className="review-name">{r.name}</span>
                  <StarRating value={r.stars} size="0.9rem" />
                </div>
                <p className="review-text">{r.text}</p>
                <p className="review-date">{r.date}</p>
              </div>
            ))
        }
      </section>
    </div>
  )
}
