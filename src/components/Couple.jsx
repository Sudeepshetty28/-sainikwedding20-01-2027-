
import { useLang } from "./LanguageContext.jsx";

// SECTION 2: Wedding background + invitation text.
const TEXT = {
  en: {
    small: "Together with our families",
    title: "The Couple",
    line: "Two families, one blessing-filled beginning",
    invite: "request the pleasure of your company at the wedding of",
    names: "Deeksha & Sainik",
    dateText: "Wednesday, 20 January 2027",
    venue: "Bunt's Sangha, Perdoor",
  },
  kn: {
    small: "ನಮ್ಮ ಕುಟುಂಬಗಳೊಂದಿಗೆ",
    title: "ವಧು-ವರರು",
    line: "ಎರಡು ಕುಟುಂಬಗಳು, ಆಶೀರ್ವಾದಗಳಿಂದ ತುಂಬಿದ ಒಂದು ಹೊಸ ಆರಂಭ",
    invite: "ವಿವಾಹ ಮಹೋತ್ಸವಕ್ಕೆ ತಮ್ಮನ್ನು ಆದರದಿಂದ ಆಹ್ವಾನಿಸುತ್ತೇವೆ",
    names: "ದೀಕ್ಷಾ & ಸೈನಿಕ್",
    dateText: "ಬುಧವಾರ, 20 ಜನವರಿ 2027",
    venue: "ಬಂಟರ ಸಂಘ, ಪೆರ್ಡೂರು",
  },
};

export default function Couple() {
  const t = TEXT[useLang().lang];

  return (
    <section className="couple">
      <div className="pattern">
        <div className="toile" aria-hidden="true" />

        <article className="invite">
          <span className="invite-gem" aria-hidden="true">❖</span>

          <p className="invite-small">{t.small}</p>

          <h2 className="invite-title">{t.title}</h2>

          <p className="invite-line">{t.line}</p>

          <div className="invite-rule" aria-hidden="true">
            <span>♥</span>
          </div>

          <p className="invite-text">{t.invite}</p>

          <p className="invite-names">{t.names}</p>

          <div className="invite-when">
            <span>{t.dateText}</span>
            <span className="dot" aria-hidden="true">•</span>
            <span>{t.venue}</span>
          </div>
        </article>
      </div>
    </section>
  );
}
