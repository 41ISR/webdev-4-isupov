import { useState, useEffect } from 'react'
import './App.css'
import Stats from './components/Stats'
import TrackList from './components/TrackList'

function App() {
  const [tracks, setTracks] = useState([])
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const FetchTracks = async () => {
      try {
        const resp = await fetch("https://kitek.ktkv.dev/songs.json")
        if (!resp.ok){
          throw new Error('Ошибка загрузки данных')
        }
        const data = await resp.json()
        setTracks(data)
      } catch (err) {
        console.error(err);
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    FetchTracks()
  }, [])

  if (loading) {
    return <div className="container">Загрузка...</div>
  }

  if (error) {
    return <div className="container">Ошибка: {error}</div>
  }

  return (
    <div className="container">
      <h1>🎵 Мой плейлист</h1>
      <Stats tracks={tracks} />
      <TrackList tracks={tracks} />
    </div>
  )
}

export default App