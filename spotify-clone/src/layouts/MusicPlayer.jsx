import './MusicPlayer.css';

function MusicPlayer({ track, isPlaying, onPlayPause, onOpen }) {
  return (
    <div className="player">
      <div className="player-left">
        <img src={track.albumArt} alt="" />
        <div>
          <div className="title">{track.title}</div>
          <div className="artist">{track.artist}</div>
        </div>
        <button className="icon">♡</button>
        <button className="icon" onClick={onOpen}>⤢</button>
      </div>

      <div className="player-center">
        <div className="controls">
          <button>🔀</button>
          <button>⏮</button>
          <button className="play" onClick={onPlayPause}>
            {isPlaying ? '⏸' : '▶'}
          </button>
          <button>⏭</button>
          <button>🔁</button>
        </div>

        <div className="progress">
          <span>0:15</span>
          <div className="bar">
            <div className="filled" />
          </div>
          <span>2:53</span>
        </div>
      </div>

      <div className="player-right">
        🔊
        <input type="range" />
      </div>
    </div>
  );
}

export default MusicPlayer;
