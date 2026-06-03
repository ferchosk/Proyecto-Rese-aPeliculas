import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import MovieCard from '../components/MovieCard'
import { searchMovies, POPULAR_TITLES } from '../services/omdbService'
import './Home.css'

export default function Home() {
  const [searchParams] = useSearchParams()
  const navigate        = useNavigate()

  const [query,    setQuery]    = useState('')
  const [results,  setResults]  = useState([])
  const [popular,  setPopular]  = useState([])
  const [searching, setSearching] = useState(false)
  const [loadingPopular, setLoadingPopular] = useState(true)
  const [searched, setSearched]   = useState(false)

  // Carga películas populares al montar
  useEffect(() => {
    setLoadingPopular(true)
    Promise.all(
      POPULAR_TITLES.map(title =>
        searchMovies(title).then(r => r[0]).catch(() => null)
      )
    ).then(movies => {
      setPopular(movies.filter(Boolean))
      setLoadingPopular(false)
    })
  }, [])

  // Ejecuta búsqueda si viene por URL (?search=...)
  useEffect(() => {
    const term = searchParams.get('search')
    if (term) {
      setQuery(term)
      doSearch(term)
    }
  }, [searchParams])

  async function doSearch(term) {
    const q = (term || query).trim()
    if (!q) return
    setSearching(true)
    setSearched(true)
    const res = await searchMovies(q)
    setResults(res)
    setSearching(false)
  }

  function handleKey(e) {
    if (e.key === 'Enter') doSearch()
  }

  return (
    <div className="home">
      {/* HERO */}
      <section className="hero">
        <h1 className="hero-title">
          CINE<span>RESEÑAS</span>
        </h1>
        <p className="hero-subtitle">
          Busca películas, comparte tu opinión y descubre las mejor calificadas por la comunidad.
        </p>
        <div className="hero-search">
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Busca una película..."
          />
          <button className="btn" onClick={() => doSearch()}>Buscar</button>
        </div>
      </section>

      <div className="container">
        {/* RESULTADOS */}
        {searched && (
          <section className="section">
            <h2 className="section-title">
              Resultados <span>"{query}"</span>
            </h2>
            {searching
              ? <div className="loading"><div className="spinner" /></div>
              : results.length === 0
                ? <p className="empty">No se encontraron resultados para "{query}".</p>
                : (
                  <div className="movie-grid">
                    {results.map(m => <MovieCard key={m.imdbID} movie={m} />)}
                  </div>
                )
            }
          </section>
        )}

        {/* POPULARES */}
        <section className="section">
          <h2 className="section-title">Películas <span>populares</span></h2>
          {loadingPopular
            ? <div className="loading"><div className="spinner" /></div>
            : (
              <div className="movie-grid">
                {popular.map(m => <MovieCard key={m.imdbID} movie={m} />)}
              </div>
            )
          }
        </section>
      </div>
    </div>
  )
}
