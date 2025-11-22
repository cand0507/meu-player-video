"use client";
import { useRef, useState } from "react";

export default function VideoPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = Number(e.target.value);
    setVolume(v);
    if (videoRef.current) videoRef.current.volume = v;
  };

  return (
    <div className="player">
      <video ref={videoRef} width="100%" src="/video.mp4" />

      <div className="controls">
        <button onClick={togglePlay}>
          {isPlaying ? "Pause" : "Play"}
        </button>

        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={handleVolume}
        />
      </div>

      <style jsx>{`
        .player {
          max-width: 600px;
          margin: 20px auto;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        video {
          border-radius: 10px;
        }

        .controls {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        button {
          padding: 8px 16px;
          background: black;
          color: white;
          border: none;
          cursor: pointer;
          border-radius: 6px;
        }

        input[type="range"] {
          width: 100%;
        }
      `}</style>
    </div>
  );
}
