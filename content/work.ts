import type { WorkEntry } from "./types";

export const workEntries: WorkEntry[] = [
  {
    slug: "production-workflow-control",
    title: "Leading a manufacturing ERP rollout",
    summary:
      "At shift change, the next person needed to know which jobs had moved, what was due first, and which parts had to be printed again. The answers could be in an email, a spreadsheet, a paper note, or a phone call. I wanted the next shift to be able to pick up an order without having to piece its history together.",
    cardSummary: "A shop-floor trial of my own workflow tool helped define what we needed from an ERP. I selected Phasio, a platform built for additive manufacturing, and led data migration, workflow configuration and staff training.",
    status: "Deployed production system",
    role: "In-house prototyping, ERP evaluation, implementation, staff training and ongoing workflow ownership",
    featured: true,
    topics: ["Manufacturing ERP", "Phasio", "Shop-floor visibility", "Workflow adoption"],
    evidenceLevel: "ERP workflow and job dashboard used in production",
    aiInvolvement: "I used AI-assisted coding on an earlier workflow prototype.",
    revisionDate: "2026-12-11",
    media: {
      kind: "video",
      src: "/assets/control-system-walkthrough.mp4",
      poster: "/assets/control-system-poster.jpg",
      alt: "Sanitized walkthrough of the earlier additive manufacturing workflow prototype",
      caption: "Earlier workflow prototype. Sanitized walkthrough with demonstration records.",
    },
    sections: [
      {
        heading: "What I tried before choosing Phasio",
        paragraphs: [
          "Mapping the path of an order revealed what each shift needed from the last. A SharePoint pilot put those requirements to the test on the floor. Could the team link records, keep job status current and leave enough detail for the next shift? Those tests shaped how I compared platforms and why I chose Phasio.",
          "For the rollout, I configured the workflow, migrated production records and led documentation and training with the floor team. After launch, I remained responsible for adapting the workflow as deadlines and priorities changed.",
        ],
      },
      {
        heading: "What changed on the floor",
        paragraphs: [
          "The incoming shift could pick up from a recorded handover with order conversations in one place. The team could group parts for nesting by deadline and send scrapped parts back into the print queue so reprints could be planned alongside the rest of the work.",
          "I built a dashboard that pulls live job data from Phasio through its API. The floor team can use it to prioritize jobs and decide where to put people without opening the ERP. The team still makes the schedule.",
        ],
      },
    ],
  },
  {
    slug: "additive-application-judgment",
    title: "Additive application judgment",
    summary:
      "Assembly-line parts warped or fell outside dimensional requirements. I needed to determine which issues came from the design or print setup and which reflected the limits of FDM.",
    cardSummary: "HP Multi Jet Fusion sample builds helped the customer assess whether a different process could meet the part’s dimensional requirements. Together, we used the results to revise the production plan.",
    status: "Professional practice",
    role: "Application discovery, technical direction, DFAM, validation, and production planning",
    featured: false,
    topics: ["Application discovery", "DFAM", "Process selection", "Production planning"],
    evidenceLevel: "Generalized professional experience",
    confidentialityNote:
      "This is a generalized account of work performed across multiple customer applications. Proprietary application details are excluded.",
    aiInvolvement: "None. The work is based on engineering and production judgment.",
    revisionDate: "2026-08-30",
    sections: [
      {
        paragraphs: [
          "Additive application decisions start with the operating requirements. Process and material selection, design direction, and a repeatable production plan follow from those requirements.",
          "I start by asking where the part will be used, how it will be handled, and what the customer can spend. SPIN Selling training helps me ask better questions, and the engineering work helps test the answers. Once we know how the part needs to perform, we can decide what to check on a sample and what needs to change in the design.",
          "Once a process is selected, DFAM becomes critical. Designers need to understand how their requirements translate into a physical part and where the selected technology has strengths or limitations. Sample parts and concept validation help establish a baseline for expectations, particularly when someone is comparing additive results with traditional manufacturing or an earlier experience with entry-level FDM.",
          "Technical direction and the production plan matter because the printer alone does not determine the outcome. As in traditional manufacturing, build setup, orientation, nesting, support strategy, processing, cleaning, finishing, handling, and inspection can affect the result in different ways.",
        ],
      },
      {
        heading: "Production readiness checks",
        bullets: [
          "Can the design be nested, supported, washed, sintered, cured, or finished reliably?",
          "Which dimensions or surfaces require inspection?",
          "How will material behaviour affect the result?",
          "Does the quantity suit the process?",
          "Can the production team repeat the work without relying on undocumented knowledge?",
        ],
      },
      {
        heading: "Choosing a process for assembly-line parts",
        paragraphs: [
          "Across several manufacturing applications, customers had initially limited their options because earlier FDM experience shaped what they expected from additive manufacturing. In one recurring type of assembly-line application, warping and dimensional problems were caused by a combination of technology selection, design gaps, and print setup.",
          "Changes to the print setup helped stabilize the existing FDM application. To assess whether HP Multi Jet Fusion would better suit the part, I guided the design review and sample builds. Reviewing those samples with the customer clarified the operating requirements and gave the production team a revised plan.",
          "The result was a more successful part and a transition away from a project that was close to being abandoned. Improved confidence in the application also supported wider consideration of additive manufacturing.",
        ],
      },
    ],
  },
  {
    slug: "maintenance-error-traceability",
    title: "Maintenance and error traceability",
    summary:
      "When a defect turns up, can the next technician trace it back to the build and see what had been happening on that machine?",
    cardSummary: "Technicians can scan a QR code at the machine to log an issue. The SharePoint system I built connects that record to the print history and recent maintenance.",
    status: "Operational framework",
    role: "System design, SharePoint implementation, rollout, and production ownership",
    featured: false,
    topics: ["Traceability", "Maintenance", "Root-cause investigation", "SharePoint"],
    evidenceLevel: "Working professional framework",
    aiInvolvement: "None. Entry, filtering, and investigation are manual and human-led.",
    revisionDate: "2026-08-30",
    currentLimits: "The framework depends on structured manual entry and monitoring.",
    nextTest:
      "Connect to the order-tracking system through available APIs so relevant action points can be created automatically.",
    media: {
      kind: "diagram",
      src: "/assets/maintenance-reliability-system.svg",
      alt: "Relationship model connecting equipment with error, usage, build, and maintenance histories",
      caption: "Conceptual workflow with no equipment records shown",
    },
    sections: [
      {
        paragraphs: [
          "When a print defect or machine error occurred, technicians could not always determine which machine or build had produced the part, who had started it, or what recent errors and maintenance activity were associated with the equipment. The goal was to preserve enough history to investigate a problem before it created further loss.",
          "I built a SharePoint framework that links print history and machine use with errors, maintenance, and technician actions. Staff can scan a QR code at the equipment to record an event where it happens. Later, a technician investigating a defect can follow that history back to the build and check the machine before making more parts.",
          "The framework relies on structured manual entry, filtering, and human investigation. It does not use AI or claim predictive maintenance.",
        ],
      },
    ],
  },
  {
    slug: "slip-maker",
    title: "Slip Maker",
    summary:
      "How much of a production slip could we automate while giving staff a chance to catch errors before printing?",
    cardSummary: "Slip Maker cut preparation time from roughly 20 minutes to 2 per document. That includes the time staff spent checking quantities and correcting order details.",
    status: "Working internal tool",
    role: "Workflow design, implementation, testing, packaging, and rollout",
    featured: false,
    topics: ["Local LLM", "Document automation", "Structured output", "Human review"],
    evidenceLevel: "Deployed internal tool",
    aiInvolvement:
      "Llama 3.2 performs bounded local extraction. AI assistance also contributed to coding and packaging the application.",
    revisionDate: "2026-08-30",
    currentLimits:
      "Extraction still requires human confirmation, particularly when document structure or language varies.",
    sections: [
      {
        paragraphs: [
          "I built Slip Maker to cut the time it took to turn a purchase order and part files into a production document. The floor still needed a chance to catch errors before anyone used the slip to make parts.",
          "The tool accepts purchase-order sheets and STL files. Because purchase-order formats vary, I use a locally hosted Llama 3.2 model running through Ollama to extract the order details. Deterministic code generates part thumbnails and structures the information. Staff review the extracted fields and can correct them manually before the tool generates a printable Excel document. AI coding assistance supported implementation and Windows packaging.",
          "The review mattered on French purchase orders, where the model occasionally put part-level details in the wrong column or misread quantities. In normal use, preparation went from roughly 20 minutes to 2 minutes per document, including review.",
          "Slip Maker was used by production-floor staff and temporarily supported the digital shop-traveller workflow before the broader production platform replaced that function. It remains available when the document-generation need occurs.",
        ],
      },
    ],
  },
];

export function getWorkEntry(slug: string) {
  return workEntries.find((entry) => entry.slug === slug);
}
