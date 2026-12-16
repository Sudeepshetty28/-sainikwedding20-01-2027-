
import { useRef, useState, useEffect } from "react";
import { useLang } from "./LanguageContext.jsx";

export default function MusicButton() {
  const audio = useRef(null);
  const { lang } = useLang();

  const [playing, setPlaying] = useState(false);
  const [showMusic, setShowMusic] = useState(true);

  useEffect(() => {
    const footer = document.querySelector(".closing-credit");

    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowMusic(!entry.isIntersecting);
      },
      {
        threshold: 0.01
      }
    );

    observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  const toggle = (e) => {
    e.stopPropagation();

    const a = audio.current;

    if (a.paused) {
      a.play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    } else {
      a.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <audio
        ref={audio}
        src="/music/Music.mp4"
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />

      {showMusic && (
        <div className="music-wrapper">
          {!playing && (
            <div className="music-hint">
              <span className="music-person">👋</span>
              <span>
                {lang === "kn"
                  ? "ಸಂಗೀತ ಕೇಳಲು ಇಲ್ಲಿ ಒತ್ತಿ"
                  : "Tap me to listen with music"}
              </span>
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
      )}
    </>
  );
}

