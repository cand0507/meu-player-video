"use client";

import { useRef, useState, useEffect } from "react";

const videos = [
  { title: "Vídeo 1", src: "/video1.mp4" },
  { title: "Vídeo 2", src: "/video2.mp4" },
  { title: "Vídeo 3", src: "/video3.mp4" },
];

export default function VideoPlayer() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [currentVideo, setCurrentVideo] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

 useEffect(() => {
  if (videoRef.current) {
    videoRef.current.load();
    setIsPlaying(false);
  }
}, [currentVideo]);


  const togglePlay = () => {
    if (!videoRef.current) return;
    isPlaying ? videoRef.current.pause() : videoRef.current.play();
    setIsPlaying(!isPlaying);
  };

  const handleVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = Number(e.target.value);
    setVolume(v);
    if (videoRef.current) videoRef.current.volume = v;
  };

  const handleTimeUpdate = () => {
    if (videoRef.current)
      setCurrentTime(videoRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current)
      setDuration(videoRef.current.duration);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!videoRef.current) return;
    const time = Number(e.target.value);
    videoRef.current.currentTime = time;
    setCurrentTime(time);
  };

  const skipTime = (sec: number) => {
    if (videoRef.current)
      videoRef.current.currentTime += sec;
  };

  const nextVideo = () => {
    setCurrentVideo((v) => (v + 1) % videos.length);
  };

  const prevVideo = () => {
    setCurrentVideo((v) => (v - 1 + videos.length) % videos.length);
  };

  const formatTime = (time: number) => {
    const m = Math.floor(time / 60);
    const s = Math.floor(time % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div className="player">
      <video
        ref={videoRef}
        width="100%"
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={nextVideo}
      >
        <source src={videos[currentVideo].src} type="video/mp4" />
      </video>

      <div className="time">
        {formatTime(currentTime)} / {formatTime(duration)}
      </div>

      <input
        type="range"
        min={0}
        max={duration}
        value={currentTime}
        onChange={handleSeek}
      />

      <div className="controls">
        <button onClick={prevVideo}>Anterior</button>
        <button onClick={() => skipTime(-10)}>-10s</button>
        <button onClick={togglePlay}>
          {isPlaying ? "Pause" : "Play"}
        </button>
        <button onClick={() => skipTime(10)}>+10s</button>
        <button onClick={nextVideo}>Próximo</button>
      </div>

      <input
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={volume}
        onChange={handleVolume}
      />

      <ul className="playlist">
        {videos.map((v, i) => (
          <li
            key={i}
            onClick={() => setCurrentVideo(i)}
            style={{
              fontWeight: i === currentVideo ? "bold" : "normal",
              cursor: "pointer",
            }}
          >
            {v.title}
          </li>
        ))}
      </ul>
    </div>
  );
}
