
import { useLang } from "./LanguageContext.jsx";

// SECTION 8: closing blessing. Edit the text in both languages below.
const TEXT = {
  en: {
    small: "With joy in our hearts, we await",
    script: "your presence and blessings",
    title: "Shubhamastu",
    names: "Sainik & Deeksha",
    families: "and their families",
  },
  kn: {
    small: "ಹರ್ಷಭರಿತ ಹೃದಯದಿಂದ ನಾವು ಕಾಯುತ್ತಿದ್ದೇವೆ",
    script: "ನಿಮ್ಮ ಉಪಸ್ಥಿತಿ ಮತ್ತು ಆಶೀರ್ವಾದಕ್ಕಾಗಿ",
    title: "ಶುಭಮಸ್ತು",
    names: "ಸೈನಿಕ್ ಮತ್ತು ದೀಕ್ಷಾ",
    families: "ಹಾಗೂ ಅವರ ಕುಟುಂಬದವರು",
  },
};

export default function Closing() {
const { lang } = useLang();
const t = TEXT[lang];
  const hide = (e) => (e.currentTarget.style.display = "none");

  return (
    <>
      <section className="closing">
        <div className="closing-text">
          <img className="ganesha" src="/images/ganesha.png" alt="Lord Ganesha" onError={hide} />
          <p className="closing-small">{t.small}</p>
          <p className="closing-script">{t.script}</p>
          <p className="closing-title">{t.title}</p>
          <h2 className="script closing-names">{t.names}</h2>
          <p className="muted">{t.families}</p>
        </div>

        <div className="closing-art">
          <img className="parrot" src="/images/parrot.png" alt="" aria-hidden="true" onError={hide} />
          <img className="scene" src="/images/closing.webp" alt="" onError={hide} />
        </div>
      </section>

      <footer className="closing-credit">
  <p className={`credit-label ${lang === "en" ? "credit-en" : ""}`}>
    A CREATION BY
  </p>

  <h3 className={lang === "en" ? "credit-en" : ""}>
    Sudeep Shetty
  </h3>

  <p className={`credit-role ${lang === "en" ? "credit-en" : ""}`}>
    Web Developer | Creative Developer
  </p>

  <div className="credit-line"></div>
</footer>
    </>
  );
}
