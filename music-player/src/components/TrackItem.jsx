const TrackItem = ({artists, name, id, album, popularity, duration_ms, index}) => {

    function msToTime(duration) {
        const seconds = Math.floor((duration / 1000) % 60)
        const minutes = Math.floor((duration / (1000 * 60)) % 60)
        
        return `${minutes}:${seconds.toString().padStart(2, '0')}`
    }

    const track_time = msToTime(duration_ms)
    const getAlbumImage = () => {
        if (album?.images?.length > 0) {
            return album.images[album.images.length - 1]?.url
        }
        return 'https://via.placeholder.com/60x60/333/fff?text=🎵'
    }

    return (
        <li className="track-item">
            <div className="track-number">{index + 1}</div>
            <div className="track-main">
                <img
                    src={getAlbumImage()}
                    alt={album?.name || name}
                    className="album-art"
                    loading="lazy"
                    onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/60x60/333/fff?text=🎵'
                    }}
                />
                <div className="track-info">
                    <div className="track-name">{name}</div>
                    <div className="track-artists">
                        {artists.map((artist, i) => (
                            <span key={artist.id}>
                                {artist.name}
                                {i < artists.length - 1 && ', '}
                            </span>
                        ))}
                    </div>
                    <div className="track-album">{album?.name || 'Неизвестный альбом'}</div>
                </div>
            </div>
            <div className="track-meta">
                <div className="duration">{track_time}</div>
                <div className="popularity">♪ {popularity}</div>
            </div>
            <button className="play-button">▶</button>
        </li>
    )
}

export default TrackItem