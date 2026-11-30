import { useLang } from "./LanguageContext.jsx";
// SECTION 1: Ganesha, names, date, venue. Edit both languages below.
const TEXT = {
  en: {
    blessing: "|| Shri Ganeshaya Namah ||",
    bride: "Deeksha",
    groom: "Sainik",
    and: "Weds",
    dateText: "Wed, 20/01/2027",
    at: "at",
    venue: "Buntara Bhavana, Perdoor",
  },
  kn: {
    blessing: "|| ಶ್ರೀ ಗಣೇಶಾಯ ನಮಃ ||",
    bride: "ದೀಕ್ಷಾ",
    groom: "ಸೈನಿಕ್",
    and: "ಮತ್ತು",
    dateText: "ಬುಧ,  ೨೦/೦೧/೨೦೨೭",
    at: "ಸ್ಥಳ:",
    venue: " ಬಂಟರ ಭವನ, ಪೆರ್ಡೂರು",
  },
};

export default function Hero() {
  const { lang } = useLang();
  const t = TEXT[lang];
  const hide = (e) => (e.currentTarget.style.display = "none");
  return (
    <section className="hero">
      <div className="torana" aria-hidden="true" />
      <img
        className="ganesha"
        src="/images/ganesha.png"
        alt="Lord Ganesha"
        onError={hide}
      />
      <p className="blessing">{t.blessing}</p>
      <h1 className="script">{t.bride}</h1>
      <p className="and">{t.and}</p>
      <h1 className="script">{t.groom}</h1>
      <p className="date">{t.dateText}</p>
      <p className="at">
        <i>{t.at}</i>&nbsp;&nbsp;{t.venue}
      </p>{" "}
            <img className="orn" src="/images/scene.png" alt="" onError={hide} />

      <img className="orn" src="/images/divider.png" alt="" onError={hide} />
    </section>
  );
}
