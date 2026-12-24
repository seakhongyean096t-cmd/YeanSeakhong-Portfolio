import { useState } from "react";
import { Mail, MapPin, Github, Facebook, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { useLang } from "../translations/LanguageContext";
import { links } from "../data/links";
import SectionTitle from "../components/SectionTitle";
import Button from "../components/Button";
import Reveal from "../components/Reveal";

const empty = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const { t } = useLang();
  const c = t.contact;
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});   // error KEYS (translated when shown)
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
  };

  // Returns an object like { email: "invalidEmail" }. Empty object = form is valid.
  const validate = () => {
    const e = {};
    const v = (k) => form[k].trim();
    if (!v("name")) e.name = "required"; else if (v("name").length < 2) e.name = "nameShort";
    if (!v("email")) e.email = "required"; else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) e.email = "invalidEmail";
    if (!v("subject")) e.subject = "required"; else if (v("subject").length < 3) e.subject = "subjectShort";
    if (!v("message")) e.message = "required"; else if (v("message").length < 10) e.message = "messageShort";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) return;

    // No form service configured yet? Fall back to the visitor's email app.
    if (!links.formEndpoint) {
      const body = `${form.message}\n\n${form.name} (${form.email})`;
      window.location.href = `mailto:${links.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(links.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setForm(empty);
    } catch {
      setStatus("error");
    }
  };

  const field = (name, label, placeholder, type = "text") => (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      {name === "message" ? (
        <textarea id={name} name={name} rows="5" value={form[name]} onChange={handleChange} placeholder={placeholder}
                  aria-invalid={!!errors[name]} />
      ) : (
        <input id={name} name={name} type={type} value={form[name]} onChange={handleChange} placeholder={placeholder}
               aria-invalid={!!errors[name]} autoComplete={name === "name" ? "name" : name === "email" ? "email" : "off"} />
      )}
      {errors[name] && <span className="field-error" role="alert">{c.errors[errors[name]]}</span>}
    </div>
  );

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionTitle title={c.title} subtitle={c.subtitle} />
        <div className="contact-grid">
          <Reveal>
            <form className="card form" onSubmit={handleSubmit} noValidate>
              {field("name", c.name, c.namePh)}
              {field("email", c.email, c.emailPh, "email")}
              {field("subject", c.subject, c.subjectPh)}
              {field("message", c.message, c.messagePh)}
              <Button type="submit" icon={Send} disabled={status === "sending"}>
                {status === "sending" ? c.sending : c.send}
              </Button>
              {!links.formEndpoint && <p className="hint">{c.mailtoInfo}</p>}
              {status === "success" && <p className="alert ok" role="status"><CheckCircle2 size={18} /> {c.success}</p>}
              {status === "error" && <p className="alert bad" role="alert"><AlertCircle size={18} /> {c.error}</p>}
            </form>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="card contact-info">
              <h3>{c.infoTitle}</h3>
              <a href={`mailto:${links.email}`}><Mail size={18} aria-hidden="true" /><span><small>{c.emailLabel}</small>{links.email}</span></a>
              <p className="contact-row"><MapPin size={18} aria-hidden="true" /><span><small>{c.locationLabel}</small>{c.location}</span></p>
              <a href={links.github} target="_blank" rel="noopener noreferrer"><Github size={18} aria-hidden="true" /><span><small>GitHub</small>{links.github.replace("https://", "")}</span></a>
              <a href={links.facebook} target="_blank" rel="noopener noreferrer"><Facebook size={18} aria-hidden="true" /><span><small>Facebook</small>{links.facebook.replace("https://www.", "")}</span></a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
