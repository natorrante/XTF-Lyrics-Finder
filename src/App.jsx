import { useState, useEffect } from 'react'
import SearchBar from './components/SearchBar'
import SongList from './components/SongList'
import LoadingSkeleton from './components/LoadingSkeleton'
import ErrorAlert from './components/ErrorAlert'
import { searchSongs } from './api/getSongBpm'
import './styles/theme.css'
import './App.css'

function App() {
  const [songs, setSongs] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [isOffline, setIsOffline] = useState(!navigator.onLine)

  useEffect(() => {
    const handleOnline = () => setIsOffline(false)
    const handleOffline = () => setIsOffline(true)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  const handleSearch = async (query) => {
    setIsLoading(true)
    setError(null)
    try {
      const results = await searchSongs(query)
      setSongs(results)
    } catch (err) {
      if (err.message === 'API_KEY_INVALID') {
        setError({ type: 'API_KEY_INVALID', message: 'La API Key de GetSongBPM es inválida o ha expirado.' })
      } else {
        setError({ type: 'NETWORK_ERROR', message: 'No se pudo conectar con el servidor. Revisa tu conexión.' })
      }
      setSongs([])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="container app-container">
      <header className="app-header fade-in">
        <h1 className="title">Extrafino <span className="subtitle">Songs Search</span></h1>
        <p className="description">Metadata musical detallada para tus setlists.</p>
      </header>

      <main>
        {isOffline && (
          <ErrorAlert
            type="OFFLINE"
            message="Estás trabajando en modo offline. Los resultados pueden estar limitados al caché."
          />
        )}

        <SearchBar onSearch={handleSearch} isLoading={isLoading} />

        {error && <ErrorAlert type={error.type} message={error.message} />}

        {isLoading ? (
          <LoadingSkeleton />
        ) : (
          <SongList songs={songs} />
        )}
      </main>

      <footer className="footer fade-in">
        <p>Aplicación interna para XTF.</p>
        <p>Song data and BPM provided by <a href="https://getsongbpm.com/" target="_blank" rel="noopener noreferrer">GetSongBPM</a></p>
      </footer>
    </div>
  )
}

export default App
