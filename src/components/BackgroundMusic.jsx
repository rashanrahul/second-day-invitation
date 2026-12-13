import "./BackgroundMusic.css";
import { useEffect, useRef, useState } from "react";
import { Music, VolumeX } from "lucide-react";

function BackgroundMusic({ isOpen }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackError, setPlaybackError] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    if (!isOpen) {
      audio.pause();
      return undefined;
    }

    let cancelled = false;
    const handlePlay = () => {
      if (cancelled) return;
      setIsPlaying(true);
      setPlaybackError(false);
    };
    const handlePause = () => {
      if (!cancelled) setIsPlaying(false);
    };

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    const startPlayback = async () => {
      try {
        await audio.play();
        if (!cancelled) setIsPlaying(true);
      } catch (error) {
        if (!cancelled) {
          console.error("Wedding music could not be played:", error);
          setPlaybackError(true);
          setIsPlaying(false);
        }
      }
    };

    void startPlayback();

    return () => {
      cancelled = true;
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.pause();
    };
  }, [isOpen]);

  const musicIsOn = isOpen && isPlaying;
  const showPlaybackError = isOpen && playbackError;

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio || !isOpen) return;

    if (!audio.paused) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    setPlaybackError(false);
    try {
      await audio.play();
      setIsPlaying(true);
    } catch (error) {
      console.error("Wedding music could not be played:", error);
      setPlaybackError(true);
      setIsPlaying(false);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/music/wedding-music.mp3"
        loop
        preload="auto"
      />

      <button
        className="music-toggle"
        type="button"
        onClick={toggleMusic}
        aria-pressed={musicIsOn}
        aria-label={
          showPlaybackError
            ? "Wedding music failed to play. Tap to retry."
            : "Toggle background music"
        }
        disabled={!isOpen}
      >
        {musicIsOn ? <Music size={22} /> : <VolumeX size={22} />}
        <span>
          {showPlaybackError
            ? "Tap to retry"
            : musicIsOn
              ? "Music On"
              : "Music Off"}
        </span>
      </button>
    </>
  );
}

export default BackgroundMusic;
