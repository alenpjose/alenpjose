import type { ProjectEntry } from "./types";

export const projectEntries: ProjectEntry[] = [
  {
    slug: "utilityops-readiness",
    title: "UtilityOps Readiness",
    summary:
      "A work order looks ready until you find a missing document. I built a checker to see whether it could surface that blocker and show where it found it.",
    status: "Paused learning build",
    featured: true,
    hasDetailPage: true,
    topics: ["Retrieval", "Deterministic checks", "Citations", "Human review"],
    evidenceLevel: "Public repository using synthetic demonstration data",
    aiInvolvement:
      "I defined the problem, data flow, examples, and tests. AI assistance contributed substantially to the architecture and code.",
    revisionDate: "2026-08-30",
    currentLimits:
      "This is not a deployed utility platform and does not demonstrate utility-industry operating experience.",
    nextTest:
      "Build a deliberate evaluation set measuring whether blockers, sources, and readiness decisions are identified consistently.",
    repository: "https://github.com/alenpjose/UtilityOps_Readiness",
    media: {
      kind: "gallery",
      sources: [
        "/assets/utilityops-dashboard.jpg",
        "/assets/utilityops-readiness-report.jpg",
        "/assets/utilityops-assistant.jpg",
      ],
      alt: "UtilityOps interfaces using synthetic work-order data",
      caption: "Learning-build interface with synthetic demonstration data",
    },
    sections: [
      {
        paragraphs: [
          "I used fixed checks where the rules were explicit. When a blocker depended on a note or another document, the tool retrieved the relevant passages for the model to interpret and cite. I tested both paths on three synthetic work-order examples, including one where a less obvious blocker was buried in the source material. The examples were synthetic, so I used external model services for indexing that the local models available to me couldn’t handle as well.",
          "I changed the prompts, reran extraction tests, and cut context the model didn’t need. Where a fixed rule could answer the question, I kept it in code. The project is paused, and the repository includes instructions for running it. The next test would be a broader set of work orders to see whether the tool consistently flags the right blocker, cites the right source, and reaches the right readiness decision.",
        ],
      },
    ],
  },
  {
    slug: "rolodex",
    title: "Rolodex",
    summary:
      "I wanted a place to keep the link, the note I made about it, and the idea it gave me, then be able to find the connection later.",
    status: "Working invite-only MVP",
    featured: false,
    hasDetailPage: true,
    topics: ["Knowledge systems", "Information design", "Next.js", "Supabase"],
    evidenceLevel: "Live MVP tested by a small invited group",
    aiInvolvement:
      "AI assistance produced much of the implementation. The current application has no active AI feature.",
    revisionDate: "2026-08-30",
    currentLimits:
      "The application remains invite-only, and AI-supported connections have not been implemented.",
    nextTest: "Improve safety and code robustness before testing AI-supported connections.",
    media: {
      kind: "image",
      src: "/assets/rolodex-mobile.jpg",
      alt: "Rolodex mobile interface with idea, reference, and task capture options",
      caption: "Working invite-only MVP",
    },
    sections: [
      {
        paragraphs: [
          "I designed the pages and interactions around the step from saving something to using it again. In the current version, people can record text, links, PDFs, documents, and images, then search, share, attach items, cross-connect records, or fork an instance. A small group of invited users has tried the working version on Vercel.",
          "AI coding assistance helped with much of the implementation. The current workflow relies on people making their own connections. I set up the data with possible AI-assisted connections in mind, and I want to improve the reliability and safety of the code before testing that idea.",
        ],
      },
    ],
  },
  {
    slug: "shop-floor-readiness-signals",
    title: "Shop-floor readiness signals",
    summary:
      "If someone is finishing parts away from a machine, what signal would let them know a cycle has ended?",
    status: "Active hardware experiment",
    featured: false,
    hasDetailPage: false,
    topics: ["Raspberry Pi", "Sensors", "Local signals", "Human factors"],
    evidenceLevel: "Idea and hardware trials",
    aiInvolvement:
      "Initial behaviour is expected to be deterministic. Visual models may be explored later where fixed signals are insufficient.",
    revisionDate: "2026-08-30",
    currentLimits: "The sensing method, reliability, and operator value remain to be tested.",
    nextTest: "Validate one machine-state signal through a complete operating cycle.",
    sections: [],
  },
  {
    slug: "present",
    title: "Present",
    summary:
      "An early human-centred concept exploring how AI might help with a deeply difficult problem affecting ordinary people.",
    status: "Early concept",
    featured: false,
    hasDetailPage: false,
    topics: ["Human-centred concept", "Accessible interaction"],
    evidenceLevel: "Notes and requirements only",
    aiInvolvement: "AI is intended to be part of a future concept; no product exists today.",
    revisionDate: "2026-08-30",
    currentLimits: "It has not been built, tested, clinically reviewed, or validated.",
    nextTest: "Revisit the problem definition and safety requirements before prototyping.",
    sections: [],
  },
];

export function getProjectEntry(slug: string) {
  return projectEntries.find((entry) => entry.slug === slug && entry.hasDetailPage);
}
