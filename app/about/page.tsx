import Link from "next/link";
import { twinIdentity } from "@/content/twin";
import type { Metadata } from "next";
import { ResumeLink } from "@/components/resume-link";

const description = "Alen P. Jose on curiosity, learning from people on the production floor, and what studying software and AI has taught him about his own assumptions.";

export const metadata: Metadata = {
  title: "About",
  description,
  openGraph: { title: "About | Alen P. Jose", description },
};

export default function AboutPage() {
  const { about, credentials, name } = twinIdentity;
  return <>
    <article className="about-page page-section">
      <header>
        <p className="eyebrow">About {name}</p>
        <h1>{about.title}</h1>
      </header>
      <div className="about-essay">
        {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <div className="button-row">
          <Link className="text-link" href="/work#career">Career history →</Link>
          <ResumeLink className="text-link">Download résumé ↓</ResumeLink>
        </div>
      </div>
    </article>
    <section className="page-section about-credentials" aria-labelledby="credentials-heading">
      <h2 id="credentials-heading">Education and professional development</h2>
      <div className="credentials-grid">
        {credentials.map(([title, note]) => (
          <div key={title}><strong>{title}</strong><span>{note}</span></div>
        ))}
      </div>
    </section>
    <section className="contact-band page-section" id="contact">
      <div>
        <h2>Let’s talk</h2>
        <p>What are you trying to figure out? I’d be glad to compare notes.</p>
      </div>
      <div className="contact-links">
        <a href="mailto:alenpjose@gmail.com">alenpjose@gmail.com</a>
        <a href="https://www.linkedin.com/in/alenpjose" target="_blank" rel="noreferrer">LinkedIn <span className="outbound" aria-hidden="true">→</span></a>
        <a href="https://github.com/alenpjose" target="_blank" rel="noreferrer">GitHub <span className="outbound" aria-hidden="true">→</span></a>
        <ResumeLink>Résumé ↓</ResumeLink>
      </div>
    </section>
  </>;
}
