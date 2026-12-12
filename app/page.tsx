import Link from "next/link";
import { EntryCard } from "@/components/entry-card";
import { ProfessionalTwin } from "@/components/professional-twin";
import { ResumeLink } from "@/components/resume-link";
import { projectEntries } from "@/content/projects";
import { twinIdentity } from "@/content/twin";
import { workEntries } from "@/content/work";

export default function Home() {
  const featuredWork = workEntries.find((entry) => entry.featured)!;
  const featuredProject = projectEntries.find((entry) => entry.featured)!;
  const flagshipHref = `/work/${featuredWork.slug}`;

  return (
    <>
      <section className="home-hero page-section">
        <h1>Additive manufacturing operations leadership</h1>
        <p className="lede">{twinIdentity.homeIntro}</p>
        <div className="button-row">
          <Link className="button button-primary" href={flagshipHref}>See the ERP rollout</Link>
          <ResumeLink className="button button-secondary">Download résumé</ResumeLink>
        </div>
      </section>

      <section className="page-section selected-work" aria-labelledby="selected-work-heading">
        <h2 id="selected-work-heading">Selected work</h2>
        <div className="card-grid">
          <EntryCard href={flagshipHref} eyebrow={featuredWork.status} title={featuredWork.title} summary={featuredWork.summary} topics={featuredWork.topics} heading="h3" />
          <EntryCard href={`/projects/${featuredProject.slug}`} eyebrow={featuredProject.status} title={featuredProject.title} summary={featuredProject.summary} topics={featuredProject.topics} heading="h3" />
        </div>
      </section>

      <ProfessionalTwin />

      <section className="page-section two-column-intro">
        <div>
          <h2>From applications to production leadership</h2>
        </div>
        <div className="prose-stack">
          {twinIdentity.homeProgression.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <Link className="text-link" href="/work">Explore the work →</Link>
        </div>
      </section>

      <section className="page-section">
        <h2>Operating approach</h2>
        <p>Identify gaps, test assumptions, and use the evidence to improve how the work is done.</p>
        <Link className="text-link" href="/about">More about the approach →</Link>
      </section>

      <section className="contact-band page-section" id="contact">
        <div>
          <h2>Contact</h2>
          <p>For conversations about additive manufacturing, production systems, and technical implementation.</p>
        </div>
        <div className="contact-links">
          <a href="mailto:alenpjose@gmail.com">alenpjose@gmail.com</a>
          <a href="https://www.linkedin.com/in/alenpjose" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href="https://github.com/alenpjose" target="_blank" rel="noreferrer">GitHub ↗</a>
          <ResumeLink>Résumé ↓</ResumeLink>
        </div>
      </section>
    </>
  );
}
