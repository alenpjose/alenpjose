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
          <p className="lede">I lead additive manufacturing production at Designfusion. My work ranges from figuring out whether a part will print reliably to planning deliveries and building software for the floor. I also test where AI can help and where someone needs to check its work.</p>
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
