import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar      from './components/Navbar'
import Home        from './pages/Home'
import MovieDetail from './pages/MovieDetail'
import Reviews     from './pages/Reviews'

export default function App() {
  const [toast, setToast] = useState(null)

  function showToast(msg) {
    setToast(msg)
    setTimeout(() => setToast(null), 2500)
  }

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/"           element={<Home />} />
        <Route path="/movie/:id"  element={<MovieDetail onToast={showToast} />} />
        <Route path="/reviews"    element={<Reviews />} />
      </Routes>

      {toast && <div className="toast">{toast}</div>}
    </>
  )
}
