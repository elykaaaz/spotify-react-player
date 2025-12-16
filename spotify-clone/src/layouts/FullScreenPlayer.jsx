function FullScreenPlayer({ isOpen, setIsPlayerOpen, track, togglePlayPause, isPlaying }) {
    if (!track) return null; // Защита, если трек не выбран

    return (
        <div id="playerPage" className={`full-screen-overlay ${isOpen ? 'active' : ''}`}>
            <button 
                id="backToHomeBtn" 
                className="back-btn" 
                title="Свернуть" 
                onClick={() => setIsPlayerOpen(false)}
            >
                <i className="fas fa-arrow-left"></i> Свернуть
            </button>
            
            <div className="music-player-container">
                
                <div className="player-header">
                    {/* Динамическая обложка */}
                    <img 
                        id="detailAlbumArt" 
                        src={track.albumArt} 
                        alt={track.title} 
                        className="detail-album-art"
                    />
                    {/* Динамическое название трека */}
                    <h1 id="detailTrackTitle" style={{ fontSize: '2.5em', marginTop: '10px' }}>
                        {track.title}
                    </h1>
                    {/* Динамический исполнитель */}
                    <h2 id="detailTrackArtist" style={{ fontSize: '1.5em', color: 'var(--color-accent)' }}>
                        {track.artist}
                    </h2>
                    {/* Динамический альбом */}
                    <h3 id="detailAlbumName" style={{ fontSize: '1em', color: 'var(--color-text-secondary)' }}>
                        {track.album}
                    </h3>
                </div>

                <div id="lyricsContainer" className="lyrics-container">
                    <p>{track.lyrics || "Лирика будет отображаться здесь..."}</p>
                </div>

                {/* --- Панель управления --- */}
                <div id="playerControlsAreaOverlay" className="controls-area"> 
                    <div className="main-controls-player controls">
                        <button onClick={togglePlayPause} className="control-btn-player play-pause-player">
                            <i className={`fas ${isPlaying ? 'fa-pause' : 'fa-play'}`}></i>
                        </button>
                        {/* Остальные кнопки можно оставить */}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default FullScreenPlayer;
