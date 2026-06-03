import { useNavigate } from 'react-router-dom'
import { getAverageRating } from '../services/reviewsService'
import './MovieCard.css'

export default function MovieCard({ movie }) {
  const navigate = useNavigate()
  const hasPoster = movie.Poster && movie.Poster !== 'N/A'
  const avg = getAverageRating(movie.imdbID)

  return (
    <div className="movie-card" onClick={() => navigate(`/movie/${movie.imdbID}`)}>
      {hasPoster
        ? <img src={movie.Poster} alt={movie.Title} loading="lazy" />
        : <div className="movie-card-no-poster">Sin póster</div>
      }
      <div className="movie-card-info">
        <p className="movie-card-title">{movie.Title}</p>
        <p className="movie-card-year">{movie.Year}</p>
        {avg && (
          <p className="movie-card-rating">★ {avg}</p>
        )}
      </div>
    </div>
  )
}
