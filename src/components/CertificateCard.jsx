import { useLang } from "../translations/LanguageContext";

export default function CertificateCard({ cert, onOpen }) {
  const { t } = useLang();
  return (
    <button className="card cert-card" onClick={() => onOpen(cert)} aria-label={`${t.certificates.view}: ${cert.name}`}>
      <img src={cert.image} alt={cert.name} loading="lazy" />
      <div className="cert-info">
        <h3>{cert.name}</h3>
        <p>{cert.organization}</p>
        <small>{cert.date}</small>
      </div>
    </button>
  );
}
