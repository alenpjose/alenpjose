"use client";

import Link from "next/link";
import { useState } from "react";

const stations = [
  {
    name: "Production planning",
    slug: "production-workflow-control",
    link: "Explore the ERP rollout",
    detail: "After piloting a tool I built in-house, I evaluated ERP platforms, implemented Phasio for additive manufacturing and trained the production team.",
    drawing: (
      <>
        <rect x="29" y="13" width="122" height="65" rx="4" />
        <path d="M29 67h122M82 78l-3 12h22l-3-12M69 91h42M16 99h148v5H16zM23 104v10m134-10v10" />
        <path d="M39 25h20m-20 10h12m-12 9h12m-12 9h12M61 30v31" />
        <path className="detail" d="M70 25h68M85 29v31m18-31v31m18-31v31" strokeDasharray="2 3" />
        <path strokeWidth="5" d="M70 35h22m5 9h24m-41 9h28" />
      </>
    ),
  },
  {
    name: "Additive manufacturing",
    slug: "additive-application-judgment",
    link: "Explore process selection",
    detail: "How will the part be used? Its engineering requirements, material properties and production feasibility guide the choice of printing technology.",
    drawing: (
      <>
        {/* MJF print station with a recessed build-unit bay and removable cart. */}
        <path d="M5 31l9-12h99l9 12v72H5zM5 31h117M5 48h117M5 96h117" />
        <path fill="currentColor" fillOpacity=".11" d="M24 48h73v48H24z" />
        <path d="M30 96V56h61v40M36 96V62h49v34M60 62v34M53 68v9m14-9v9" />
        <path d="M102 37h15v10h-15zM8 103v5h10v-5m91 0v5h10v-5" />
        <path d="M133 64l6-8h32l6 8v5h-44zM136 69v31h38V69M133 100h44v4h-44z" />
        <circle cx="141" cy="108" r="3" /><circle cx="169" cy="108" r="3" />
        <path className="detail" d="M11 83h7m-7 4h7m-7 4h7M103 83h12m-12 4h12m-12 4h12M11 37h12M143 60h24M142 75h26v18h-26zM150 79h10" />
        <path className="detail" strokeDasharray="3 3" d="M131 45h36m-6-5 6 5-6 5" />
      </>
    ),
  },
  {
    name: "Shop-floor operations",
    slug: "slip-maker",
    link: "See Slip Maker",
    detail: "With Slip Maker, preparing a production slip took about 2 minutes instead of 20, including staff review.",
    drawing: (
      <>
        <path d="M23 33V21q0-9 10-9h18v8H34q-3 0-3 4v9M12 33h68v51H12zM12 84l8 8h52l8-8M20 92v18m52-18v18M20 41h52v19H20z" />
        <circle cx="32" cy="72" r="6" /><circle cx="60" cy="72" r="6" />
        <path d="M92 66h78v6H92zM97 72v38m68-38v38M97 94h68M101 66V53h24v13M136 66V42h23v24" />
        <path className="detail" d="M141 49h12m-12 5h8m-8 5h10M105 94V81h21v13m9 0V81h21v13M24 55l10-10m-4 10 10-10" />
      </>
    ),
  },
  {
    name: "Quality & reliability",
    slug: "maintenance-error-traceability",
    link: "Explore defect tracing",
    detail: "Which machine produced the part? Technicians can trace a defect back to the build and check the machine’s service history.",
    drawing: (
      <>
        <path d="M24 81h132v10H24zM34 91v19h12V91m88 0v19h12V91M37 81V33h10v48m86 0V33h10v48M31 22h118v11H31z" />
        <rect x="76" y="17" width="28" height="22" rx="2" />
        <path d="M85 17V6h10v11m-10 22v13h10V39m-5 13v10M67 81v-9h14v-5h19v5h13v9" />
        <path className="detail" d="M56 63h68M60 58v10m60-10v10M53 27h16m42 0h15" strokeDasharray="3 3" />
        <circle cx="90" cy="63" r="2" fill="currentColor" />
      </>
    ),
  },
];

export function FactoryFloor() {
  const [selected, setSelected] = useState(0);
  const current = stations[selected];


  return (
    <div className="factory">
      <div className="stations" role="group" aria-label="Select a production area to explore a case study">
        {stations.map(({ name, drawing }, index) => (
          <button type="button" key={name} aria-pressed={selected === index}
            aria-controls="station-case" onClick={() => setSelected(index)}>
            <span className="station-label"><span aria-hidden="true">0{index + 1}</span>{name}</span>
            <svg viewBox="0 0 180 120" fill="none" stroke="currentColor" strokeWidth="1.7"
              strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {drawing}
            </svg>
          </button>
        ))}
      </div>
      <div id="station-case" aria-live="polite" aria-atomic="true">
        <div className="station-descriptions">
          {stations.map(({ slug, detail }, index) => (
            <p key={slug} aria-hidden={selected !== index}>{detail}</p>
          ))}
        </div>
        <Link className="text-link" href={`/work/${current.slug}`}>{current.link} →</Link>
      </div>
    </div>
  );
}
