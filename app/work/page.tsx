import type { Metadata } from "next";
import { EntryCard } from "@/components/entry-card";
import { twinIdentity } from "@/content/twin";
import { workEntries } from "@/content/work";

export const metadata: Metadata = {
  title: "Work",
  description: "Additive manufacturing leadership, application judgment, and production systems developed through operating experience.",
  openGraph: { title: "Work | Alen P. Jose", description: "Additive applications, production leadership, and operational systems." },
};

export default function WorkPage() {
  const flagship = workEntries.find((entry) => entry.featured)!;
  const otherCases = workEntries.filter((entry) => entry.slug !== flagship.slug);

  return (
    <>
      <header className="index-hero work-hero page-section">
        <h1>Additive manufacturing operations</h1>
        <p className="lede">From choosing a manufacturing ERP to tracing a defect back to a build, these cases show the decisions I made and what changed on the floor.</p>
      </header>

      <section className="page-section work-cases" aria-labelledby="case-studies-heading">
        <h2 id="case-studies-heading">Selected work</h2>
        <EntryCard href={`/work/${flagship.slug}`} eyebrow={flagship.status} title={flagship.title} summary={flagship.cardSummary} topics={flagship.topics} heading="h3" />
        <div className="card-grid">
          {otherCases.map((entry) => <EntryCard key={entry.slug} href={`/work/${entry.slug}`} eyebrow={entry.status} title={entry.title} summary={entry.cardSummary} topics={entry.topics} heading="h3" />)}
        </div>
        <p className="disclosure">Professional examples are generalized to protect customer, employer, and operating information.</p>
      </section>

      <section id="career" className="page-section progression-section" aria-labelledby="progression-heading">
        <h2 id="progression-heading">Role progression</h2>
        <div className="timeline">
          {twinIdentity.progression.map((item) => (
            <article key={item.title}>
              <div><span>{item.date}</span><h3>{item.title}</h3><p>{item.place}</p></div>
              <div>
                {item.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
