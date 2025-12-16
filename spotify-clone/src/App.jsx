// src/App.jsx
import React, { useState, useEffect, useRef } from 'react';
import Sidebar from './layouts/Sidebar';
import MainHeader from './layouts/MainHeader';
import MusicPlayer from './layouts/MusicPlayer';
import FullScreenPlayer from './layouts/FullScreenPlayer';
import Home from './pages/Home';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

const backgroundVideoSrc = "path/to/your/video.mp4"; 
const initialTheme = localStorage.getItem('theme') || 'night';

const initialTrack = {
    title: "Музыкальный плеер готов",
    artist: "Нажмите на трек, чтобы начать",
    albumArt: "https://via.placeholder.com/50/333333/FFFFFF?text=Start", 
    audioSrc: null
};

function App() {
  const [currentTheme, setCurrentTheme] = useState(initialTheme);
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  
  const [currentTrack, setCurrentTrack] = useState(initialTrack);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    document.body.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
  }, [currentTheme]);
  
  const audioId = "audioPlayer";

  useEffect(() => {
    audioRef.current = document.getElementById(audioId);
    if (audioRef.current) {
        audioRef.current.onended = () => setIsPlaying(false);
    }
  }, []);

  // 💥 Функция: выбор трека из Home.jsx
  const handleTrackSelect = (trackData) => {
      setCurrentTrack(trackData);
      setIsPlayerOpen(true); // Открываем FullScreenPlayer
      
      if (audioRef.current && trackData.audioSrc) {
          audioRef.current.src = trackData.audioSrc;
          audioRef.current.load();
          const playPromise = audioRef.current.play();
          if (playPromise !== undefined) {
              playPromise.then(() => setIsPlaying(true))
                         .catch(() => setIsPlaying(false));
          }
      } else {
          setIsPlaying(false);
      }
  };

  // 💥 Функция Play/Pause
  const togglePlayPause = () => {
    if (!audioRef.current || !currentTrack.audioSrc) return;
    if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
    } else {
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
            playPromise.then(() => setIsPlaying(true))
                       .catch(() => setIsPlaying(false));
        }
    }
  };

  return (
    <BrowserRouter>
      <audio id={audioId} preload="metadata"></audio>
      
      <div className={`video-background-container ${isPlayerOpen ? 'active' : ''}`}>
        <video id="backgroundVideo" muted loop autoPlay src={backgroundVideoSrc}></video>
        <div className="video-overlay"></div>
      </div>
      
      <div className="app-container">
        <Sidebar currentTheme={currentTheme} setCurrentTheme={setCurrentTheme} />
        <main className="main-content">
          <MainHeader />
          <div className="content-scroll-area">
            <Routes>
              <Route path="/" element={<Home onTrackSelect={handleTrackSelect} />} />
              <Route path="/liked-songs" element={<div>Понравившаяся музыка</div>} />
            </Routes>
            <div style={{ height: '100px' }}></div>
          </div>
        </main>

        <MusicPlayer 
          audioId={audioId} 
          setIsPlayerOpen={setIsPlayerOpen} 
          track={currentTrack}
          isPlaying={isPlaying}
          togglePlayPause={togglePlayPause}
        />
      </div>

      <FullScreenPlayer 
        audioId={audioId}
        isOpen={isPlayerOpen} 
        setIsPlayerOpen={setIsPlayerOpen}
        track={currentTrack}
        isPlaying={isPlaying}
        togglePlayPause={togglePlayPause} 
      />
    </BrowserRouter>
  );
}

export default App;
