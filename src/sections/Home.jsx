import { motion } from "framer-motion";
import { Eye, Download, Github, Facebook } from "lucide-react";
import { useLang } from "../translations/LanguageContext";
import { links } from "../data/links";
import Button from "../components/Button";

export default function Home() {
  const { t } = useLang();
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <motion.div className="hero-text" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="hero-greeting">{t.hero.greeting}</p>
          <h1>{t.hero.name}</h1>
          <p className="hero-role">{t.hero.role}</p>
          <p className="hero-intro">{t.hero.intro}</p>
          <div className="btn-row">
            <Button href={links.cv} icon={Eye}>{t.hero.viewCv}</Button>
            <Button href={links.cv} variant="outline" icon={Download} download="Yean-Seakhong-CV.pdf">{t.hero.downloadCv}</Button>
          </div>
          <div className="btn-row social">
            <Button href={links.github} variant="ghost" icon={Github}>{t.hero.github}</Button>
            <Button href={links.facebook} variant="ghost" icon={Facebook}>{t.hero.facebook}</Button>
          </div>
        </motion.div>
        <motion.div className="hero-photo" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.15 }}>
          <div className="photo-ring"><img src={links.photo} alt={t.hero.photoAlt} /></div>
        </motion.div>
      </div>
    </section>
  );
}
