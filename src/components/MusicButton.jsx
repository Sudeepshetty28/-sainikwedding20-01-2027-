
import { useEffect, useRef, useState } from "react";

export default function MusicButton() {
  const audio = useRef(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const a = audio.current;

    // Start from the beginning whenever the website is opened or refreshed.
    a.currentTime = 0;

    const startMusic = () => {
      if (userPaused.current) return;

      a.play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    };

    // Try autoplay when the website loads.
    startMusic();

    // If autoplay is blocked, start after the visitor interacts with the page.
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
        src="/music/Music.mpeg"
        loop
        preload="auto"
        autoPlay
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />

      <button
        className={"music" + (playing ? " on" : "")}
        onClick={toggle}
        aria-label={playing ? "Pause music" : "Play music"}
      >
        ♪
      </button>
    </>
  );
}
