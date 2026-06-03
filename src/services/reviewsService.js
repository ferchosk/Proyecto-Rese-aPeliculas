const KEY = 'cineresenhas_reviews'

/** Devuelve todas las reseñas guardadas */
export function getReviews() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]')
  } catch {
    return []
  }
}

/** Guarda una nueva reseña al inicio de la lista */
export function saveReview(review) {
  const reviews = getReviews()
  reviews.unshift(review)
  localStorage.setItem(KEY, JSON.stringify(reviews))
}

/** Devuelve solo las reseñas de una película específica */
export function getReviewsByMovie(imdbId) {
  return getReviews().filter(r => r.imdbId === imdbId)
}

/** Calcula el promedio de estrellas de una película */
export function getAverageRating(imdbId) {
  const reviews = getReviewsByMovie(imdbId)
  if (!reviews.length) return null
  return (reviews.reduce((sum, r) => sum + r.stars, 0) / reviews.length).toFixed(1)
}
