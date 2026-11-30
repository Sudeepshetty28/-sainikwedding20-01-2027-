import { useCallback, useEffect, useRef, useState } from "react";
import { useLang } from "./LanguageContext.jsx";
// SECTION 7: scratch card. Edit the text in both languages below.
const TEXT = {
  en: {
    heading: "Scratch to reveal",
    hint: "Scratch the golden card with your finger",
    cover: "Scratch here",
    message:
      "Your blessings are the best gift. Please join us and bless the couple!",
    extra: "Save the date: Wednesday, 20 January 2027",
    revealed: "revealed",
    done: "Revealed! We can't wait to see you.",
    skip: "Reveal now",
    again: "Scratch again",
  },
  kn: {
    heading: "ಉಜ್ಜಿ ನೋಡಿ",
    hint: "ಚಿನ್ನದ ಕಾರ್ಡ್ ಅನ್ನು ಬೆರಳಿನಿಂದ ಉಜ್ಜಿ",
    cover: "ಇಲ್ಲಿ ಉಜ್ಜಿ",
    message:
      "ನಿಮ್ಮ ಆಶೀರ್ವಾದವೇ ನಮಗೆ ಶ್ರೇಷ್ಠ ಉಡುಗೊರೆ. ದಯವಿಟ್ಟು ಬಂದು ನವ ದಂಪತಿಗಳನ್ನು ಆಶೀರ್ವದಿಸಿ!",
    extra: "ದಿನಾಂಕ ನೆನಪಿಡಿ: ಬುಧವಾರ, 20 ಜನವರಿ 2027",
    revealed: "ತೆರೆದಿದೆ",
    done: "ತೆರೆದಿದೆ! ನಿಮ್ಮ ಬರುವಿಕೆಗಾಗಿ ಕಾಯುತ್ತಿದ್ದೇವೆ.",
    skip: "ಈಗ ತೆರೆಯಿರಿ",
    again: "ಮತ್ತೆ ಉಜ್ಜಿ",
  },
};

const W = 600,
  H = 440; // canvas pixels (2x, so it stays sharp)
const BRUSH = 125; // size of your "finger"
const GOAL = 0.5; // reveal automatically at 50% scratched
const GLYPHS = ["✦", "✧", "♥", "❖"];
const COLORS = [
  "#d90429",
  "#b8862b",
  "#f3b61f",
  "#7a2748",
  "#ff758f",
  "#2a9d8f",
];
const rand = (a) => a[Math.floor(Math.random() * a.length)];

export default function ScratchCard() {
  const t = TEXT[useLang().lang];
  const cvs = useRef(null);
  const sparks = useRef(null);
  const last = useRef(null);
  const lastSpark = useRef({ x: -99, y: -99 });
  const lastCheck = useRef(0);
  const drawing = useRef(false);
  const doneRef = useRef(false);
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);
  const [confetti, setConfetti] = useState([]);

  // draw the golden foil cover (also runs again when the language changes)
  const paintCover = useCallback(() => {
    const x = cvs.current.getContext("2d");
    x.globalCompositeOperation = "source-over";
    x.clearRect(0, 0, W, H);
    const g = x.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, "#d9a93b");
    g.addColorStop(0.35, "#f7e6a2");
    g.addColorStop(0.6, "#d4a017");
    g.addColorStop(1, "#b8862b");
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
    x.strokeStyle = "rgba(255,255,255,.22)";
    x.lineWidth = 14;
    for (let i = -H; i < W; i += 48) {
      x.beginPath();
      x.moveTo(i, H);
      x.lineTo(i + H, 0);
      x.stroke();
    }
    x.fillStyle = "rgba(122,39,72,.28)";
    x.font = "26px serif";
    x.textAlign = "center";
    for (let r = 0; r < 5; r++)
      for (let c = 0; c < 7; c++)
        x.fillText("✦", 45 + c * 85 + (r % 2) * 40, 55 + r * 85);
    if (x.roundRect) {
      x.fillStyle = "rgba(255,246,216,.88)";
      x.beginPath();
      x.roundRect(W / 2 - 190, H / 2 - 40, 380, 80, 40);
      x.fill();
    }
    x.fillStyle = "#7a2748";
    x.font = 'bold 38px "Noto Serif Kannada", Marcellus, serif';
    x.fillText(t.cover, W / 2, H / 2 + 13);
  }, [t.cover]);

  const reset = useCallback(() => {
    doneRef.current = false;
    last.current = null;
    setDone(false);
    setPct(0);
    setConfetti([]);
    paintCover();
  }, [paintCover]);

  useEffect(() => {
    reset();
  }, [reset]);

  const reveal = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    setDone(true);
    setPct(100);
    setConfetti(
      Array.from({ length: 44 }, (_, id) => ({
        id,
        left: Math.random() * 100,
        delay: Math.random() * 0.5,
        dur: 2 + Math.random() * 1.6,
        size: 6 + Math.random() * 8,
        color: rand(COLORS),
        drift: (Math.random() - 0.5) * 160,
        round: Math.random() > 0.5,
      })),
    );
    if (navigator.vibrate) navigator.vibrate([40, 30, 40]);
    setTimeout(() => setConfetti([]), 4200);
  };

  const measure = () => {
    const d = cvs.current.getContext("2d").getImageData(0, 0, W, H).data;
    let clear = 0,
      total = 0;
    for (let i = 3; i < d.length; i += 64) {
      total++;
      if (d[i] < 128) clear++;
    }
    const v = clear / total;
    setPct(Math.min(100, Math.round((v / GOAL) * 100)));
    if (v >= GOAL) reveal();
  };

  const spark = (cx, cy) => {
    const el = document.createElement("span");
    el.className = "sp";
    el.textContent = rand(GLYPHS);
    el.style.cssText = `left:${cx}px;top:${cy}px;color:${rand(COLORS)};--dx:${(Math.random() - 0.5) * 70}px;--dy:${-20 - Math.random() * 45}px`;
    el.addEventListener("animationend", () => el.remove());
    sparks.current.appendChild(el);
  };

  const scratch = (e) => {
    if (!drawing.current || doneRef.current) return;
    const c = cvs.current,
      r = c.getBoundingClientRect(),
      x = c.getContext("2d");
    const cx = e.clientX - r.left,
      cy = e.clientY - r.top;
    const p = { x: cx * (W / r.width), y: cy * (H / r.height) };
    x.globalCompositeOperation = "destination-out";
    x.lineWidth = (BRUSH * (W / r.width)) / 2;
    x.lineCap = "round";
    x.lineJoin = "round";
    x.beginPath();
    x.moveTo((last.current || p).x, (last.current || p).y);
    x.lineTo(p.x, p.y);
    x.stroke();
    last.current = p;
    if (Math.hypot(cx - lastSpark.current.x, cy - lastSpark.current.y) > 22) {
      spark(cx, cy);
      lastSpark.current = { x: cx, y: cy };
    }
    const now = performance.now();
    if (now - lastCheck.current > 120) {
      lastCheck.current = now;
      measure();
    }
  };

  const end = () => {
    drawing.current = false;
    last.current = null;
    if (!doneRef.current) measure();
  };

  return (
    <section className="section scratch-sec">
      <h2 className="title">{t.heading}</h2>
      <p className="muted scratch-hint">{t.hint}</p>

      <div className={"scratch" + (done ? " is-done" : "")}>
        <div className="secret">
          <span className="secret-heart" aria-hidden="true">
            ♥
          </span>
          <p className="name">{t.message}</p>
          <p className="muted">{t.extra}</p>
        </div>
        <canvas
          ref={cvs}
          width={W}
          height={H}
          className={done ? "gone" : ""}
          onPointerDown={(e) => {
            drawing.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            scratch(e);
          }}
          onPointerMove={scratch}
          onPointerUp={end}
          onPointerCancel={end}
        />
        {!done && <div className="shine" aria-hidden="true" />}
        <div className="sparks" ref={sparks} aria-hidden="true" />
      </div>

      <div
        className="scratch-bar"
        role="progressbar"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow={pct}
      >
        <span style={{ width: pct + "%" }} />
      </div>
      <p className="muted scratch-pct">
        {done ? t.done : `${pct}% ${t.revealed}`}
      </p>

      <div className="btns">
        {done ? (
          <button className="btn ghost" onClick={reset}>
            {t.again}
          </button>
        ) : (
          <button className="btn ghost" onClick={reveal}>
            {t.skip}
          </button>
        )}
      </div>

      <div className="confetti" aria-hidden="true">
        {confetti.map((c) => (
          <i
            key={c.id}
            style={{
              left: c.left + "%",
              width: c.size,
              height: c.round ? c.size : c.size * 1.6,
              background: c.color,
              borderRadius: c.round ? "50%" : "2px",
              animationDuration: c.dur + "s",
              animationDelay: c.delay + "s",
              "--drift": c.drift + "px",
            }}
          />
        ))}
      </div>
    </section>
  );
}
