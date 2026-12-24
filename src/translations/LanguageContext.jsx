import { createContext, useContext, useEffect, useState } from "react";
import en from "./en";
import km from "./km";

const dictionaries = { en, km };
const LanguageContext = createContext();

// Wrap the whole app with this. Any component can then call useLang()
// to get the current language (lang), a setter (setLang), and the texts (t).
export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem("lang") === "km" ? "km" : "en"; } // English is the default
    catch { return "en"; }
  });

  // Save the choice and tell the browser/CSS which language is active.
  useEffect(() => {
    try { localStorage.setItem("lang", lang); } catch { /* ignore */ }
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: dictionaries[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLang = () => useContext(LanguageContext);
