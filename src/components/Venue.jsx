import { useLang } from "./LanguageContext.jsx";
// SECTION 4: location and calendar.
// Shared values (same in both languages):
const SHARED = {
  mapUrl: "https://maps.app.goo.gl/ysFYaraNKTG5hB8s8", // your Google Maps link
  startISO: "20270120T090000", // wedding start: YYYYMMDDTHHMMSS
  endISO: "20270120T130000",   // wedding end
};
const TEXT = {
  en: {
    title: "Venue",
    eventTitle: "Wedding of Deeksha and Sainik",
    venueName: "Buntara Bhavana, Perdoor",
    address: "Perdoor",
    directions: "Get Directions",
    google: "Add to Google Calendar",
  },
  kn: {
    title: "ಸ್ಥಳ",
    eventTitle: "ದೀಕ್ಷಾ ಮತ್ತು ಸೈನಿಕ್ ವಿವಾಹ",
    venueName: " ಬಂಟರ ಭವನ, ಪೆರ್ಡೂರು",
    address: "ಪೆರ್ಡೂರು",
    directions: "ದಾರಿ ತೋರಿಸಿ",
    google: "ಗೂಗಲ್ ಕ್ಯಾಲೆಂಡರ್‌ಗೆ ಸೇರಿಸಿ",
  },
};

export default function Venue() {
  const t = TEXT[useLang().lang];
  const place = `${t.venueName}, ${t.address}`;

  const googleLink =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    `&text=${encodeURIComponent(t.eventTitle)}` +
    `&dates=${SHARED.startISO}/${SHARED.endISO}` +
    `&location=${encodeURIComponent(place)}`;

  return (
    <section className="section alt">
      <h2 className="title">{t.title}</h2>
      <p className="name">{t.venueName}</p>
      <p className="muted">{t.address}</p>
      <div className="btns">
        <a className="btn" href={SHARED.mapUrl} target="_blank" rel="noreferrer">{t.directions}</a>
        <a className="btn ghost" href={googleLink} target="_blank" rel="noreferrer">{t.google}</a>
      </div>
    </section>
  );
}
