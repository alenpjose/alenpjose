import { EntryMedia } from "./entry-media";
import type { ReactNode } from "react";
import type { ProjectEntry, WorkEntry } from "@/content/types";

export function EntryDetail({ entry, closingArtifact }: { entry: WorkEntry | ProjectEntry; closingArtifact?: ReactNode }) {
  const confidentialityNote =
    "confidentialityNote" in entry ? entry.confidentialityNote : undefined;
  const facts = (
    <dl className="detail-facts">
      {"role" in entry && (
        <div>
          <dt>Role and scope</dt>
          <dd>{entry.role}</dd>
        </div>
      )}
      <div>
        <dt>Evidence</dt>
        <dd>{entry.evidenceLevel}</dd>
      </div>
      <div>
        <dt>AI involvement</dt>
        <dd>{entry.aiInvolvement}</dd>
      </div>
    </dl>
  );

  return (
    <>
      <header className="detail-hero">
        <p className="eyebrow">{entry.status}</p>
        <h1>{entry.title}</h1>
        <p className="lede">{entry.summary}</p>
        {"role" in entry && (
          <aside className="case-result">
            <strong>{entry.slug === "production-leadership" ? "Scheduling approach" : "What changed"}</strong>
            <p>{entry.cardSummary}</p>
          </aside>
        )}
        {!closingArtifact && facts}
      </header>

      {!closingArtifact && entry.media && <EntryMedia media={entry.media} />}

      <div className="detail-body">
        {entry.sections.map((section, index) => (
          <section key={`${section.heading ?? "introduction"}-${index}`}>
            {section.heading && <h2>{section.heading}</h2>}
            {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.bullets && (
              <ul className="content-bullets">
                {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            )}
          </section>
        ))}
        {closingArtifact}
      </div>

      {closingArtifact && entry.media && <EntryMedia media={entry.media} />}
      {closingArtifact && (
        <details className="case-evidence">
          <summary>Role, evidence, and AI involvement</summary>
          {facts}
        </details>
      )}

      {(confidentialityNote || entry.currentLimits || entry.nextTest) && (
        <aside className="limits-panel">
          {confidentialityNote && <p>{confidentialityNote}</p>}
          {entry.currentLimits && <p><strong>Current limits:</strong> {entry.currentLimits}</p>}
          {entry.nextTest && <p><strong>Next test:</strong> {entry.nextTest}</p>}
        </aside>
      )}

      {"repository" in entry && entry.repository && (
        <p className="detail-action">
          <a href={entry.repository} target="_blank" rel="noreferrer">View the public repository <span className="outbound" aria-hidden="true">→</span></a>
        </p>
      )}
    </>
  );
}
