
import { useEffect, useRef, useState } from "react";

export default function MusicButton() {
  const audio = useRef(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const a = audio.current;

    a.currentTime = 0;

    const startMusic = () => {
      if (userPaused.current) return;

      a.play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    };

    // Attempt autoplay when the page loads.
    startMusic();

    // Try again on the visitor's first interaction.
    const handleInteraction = (e) => {
      if (e.target.closest?.(".music")) return;
      startMusic();
    };

    window.addEventListener("pointerdown", handleInteraction);
    window.addEventListener("keydown", handleInteraction);

    return () => {
      window.removeEventListener("pointerdown", handleInteraction);
      window.removeEventListener("keydown", handleInteraction);
    };
  }, []);

  const toggle = (e) => {
    e.stopPropagation();

    const a = audio.current;

    if (a.paused) {
      userPaused.current = false;

      a.play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    } else {
      userPaused.current = true;
      a.pause();
      setPlaying(false);
    }
  };

  return (
  <>
    <audio
      ref={audio}
      src="/music/Music.mp4"
      autoPlay
      loop
      preload="auto"
      onPlay={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
    />

    <div className="music-wrapper">
      {!playing && (
        <div className="music-hint">
          <span className="music-person">👋</span>
          <span>Tap me to listen with music</span>
        </div>
      )}

      <button
        className={"music" + (playing ? " on" : "")}
        onClick={toggle}
        aria-label={playing ? "Pause music" : "Play music"}
      >
        ♪
      </button>
    </div>
  </>
);
}
