import { useState } from 'react'
import StarRating from './StarRating'
import './ReviewForm.css'

export default function ReviewForm({ movie, onSubmit }) {
  const [name, setName]   = useState('')
  const [text, setText]   = useState('')
  const [stars, setStars] = useState(0)

  function handleSubmit(e) {
    e.preventDefault()
    if (!text.trim())  return alert('Por favor escribe un comentario.')
    if (stars === 0)   return alert('Por favor selecciona una calificación.')

    onSubmit({
      id:         Date.now(),
      imdbId:     movie.imdbID,
      movieTitle: movie.Title,
      name:       name.trim() || 'Anónimo',
      text:       text.trim(),
      stars,
      date: new Date().toLocaleDateString('es-CO', {
        day: 'numeric', month: 'short', year: 'numeric',
      }),
    })

    setName(''); setText(''); setStars(0)
  }

  return (
    <form className="review-form" onSubmit={handleSubmit}>
      <h3 className="review-form-title">Deja tu reseña</h3>

      <div className="form-group">
        <label>Tu nombre <span>(opcional)</span></label>
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Anónimo"
          maxLength={50}
        />
      </div>

      <div className="form-group">
        <label>Calificación</label>
        <StarRating value={stars} onSelect={setStars} size="1.6rem" />
      </div>

      <div className="form-group">
        <label>Comentario</label>
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="¿Qué te pareció la película?"
          maxLength={600}
          rows={4}
        />
      </div>

      <button type="submit" className="btn">Publicar reseña</button>
    </form>
  )
}
