import Link from "next/link";
import { twinIdentity } from "@/content/twin";
import type { Metadata } from "next";
import { ResumeLink } from "@/components/resume-link";

const description = "Meet Alen P. Jose, a Toronto production manager whose work spans additive manufacturing, engineering, ERP implementation and shop-floor automation.";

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
        <p className="eyebrow">Production Manager · Toronto, Canada</p>
        <h1>{name}</h1>
        <p className="lede">{about.intro}</p>
        <div className="button-row">
          <ResumeLink className="button button-primary">Download résumé</ResumeLink>
          <Link className="button button-secondary" href="/work#career">Career history</Link>
        </div>
      </header>
      {about.story.map(({ heading, paragraphs, href, link }) => (
        <section className="about-story" key={href}>
          <h2>{heading}</h2>
          <div>
            {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <Link className="text-link" href={href}>{link} →</Link>
          </div>
        </section>
      ))}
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
        <p>If you’re hiring for a manufacturing team, I’d love to hear what you’re making and where production gets difficult.</p>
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
