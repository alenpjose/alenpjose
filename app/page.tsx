import Link from "next/link";
import { EntryCard } from "@/components/entry-card";
import { ProfessionalTwin } from "@/components/professional-twin";
import { ResumeLink } from "@/components/resume-link";
import { projectEntries } from "@/content/projects";
import { workEntries } from "@/content/work";

export default function Home() {
  const featuredWork = workEntries.find((entry) => entry.featured)!;
  const featuredProject = projectEntries.find((entry) => entry.featured)!;
  const flagshipHref = `/work/${featuredWork.slug}`;

  return (
    <>
      <section className="home-hero page-section">
        <h1>Keeping additive production moving</h1>
        <p className="lede">I run additive manufacturing production at Designfusion. Keeping a delivery on track often means lining up what we can build with what a supplier can deliver. Problems like that got me building tools for the shop floor.</p>
        <div className="button-row">
          <Link className="button button-primary" href={flagshipHref}>See the ERP rollout</Link>
          <ResumeLink className="button button-secondary">Download résumé</ResumeLink>
        </div>
      </section>

      <section className="page-section selected-work" aria-labelledby="selected-work-heading">
        <h2 id="selected-work-heading">Selected work</h2>
        <div className="card-grid">
          <EntryCard href={flagshipHref} eyebrow={featuredWork.status} title={featuredWork.title} summary="Before I chose an ERP, I put a smaller system to work on the floor to see what held up across shifts." topics={featuredWork.topics} heading="h3" />
          <EntryCard href={`/projects/${featuredProject.slug}`} eyebrow={featuredProject.status} title={featuredProject.title} summary={featuredProject.summary} topics={featuredProject.topics} heading="h3" />
        </div>
      </section>

      <ProfessionalTwin />

      <section className="contact-band page-section" id="contact">
        <div>
          <h2>What are you working on?</h2>
          <p>If you’re working through a production bottleneck or trying to make a tool fit the way your floor actually works, I’d like to hear what you’ve tried.</p>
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
