import { useEffect, useState } from "react";
import { Award, X } from "lucide-react";
import { useLang } from "../translations/LanguageContext";
import { certificates } from "../data/certificates";
import SectionTitle from "../components/SectionTitle";
import CertificateCard from "../components/CertificateCard";

export default function Certificates() {
  const { t } = useLang();
  const [selected, setSelected] = useState(null); // the certificate shown in the big preview

  // Close the preview with the Escape key.
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="certificates" className="section">
      <div className="container">
        <SectionTitle title={t.certificates.title} subtitle={t.certificates.subtitle} />
        {certificates.length === 0 ? (
          <div className="empty glass">
            <Award size={36} aria-hidden="true" />
            <h3>{t.certificates.emptyTitle}</h3>
            <p>{t.certificates.emptyText}</p>
          </div>
        ) : (
          <div className="grid-3">
            {certificates.map((c) => <CertificateCard key={c.id} cert={c} onOpen={setSelected} />)}
          </div>
        )}
      </div>
      {selected && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={selected.name} onClick={() => setSelected(null)}>
          <button className="lightbox-close" onClick={() => setSelected(null)} aria-label={t.certificates.close}><X size={22} /></button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={selected.image} alt={selected.name} />
            <figcaption>{selected.name} · {selected.organization} · {selected.date}</figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
