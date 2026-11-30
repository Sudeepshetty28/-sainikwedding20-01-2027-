import { useLang } from "./LanguageContext.jsx";
// SECTION 3: parents. Edit both languages below.
// introAfter: true puts the "Daughter of / Son of" line after the names.
const TEXT = {
  en: {
    title: "Our Families",
    introAfter: false,
    bride: { heading: "Deeksha", intro: "Daughter of", father: "Sri. Sundar Shetty", mother: "Smt. Lalitha Shetty", place: "Perdoor" },
    groom: { heading: "Sainik", intro: "Son of", father: "Sri. Kishan Shetty", mother: "Smt. Latha Shetty ", place: "Agumbe" },
  },
  kn: {
    title: "ನಮ್ಮ ಕುಟುಂಬಗಳು",
    introAfter: false,
    bride: { heading: "ದೀಕ್ಷಾ", intro: "ಪುತ್ರಿ", father: "ಶ್ರೀ ಸುಂದರ್ ಶೆಟ್ಟಿ", mother: "ಶ್ರೀಮತಿ ಲಲಿತಾ ಶೆಟ್ಟಿ", place: "ಪೆರ್ಡೂರು" },
    groom: { heading: "ಸೈನಿಕ್", intro: "ಪುತ್ರ", father: "ಶ್ರೀ ಕಿಶನ್ ಶೆಟ್ಟಿ", mother: "ಶ್ರೀಮತಿ ಲತಾ ಶೆಟ್ಟಿ", place: "ಆಗುಂಬೆ" },
  },
};

function FamilyCard({ p, after }) {
  const intro = <p className="f-intro">{p.intro}</p>;
  return (
    <article className="family">
      <h3 className="script sm f-heading">{p.heading}</h3>
      {!after && intro}
      <p className="f-name">{p.father}</p>
      <div className="f-amp" aria-hidden="true"><span>&amp;</span></div>
      <p className="f-name">{p.mother}</p>
      {after && intro}
      <p className="f-place">{p.place}</p>
    </article>
  );
}

const HEART_PATH =
  "M23.6 0c-2.9 0-5.4 1.5-7.6 4.1C13.8 1.5 11.3 0 8.4 0 3.6 0 0 3.8 0 8.6c0 9.3 10.2 14.6 15.2 19.6a1.1 1.1 0 0 0 1.6 0C21.8 23.2 32 17.9 32 8.6 32 3.8 28.4 0 23.6 0z";

function Heart() {
  return (
    <div className="f-heart" aria-hidden="true">
      <span className="f-ring" />
      <svg className="f-heart-main" viewBox="0 0 32 29" width="56" height="51">
        <defs>
          <linearGradient id="hg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ff4d5e" />
            <stop offset="1" stopColor="#d90429" />
          </linearGradient>
        </defs>
        <path fill="url(#hg)" stroke="#ffffff" strokeWidth="1.2" d={HEART_PATH} />
      </svg>
      <svg className="f-mini m1" viewBox="0 0 32 29" width="14"><path fill="#ff4d5e" d={HEART_PATH} /></svg>
      <svg className="f-mini m2" viewBox="0 0 32 29" width="10"><path fill="#e63946" d={HEART_PATH} /></svg>
      <svg className="f-mini m3" viewBox="0 0 32 29" width="12"><path fill="#d90429" d={HEART_PATH} /></svg>
    </div>
  );
}

export default function Families() {
  const t = TEXT[useLang().lang];
  return (
    <section className="section">
      <h2 className="title">{t.title}</h2>
      <div className="families">
        <FamilyCard p={t.groom} after={t.introAfter} />
         <FamilyCard p={t.bride} after={t.introAfter} />
        <Heart />
      </div>
    </section>
  );
}
