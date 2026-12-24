import { useLang } from "../translations/LanguageContext";
import { skillGroups } from "../data/skills";
import SectionTitle from "../components/SectionTitle";
import SkillCard from "../components/SkillCard";
import Reveal from "../components/Reveal";

export default function Skills() {
  const { t } = useLang();
  return (
    <section id="skills" className="section alt">
      <div className="container">
        <SectionTitle title={t.skills.title} subtitle={t.skills.subtitle} />
        <div className="grid-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.id} delay={i * 0.05}><SkillCard group={group} /></Reveal>
          ))}
        </div>
        <p className="note">{t.skills.note}</p>
      </div>
    </section>
  );
}
