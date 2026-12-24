import { ArrowUp } from "lucide-react";
import { useLang } from "../translations/LanguageContext";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} {t.hero.name}. {t.footer.rights}</p>
        <a href="#home" className="to-top"><ArrowUp size={16} aria-hidden="true" /> {t.footer.top}</a>
      </div>
    </footer>
  );
}
