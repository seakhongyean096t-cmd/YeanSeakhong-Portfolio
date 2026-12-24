import { Code2, Layout, Database, Wrench, Cpu } from "lucide-react";
import { useLang } from "../translations/LanguageContext";

const icons = { Code2, Layout, Database, Wrench, Cpu };

// Shows one group of skills. Each skill has 3 dots: filled dots = level.
export default function SkillCard({ group }) {
  const { t } = useLang();
  const Icon = icons[group.icon];
  return (
    <div className="card skill-card">
      <div className="skill-head">
        <span className="icon-badge"><Icon size={20} aria-hidden="true" /></span>
        <h3>{t.skills.groups[group.id]}</h3>
      </div>
      <ul>
        {group.items.map((item) => (
          <li key={item.name ?? item.key}>
            <span className="skill-name">{item.name ?? t.skills.cs[item.key]}</span>
            <span className="skill-level">
              <span className="dots" aria-hidden="true">
                {[1, 2, 3].map((n) => <i key={n} className={n <= item.level ? "on" : ""} />)}
              </span>
              <span>{t.skills.levels[item.level]}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
