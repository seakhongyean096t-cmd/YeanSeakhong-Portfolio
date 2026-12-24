import { useLang } from "../translations/LanguageContext";

export default function LanguageSwitcher() {
  const { lang, setLang } = useLang();
  return (
    <div className="lang-switch" role="group" aria-label="Language">
      <button className={lang === "en" ? "active" : ""} onClick={() => setLang("en")} aria-pressed={lang === "en"}>EN</button>
      <button className={lang === "km" ? "active" : ""} onClick={() => setLang("km")} aria-pressed={lang === "km"} lang="km">ខ្មែរ</button>
    </div>
  );
}
