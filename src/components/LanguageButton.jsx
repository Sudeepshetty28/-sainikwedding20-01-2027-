import { useLang } from "./LanguageContext.jsx";
// Top-right button. Shows the language you will switch TO.

export default function LanguageButton() {
  const { lang, toggle } = useLang();
  return (
    <button className="lang-btn" onClick={toggle}
      aria-label={lang === "en" ? "Switch to Kannada" : "Switch to English"}>
      {lang === "en" ? "ಕನ್ನಡ" : "English"}
    </button>
  );
}
