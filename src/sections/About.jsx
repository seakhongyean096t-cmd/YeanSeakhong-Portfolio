import { Target, Lightbulb, Heart } from "lucide-react";
import { useLang } from "../translations/LanguageContext";
import SectionTitle from "../components/SectionTitle";
import Reveal from "../components/Reveal";

export default function About() {
  const { t } = useLang();
  const a = t.about;
  return (
    <section id="about" className="section alt">
      <div className="container">
        <SectionTitle title={a.title} subtitle={a.subtitle} />
        <div className="about-grid">
          <Reveal className="about-text">
            <p>{a.p1}</p><p>{a.p2}</p><p>{a.p3}</p>
          </Reveal>
          <div className="about-cards">
            <Reveal delay={0.05}>
              <div className="card">
                <h3><Lightbulb size={18} aria-hidden="true" /> {a.interestsTitle}</h3>
                <ul className="check-list">{a.interests.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="card">
                <h3><Target size={18} aria-hidden="true" /> {a.goalTitle}</h3>
                <p>{a.goal}</p>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="card">
                <h3><Heart size={18} aria-hidden="true" /> {a.hobbiesTitle}</h3>
                <div className="tags">{a.hobbies.map((h) => <span key={h} className="tag">{h}</span>)}</div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
