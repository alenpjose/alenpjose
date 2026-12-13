import Image from "next/image";
import { FactoryFloor } from "@/components/factory-floor";
import { twinIdentity } from "@/content/twin";
import Link from "next/link";
import { EntryCard } from "@/components/entry-card";
import { ProfessionalTwin } from "@/components/professional-twin";
import { ResumeLink } from "@/components/resume-link";
import { automationProjects } from "@/content/automation";
import { projectEntries } from "@/content/projects";
import { workEntries } from "@/content/work";

export default function Home() {
  const featuredWork = workEntries.find((entry) => entry.featured)!;
  const featuredProject = projectEntries.find((entry) => entry.featured)!;
  const flagshipHref = `/work/${featuredWork.slug}`;

  return (
    <>
      <section className="home-hero page-section">
        <div>
          <p className="eyebrow">Production Manager · Toronto, Canada</p>
          <h1>I lead manufacturing operations and build the systems behind them.</h1>
          <p className="lede">At Designfusion, my team produces approximately 70,000 parts a year across several additive manufacturing technologies. I manage scheduling, staffing, supplier coordination and quality.</p>
          <div className="button-row">
            <Link className="button button-primary" href={flagshipHref}>See the ERP rollout</Link>
            <ResumeLink className="button button-secondary">Download résumé</ResumeLink>
            <a className="text-link" href="https://www.linkedin.com/in/alenpjose">LinkedIn <span className="outbound" aria-hidden="true">→</span></a>
          </div>
        </div>
        <FactoryFloor />
      </section>

      <section className="page-section selected-work" aria-labelledby="selected-work-heading">
        <h2 id="selected-work-heading">Selected case studies</h2>
        <article className="spotlight">
          <div>
            <p className="eyebrow">{featuredWork.status}</p>
            <h3>{featuredWork.title}</h3>
            <p>{featuredWork.cardSummary}</p>
            <Link className="text-link" href={flagshipHref}>Explore the Phasio rollout →</Link>
          </div>
          {featuredWork.media?.kind === "video" && (
            <figure>
              <video controls playsInline preload="none" poster={featuredWork.media.poster}
                src={featuredWork.media.src} aria-label={featuredWork.media.alt} />
              <figcaption>{featuredWork.media.caption}</figcaption>
            </figure>
          )}
        </article>
        <div className="case-list">
          {workEntries.filter(entry => !entry.featured).map(entry => (
            <Link key={entry.slug} href={`/work/${entry.slug}`}>
              <h3>{entry.title}</h3>
              <p>{entry.cardSummary}</p>
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="page-section automation" id="automation" aria-labelledby="automation-heading">
        <h2 id="automation-heading">AI and automation on the shop floor</h2>
        <div className="automation-grid">
          {automationProjects.map(({ method, title, description, decision }) => (
            <article key={method}>
              <p className="eyebrow">{method}</p>
              <h3>{title}</h3>
              <p>{description}</p>
              <p>{decision}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section career">
        <h2>Career progression</h2>
        <div>
          {twinIdentity.progression.map(item => (
            <article key={item.title}>
              <p className="eyebrow">{item.date}</p>
              <h3>{item.title}</h3>
              <p>{item.place}</p>
            </article>
          ))}
        </div>
        <Link className="text-link" href="/work#career">See responsibilities by role →</Link>
      </section>

      <section className="page-section experiments">
        <h2>Independent projects</h2>
        <div>
          <EntryCard href={`/projects/${featuredProject.slug}`} eyebrow={featuredProject.status} title={featuredProject.title} summary={featuredProject.summary} topics={featuredProject.topics} heading="h3" />
          {featuredProject.media?.sources?.[0] && (
            <Image src={featuredProject.media.sources[0]} width={1536} height={752} alt={featuredProject.media.alt} />
          )}
        </div>
        <Link className="text-link" href="/projects">All independent projects →</Link>
      </section>

      <ProfessionalTwin />

      <section className="contact-band page-section" id="contact">
        <div>
          <h2>Let’s talk manufacturing and technology.</h2>
          <p>I’d like to hear from teams looking for experience in production leadership, manufacturing systems or shop-floor automation.</p>
        </div>
        <div className="contact-links">
          <a href="mailto:alenpjose@gmail.com">alenpjose@gmail.com</a>
          <a href="https://www.linkedin.com/in/alenpjose" target="_blank" rel="noreferrer">LinkedIn <span className="outbound" aria-hidden="true">→</span></a>
          <a href="https://github.com/alenpjose" target="_blank" rel="noreferrer">GitHub <span className="outbound" aria-hidden="true">→</span></a>
          <ResumeLink>Résumé ↓</ResumeLink>
        </div>
      </section>
    </>
  );
}
