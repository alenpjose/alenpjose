import Link from "next/link";

const highlights = [
  {
    slug: "additive-application-judgment",
    title: "Part design",
    example: "Addressing warping in an assembly-line part",
    icon: "M12 2 2 7.5 12 13l10-5.5L12 2ZM2 7.5v10L12 23l10-5.5v-10M12 13v10",
  },
  {
    slug: "production-workflow-control",
    title: "ERP rollout",
    example: "Keeping orders on track across shifts",
    icon: "M8 2h8v6H8zM2 16h7v6H2zM15 16h7v6h-7zM12 8v4M5.5 16v-4h13v4",
  },
  {
    slug: "maintenance-error-traceability",
    title: "Traceability",
    example: "Tracing a defect back to a build and machine",
    icon: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM15 15l7 7M7 10h6M10 7v6",
  },
  {
    slug: "slip-maker",
    title: "AI tools",
    example: "Preparing a slip in about 2 minutes instead of 20",
    icon: "M5 2h9l5 5v15H5zM14 2v6h5M8 12h7M8 16h5",
  },
];

export function ProductionMap() {
  return (
    <nav className="production-map" aria-label="Production case studies">
      <div className="map-root">
        <span>Production Manager</span>
        <small>Designfusion · Additive manufacturing</small>
      </div>
      <ul>
        {highlights.map(({ slug, title, example, icon }) => (
          <li key={slug}>
            <Link href={`/work/${slug}`}>
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
                <path d={icon} />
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
