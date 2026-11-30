import { useLang } from "./LanguageContext.jsx";
// SECTION 6: schedule and notes. Add / remove rows freely (keep both languages in sync).
const TEXT = {
  en: {
    title: "Celebration Details",
    events: [
      { name: "Muhurtham", time: "12.05 PM", note: "The wedding ceremony" },
      { name: "Lunch", time: "12:30 PM", note: "Traditional feast" },
    ],
    notes: [
      "Parking is available near the venue.",
     
    ],
  },
  kn: {
    title: "ಸಮಾರಂಭದ ವಿವರಗಳು",
    events: [
      { name: "ಮುಹೂರ್ತ", time: "ಮಧ್ಯಾಹ್ನ 12:05 ಗಂಟೆಗೆ", note: "ವಿವಾಹ ಸಮಾರಂಭ" },
      { name: "ಭೋಜನ", time: "ಮಧ್ಯಾಹ್ನ 12:30 ಗಂಟೆಗೆ", note: "ಸಾಂಪ್ರದಾಯಿಕ ಊಟ" },
    ],
    notes: [
      "ಸ್ಥಳದ ಬಳಿ ವಾಹನ ನಿಲುಗಡೆ ಲಭ್ಯವಿದೆ.",
      
    ],
  },
};

export default function MoreDetails() {
  const t = TEXT[useLang().lang];
  return (
    <section className="section alt">
      <h2 className="title">{t.title}</h2>
      <ul className="events">
        {t.events.map((e) => (
          <li key={e.name}>
            <span className="name">{e.name}</span>
            <span>{e.time}</span>
            <span className="muted">{e.note}</span>
          </li>
        ))}
      </ul>
      {t.notes.map((n) => <p key={n} className="muted">{n}</p>)}
    </section>
  );
}
