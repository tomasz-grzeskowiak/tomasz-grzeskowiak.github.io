import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Mail } from "lucide-react";
import { profile } from "../data";
import Reveal from "./Reveal";
import Orbit from "./Orbit";
import { underlined } from "./Underline";
import { t } from "../i18n";

function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="contact-mail"
      onClick={async () => {
        try { await navigator.clipboard.writeText(email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { window.location.href = "mailto:" + email; }
      }}
    >
      {email} {copied ? <><Check size={14} />{" "}{t("Copied")}</> : <Copy size={14} />}
    </button>
  );
}

// Contact card shown at the end of every page.
export default function Contact() {
  return (
    <Reveal>
      <section id="contact" className="card contact phthalo">
        <div className="contact-glow" aria-hidden="true" />
        <Orbit className="contact-orbit" />
        <div>
          <span className="eyebrow">{t("CONTACT")}</span>
          <h2>{underlined("Let’s build <u>something</u>.")}</h2>
          <p>{t("Open to work in data, AI and enterprise automation.")}</p>
          {profile.email && <CopyEmail email={profile.email} />}
        </div>
        <div className="actions">
          {profile.email && (
            <a className="button primary dark" href={"mailto:" + profile.email}><Mail size={16} />{" "}{t("Email")}</a>
          )}
          {profile.cv && (
            <a className="button" href={profile.cv} download="Tomasz_Grzeskowiak_CV.pdf"><Download size={15} />{" "}{t("CV (PDF)")}</a>
          )}
          {profile.linkedin && (
            <a className="button" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} /></a>
          )}
          {profile.github && (
            <a className="button" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={15} /></a>
          )}
        </div>
      </section>
    </Reveal>
  );
}
