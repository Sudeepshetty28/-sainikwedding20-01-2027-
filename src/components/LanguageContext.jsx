import { createContext, useContext, useEffect, useState } from "react";
// Holds the current language ("en" or "kn") for the whole site.
// Every component calls useLang() and picks its own text.

const LangContext = createContext({ lang: "en", toggle: () => {} });
export const useLang = () => useContext(LangContext);

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem("lang") === "kn" ? "kn" : "en"; } // default: English
    catch { return "en"; }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem("lang", lang); } catch {}
  }, [lang]);

  const toggle = () => setLang((l) => (l === "en" ? "kn" : "en"));
  return <LangContext.Provider value={{ lang, toggle }}>{children}</LangContext.Provider>;
}
