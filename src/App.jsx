import { useEffect, useState } from 'react'
import { getCharacters } from './api/characters.js'
import CharacterList from './components/CharacterList.jsx'
import Pagination from './components/Pagination.jsx'
import SearchBar from './components/SearchBar.jsx'
import './App.css'

function App() {
  const [name, setName] = useState('')
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)
  const [characters, setCharacters] = useState([])
  const [pages, setPages] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let ignore = false

    async function loadCharacters() {
      setLoading(true)
      setError(false)

      try {
        const data = await getCharacters({ name, status, page })
        if (!ignore) {
          setCharacters(data.characters)
          setPages(data.pages)
        }
      } catch {
        if (!ignore) {
          setError(true)
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    loadCharacters()

    return () => {
      ignore = true
    }
  }, [name, status, page, attempt])

  function handleSearch(newName) {
    setName(newName)
    setPage(1)
  }

  function handleStatusChange(newStatus) {
    setStatus(newStatus)
    setPage(1)
  }

  return (
    <main>
      <h1>Енциклопедія персонажів</h1>

      <SearchBar status={status} onSearch={handleSearch} onStatusChange={handleStatusChange} />

      {loading && (
        <p role="status" className="message">
          Завантаження...
        </p>
      )}

      {!loading && error && (
        <div role="alert" className="message error">
          <p>Не вдалося завантажити персонажів</p>
          <button onClick={() => setAttempt(attempt + 1)}>Повторити</button>
        </div>
      )}

      {!loading && !error && <CharacterList characters={characters} />}

      {!loading && !error && pages > 0 && (
        <Pagination page={page} pages={pages} onPageChange={setPage} />
      )}
    </main>
  )
}

export default App
