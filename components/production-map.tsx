import Link from "next/link";

import { stationDrawings } from "./factory-floor";

const highlights = [
  {
    slug: "additive-application-judgment",
    title: "Part design",
    example: "Addressing warping in an assembly-line part",
  },
  {
    slug: "production-workflow-control",
    title: "ERP rollout",
    example: "Keeping orders on track across shifts",
  },
  {
    slug: "maintenance-error-traceability",
    title: "Traceability",
    example: "Tracing a defect back to a build and machine",
  },
  {
    slug: "slip-maker",
    title: "AI tools",
    example: "Preparing a slip in about 2 minutes instead of 20",
  },
] as const;

export function ProductionMap() {
  return (
    <nav className="production-map" aria-label="Production case studies">
      <Link className="map-root" href="/work/production-leadership">
        <span>Production Manager →</span>
        <small>Balancing urgent orders across production</small>
      </Link>
      <ul>
        {highlights.map(({ slug, title, example }) => (
          <li key={slug}>
            <Link href={`/work/${slug}`}>
              <svg viewBox="0 0 180 120" strokeLinecap="round" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
                {stationDrawings[slug]}
              </svg>
              <strong>{title}</strong>
              <span>{example}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
