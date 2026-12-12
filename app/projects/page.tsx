import type { Metadata } from "next";
import { EntryCard } from "@/components/entry-card";
import { projectEntries } from "@/content/projects";

export const metadata: Metadata = { title: "Projects", description: "Independent builds, learning projects, experiments, and early concepts with their maturity made clear.", openGraph: { title: "Projects | Alen P. Jose", description: "Independent builds and learning projects with their maturity made clear." } };
export default function ProjectsPage() {
  return (
    <>
      <header className="index-hero page-section">
        <p className="eyebrow">Independent work</p>
        <h1>Ideas I’m testing</h1>
        <p className="lede">Outside production, I get to try ideas that don’t have to be ready by the next shift. Some of these have made it into someone else’s hands. Others are still at the stage where I’m figuring out what to test.</p>
      </header>
      <section className="page-section card-grid" aria-label="Projects">
        {projectEntries.map((entry) => (
          <EntryCard key={entry.slug} href={entry.hasDetailPage ? `/projects/${entry.slug}` : undefined} eyebrow={entry.status} title={entry.title} summary={entry.summary} topics={entry.topics} note={!entry.hasDetailPage ? entry.currentLimits : undefined} />
        ))}
      </section>
    </>
  );
}
