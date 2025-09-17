function Stats({ tracks }) {
    
  function msToTime(duration) {
    const minutes = Math.floor((duration / (1000 * 60)) % 60)
    const hours = Math.floor(duration / (1000 * 60 * 60))

    return `${hours} ч ${minutes} мин `
  }

  const totalDuration = tracks.reduce((all, track) => all + track.track.duration_ms, 0)
  const totalTracks = tracks.length

  return (
    <div className="stats">
      <span>Всего песен: {totalTracks}</span>
      <span>Общая длительность: {msToTime(totalDuration)}</span>
    </div>
  )
}

export default Stats