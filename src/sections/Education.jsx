import { GraduationCap, School } from "lucide-react";
import { useLang } from "../translations/LanguageContext";
import SectionTitle from "../components/SectionTitle";
import Reveal from "../components/Reveal";

export default function Education() {
  const { t } = useLang();
  return (
    <section id="education" className="section">
      <div className="container narrow">
        <SectionTitle title={t.education.title} subtitle={t.education.subtitle} />
        <div className="timeline">
          {t.education.items.map((item, index) => (
            <Reveal key={item.place} delay={index * 0.08}>
              <div className={`timeline-item ${index === 0 ? "current" : ""}`}>
                <span className="timeline-dot">{index === 0 ? <GraduationCap size={16} /> : <School size={16} />}</span>
                <div className="card">
                  <span className="period">{item.period}</span>
                  <h3>{item.title}</h3>
                  <p>{item.place}</p>
                  {item.note && <span className="badge">{item.note}</span>}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
