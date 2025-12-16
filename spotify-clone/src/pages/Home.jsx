import React, { useState, useEffect } from 'react';
import TrackCard from '../components/TrackCard';
import MixCard from '../components/MixCard';

const dummyMixes = [
  {
    title: "Микс для отдыха 01",
    subtitle: "NewJeans, V, RM, LE",
    imgUrl: "https://music.youtube.com/image/mixart?r=ENgEGNgEMiYICBABGg0vZy8xMXM1NGNmNnZuGg0vZy8xMWY1Ynh4cHB3IgJydQ"
  },
  {
    title: "Микс для отдыха 02",
    subtitle: "Mammaoo, Aespa",
    imgUrl: "https://www.gstatic.com/youtube/media/ytm/images/welcomeshelf/playlist_creation_image_468_x_468.png"
  },
  {
    title: "Микс для отдыха 03",
    subtitle: "Ирина Кайратова, Ninety One",
    specialText: "LOST"
  },
  {
    title: "Супермикс для отдыха",
    subtitle: "Imagine Dragons, Linkin Park",
    imgUrl: "https://lh3.googleusercontent.com/2ZJgZMN0SJSA71RZEm5e750455NXLoOTwLezJ8d-7Gdaz-a_P53oiXawBIIm44ZR_Jo_qXk2onvNGyE=w544-h544-l90-rj"
  }
];

function Home({ onTrackSelect }) {
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://523ffe4a7313833c.mokky.dev/spoti')
      .then(res => res.json())
      .then(data => setTracks(data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <section>
        <h2>Рекомендуемые треки</h2>

        {loading ? (
          <p>Загрузка...</p>
        ) : (
          <ul className="song-list">
            {tracks.map(track => (
     <TrackCard
  key={track.id}
  track={track}
  onClick={() =>
    onTrackSelect({
      ...track,
      audioSrc: track.audio_url
    })
  }
/>

            ))}
          </ul>
        )}
      </section>

      <section>
        <h2>Миксы для вас</h2>
        <div className="mix-cards-container">
          {dummyMixes.map((mix, index) => (
            <MixCard key={index} {...mix} />
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;
