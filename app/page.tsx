import { automationProjects } from "@/content/automation";
import { twinIdentity } from "@/content/twin";
import { ProductionMap } from "@/components/production-map";
import { publishedArticles } from "@/content/writing";
import Link from "next/link";
import { ProfessionalTwin } from "@/components/professional-twin";
import { ResumeLink } from "@/components/resume-link";

export default function Home() {
  return (
    <>
      <section className="home-hero page-section">
        <h1>I run production and build the systems behind it.</h1>
        <div>
          <p className="eyebrow">Production Manager · Toronto, Canada</p>
          <p className="lede">At Designfusion, my team produces approximately 70,000 parts a year across several additive manufacturing technologies. I manage scheduling, staffing, suppliers and quality. I also build software for the people doing the work.</p>
          <div className="button-row">
            <Link className="button button-primary" href="/projects">Independent projects</Link>
            <ResumeLink className="button button-secondary">Download résumé</ResumeLink>
          </div>
        </div>
        <ProductionMap />
      </section>

      <section className="page-section field-notes" aria-labelledby="notes-heading">
        <h2 id="notes-heading">Technical writing</h2>
        <div>
          {publishedArticles.map(({ slug, title, takeaway }) => (
            <Link key={slug} href={`/writing/${slug}`}>
              <h3>{title} <span aria-hidden="true">→</span></h3>
              <p>{takeaway}</p>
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
