import { Eye, Download, Mail, MapPin } from "lucide-react";
import { useLang } from "../translations/LanguageContext";
import { links } from "../data/links";
import SectionTitle from "../components/SectionTitle";
import Button from "../components/Button";
import Reveal from "../components/Reveal";

export default function CV() {
  const { t } = useLang();
  const c = t.cv;
  return (
    <section id="cv" className="section alt">
      <div className="container narrow">
        <SectionTitle title={c.title} subtitle={c.subtitle} />
        <Reveal>
          <article className="cv-preview">
            <aside className="cv-side">
              <img src={links.photo} alt={t.hero.photoAlt} />
              <h4>{c.contactTitle}</h4>
              <p><Mail size={14} aria-hidden="true" /> <span className="break">{links.email}</span></p>
              <p><MapPin size={14} aria-hidden="true" /> {c.location}</p>
              <h4>{c.languagesTitle}</h4>
              {c.languages.map((l) => <p key={l}>{l}</p>)}
              <h4>{c.hobbiesTitle}</h4>
              <p>{t.about.hobbies.join(", ")}</p>
            </aside>
            <div className="cv-main">
              <h3>{t.hero.name}</h3>
              <p className="cv-role">{t.hero.role}</p>
              <h4>{c.summaryTitle}</h4>
              <p>{c.summary}</p>
              <h4>{c.educationTitle}</h4>
              <ul className="cv-list">
                {t.education.items.map((i) => (
                  <li key={i.place}><strong>{i.period}</strong><span>{i.place}</span></li>
                ))}
              </ul>
              <h4>{c.skillsTitle}</h4>
              <p>{c.skillsSummary}</p>
            </div>
          </article>
        </Reveal>
        <div className="btn-row center">
          <Button href={links.cv} icon={Eye}>{c.view}</Button>
          <Button href={links.cv} variant="outline" icon={Download} download="Yean-Seakhong-CV.pdf">{c.download}</Button>
        </div>
      </div>
    </section>
  );
}
