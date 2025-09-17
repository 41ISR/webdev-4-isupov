import TrackItem from './TrackItem'

function TrackList({ tracks }) {
  if (!tracks || tracks.length === 0) {
    return <div className="no-tracks">Треков не найдено</div>
  }

  return (
    <ul className="tracks-list">
      {tracks.map((item, index) => (
        <TrackItem 
          key={item.track.id} 
          {...item.track} 
          index={index} 
        />
      ))}
    </ul>
  )
}

export default TrackList