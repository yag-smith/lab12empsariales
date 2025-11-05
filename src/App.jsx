import axios from 'axios'
import { useEffect, useState } from 'react'

function App() {
  const [characters, setCharacters] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const itemsPerPage = 9

  useEffect(() => {
    axios.get('https://dragonball-api.com/api/characters').then((res) => {
      setCharacters(res.data.items)
      setLoading(false)
    })
  }, [])

  const start = (page - 1) * itemsPerPage
  const visible = characters.slice(start, start + itemsPerPage)

  return (
    <section className="py-4">
      <div className="container">
        <h2 className="text-center mb-3">DragonBall API - Araujo</h2>

        {loading ? (
          <div className="text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <>
            <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
              {visible.map((ch) => (
                <div key={ch.id} className="col">
                  <div className="card shadow-sm">
                    <img
                      src={ch.image}
                      alt={ch.name}
                      style={{ height: '256px', objectFit: 'contain' }}
                    />
                    <div className="card-body">
                      <h5 className="card-title">{ch.name}</h5>
                      <p className="card-text">
                        {ch.description
                          ? ch.description.slice(0, 80) + '...'
                          : 'Sin descripción'}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Botones de paginación simples */}
            <div className="d-flex justify-content-center mt-4">
              <button
                className="btn btn-outline-primary mx-2"
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
              >
                ← Anterior
              </button>
              <button
                className="btn btn-outline-primary mx-2"
                onClick={() => setPage(page + 1)}
                disabled={page * itemsPerPage >= characters.length}
              >
                Siguiente →
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  )
}

export default App
