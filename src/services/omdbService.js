const API_KEY = '85dc5119'
const BASE_URL = 'https://www.omdbapi.com/'

/**
 * Busca películas por nombre.
 * @param {string} query - Término de búsqueda
 * @returns {Promise<Array>} Lista de películas
 */
export async function searchMovies(query) {
  try {
    const res = await fetch(`${BASE_URL}?s=${encodeURIComponent(query)}&apikey=${API_KEY}`)
    const data = await res.json()
    return data.Search || []
  } catch (error) {
    console.error('Error buscando películas:', error)
    return []
  }
}

/**
 * Obtiene el detalle completo de una película por su ID de IMDb.
 * @param {string} imdbId - ID de IMDb (ej: tt1375666)
 * @returns {Promise<Object>} Objeto con todos los datos de la película
 */
export async function getMovieById(imdbId) {
  try {
    const res = await fetch(`${BASE_URL}?i=${imdbId}&plot=full&apikey=${API_KEY}`)
    return await res.json()
  } catch (error) {
    console.error('Error obteniendo detalle de película:', error)
    return null
  }
}

/** Títulos populares para mostrar en la página de inicio */
export const POPULAR_TITLES = [
  'Inception',
  'Interstellar',
  'The Dark Knight',
  'Parasite',
  'The Godfather',
  'Pulp Fiction',
  'Spirited Away',
  'Whiplash',
  'La La Land',
  'Joker',
]
