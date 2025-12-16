function TrackCard({ track, onClick }) {
  return (
    <li className="track-card" onClick={onClick}>
      <img src={track.albumArt} alt={track.title} />
      <div className="card-info">
        <div className="title">{track.title}</div>
        <div className="artist">{track.artist}</div>
      </div>
    </li>
  );
}

export default TrackCard;
