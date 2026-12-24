import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useLang } from "../translations/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";

const SECTION_IDS = ["home", "about", "education", "skills", "certificates", "cv", "contact"];

export default function Navbar() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);       // is the mobile menu open?
  const [active, setActive] = useState("home");  // which section is on screen?
  const [scrolled, setScrolled] = useState(false);

  // On scroll: add a shadow and highlight the link of the section we are in.
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      let current = "home";
      SECTION_IDS.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkList = SECTION_IDS.map((id) => (
    <a key={id} href={`#${id}`} className={active === id ? "active" : ""} onClick={() => setOpen(false)}>
      {t.nav[id]}
    </a>
  ));

  return (
    <header className={`navbar glass ${scrolled ? "scrolled" : ""}`}>
      <div className="container nav-inner">
        <a href="#home" className="logo" aria-label="Yean Seakhong">YS</a>
        <nav className="nav-links" aria-label="Main">{linkList}</nav>
        <div className="nav-actions">
          <LanguageSwitcher />
          <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open}
                  aria-label={open ? t.nav.close : t.nav.menu}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav className="mobile-menu" aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}>
            <div className="container">{linkList}</div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
