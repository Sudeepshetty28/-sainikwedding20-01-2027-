import { useEffect, useState } from "react";
import { useLang } from "./LanguageContext.jsx";
// SECTION 5: live countdown.
// Set the wedding date and time below. "+05:30" fixes it to Indian time,
// so visitors in any country see the correct countdown.
const TARGET = new Date("2027-01-20T09:00:00+05:30");

const TEXT = {
  en: { title: "Counting the days", days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds",
        started: "The celebration has begun. Thank you for your blessings!" },
  kn: { title: "ದಿನಗಣನೆ", days: "ದಿನಗಳು", hours: "ಗಂಟೆಗಳು", minutes: "ನಿಮಿಷಗಳು", seconds: "ಸೆಕೆಂಡುಗಳು",
        started: "ಸಮಾರಂಭ ಆರಂಭವಾಗಿದೆ. ನಿಮ್ಮ ಆಶೀರ್ವಾದಕ್ಕೆ ಧನ್ಯವಾದಗಳು!" },
};

const calc = () => {
  const s = Math.max(0, Math.floor((TARGET.getTime() - Date.now()) / 1000));
  return {
    over: s === 0,
    days: Math.floor(s / 86400),
    hours: Math.floor(s / 3600) % 24,
    minutes: Math.floor(s / 60) % 60,
    seconds: s % 60,
  };
};

export default function Countdown() {
  const t = TEXT[useLang().lang];
  const [time, setTime] = useState(calc());

  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="section">
      <h2 className="title">{t.title}</h2>
      {time.over ? (
        <p className="name">{t.started}</p>
      ) : (
        <div className="count">
          {["days", "hours", "minutes", "seconds"].map((key) => (
            <div key={key} className="box">
              <b>{String(time[key]).padStart(2, "0")}</b>
              <span>{t[key]}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
