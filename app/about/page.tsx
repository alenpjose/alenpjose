import { twinIdentity } from "@/content/twin";
import type { Metadata } from "next";
import { ResumeLink } from "@/components/resume-link";

export const metadata: Metadata = { title: "About", description: "How Alen P. Jose uses what happens on the production floor to improve the tools people use.", openGraph: { title: "About | Alen P. Jose", description: "How a production slip helped shape the way Alen tests software for the floor." } };

export default function AboutPage() {
  return <>
    <article className="about-page page-section"><header><p className="eyebrow">About</p><h1>What a clean demo misses</h1></header><div className="about-prose">{twinIdentity.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></article>
    <section className="page-section" aria-labelledby="credentials-heading"><p className="eyebrow">Background</p><h2 id="credentials-heading">Education and professional development.</h2><div className="credentials-grid">{twinIdentity.credentials.map(([title, note]) => <div key={title}><strong>{title}</strong><span>{note}</span></div>)}</div></section>
    <section className="contact-band page-section" id="contact"><div><h2>What surprised you on the floor?</h2><p>If a sample build or a tool trial ever changed your mind about a process, I’d enjoy comparing notes.</p></div><div className="contact-links"><a href="mailto:alenpjose@gmail.com">alenpjose@gmail.com</a><a href="https://www.linkedin.com/in/alenpjose" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/alenpjose" target="_blank" rel="noreferrer">GitHub ↗</a><ResumeLink>Résumé ↓</ResumeLink></div></section>
  </>;
}
