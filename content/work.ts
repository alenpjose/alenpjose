import type { WorkEntry } from "./types";

export const workEntries: WorkEntry[] = [
  {
    slug: "production-workflow-control",
    title: "Leading a manufacturing ERP rollout",
    summary:
      "Led the Phasio ERP rollout for additive manufacturing, from requirements and platform selection through shop-floor adoption and live job visibility.",
    status: "Deployed production system",
    role: "ERP selection, rollout, and ongoing production workflow ownership",
    featured: true,
    topics: ["Manufacturing ERP", "Phasio", "Shop-floor visibility", "Workflow adoption"],
    evidenceLevel: "ERP workflow and job dashboard used in production",
    confidentialityNote:
      "The dashboard reconstruction uses fictional orders and completion values. The walkthrough uses sanitized demonstration records.",
    aiInvolvement:
      "AI-assisted coding supported prototype development. Production decisions stayed with the team.",
    revisionDate: "2026-12-11",
    media: {
      kind: "video",
      src: "/assets/control-system-walkthrough.mp4",
      poster: "/assets/control-system-poster.jpg",
      alt: "Sanitized walkthrough of the earlier additive manufacturing workflow prototype",
      caption: "Earlier workflow prototype, reconstructed with demonstration records.",
    },
    sections: [
      {
        heading: "The operating problem",
        paragraphs: [
          "Order details were spread across email, phone calls, paper notes, and spreadsheets. A change agreed on one shift could affect the next build, so production needed a shared record of job status, deadlines, and exceptions. The rollout had to support the way work moved across shifts, including what happened when a deadline changed or a part needed to be reprinted.",
        ],
      },
      {
        heading: "Requirements and platform selection",
        paragraphs: [
          "Mapping the workflow established what information each production step needed and how records should connect. Running a SharePoint system in production made those requirements testable during ordinary work. The team’s use of linked records, status changes, and handovers provided a basis for comparing platforms, and Phasio was selected against those requirements.",
        ],
        bullets: [
          "Owned platform evaluation and selection.",
          "Configured the Phasio workflow and migrated the production information needed for rollout.",
        ],
      },
      {
        heading: "Team adoption",
        paragraphs: [
          "The rollout included documentation and training for the production team. Workflow ownership continued after rollout, when the team began relying on the system for daily decisions about what to build, what to hand over, and how to recover when parts were scrapped.",
        ],
      },
      {
        heading: "Production outcomes",
        bullets: [
          "Centralized order communication and recorded shift handovers so the incoming team could pick up from a shared job history.",
          "Organized parts for nesting by deadline, so the build plan could reflect delivery priorities.",
          "Returned scrapped parts to the print queue so the team could plan reprints against outstanding demand.",
        ],
      },
      {
        heading: "Live job visibility on the production floor",
        paragraphs: [
          "API-based tools bring Phasio job data into a live dashboard for the floor. Staff can see delayed orders, rush orders, pending work for the day, and upcoming orders together with their percentage completion, without opening the ERP. That shared view helps the team decide where to direct effort when priorities change. Scheduling decisions stay with the production team.",
        ],
      },
    ],
  },
  {
    slug: "additive-application-judgment",
    title: "Additive application judgment",
    summary:
      "Understanding the operating problem, establishing realistic expectations, and connecting design, process, material, and production decisions.",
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
          "Discovery covers mechanical, logistical, and financial constraints before the team commits to a technology, material, or design. Formal SPIN Selling training and technical investigation help surface conditions the initial request may omit. Knowing how the part will be used gives the team a basis for deciding which requirements to validate through samples and which limitations to address through design.",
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
        heading: "A generalized application example",
        paragraphs: [
          "Across several manufacturing applications, customers had initially limited their options because earlier FDM experience shaped what they expected from additive manufacturing. In one recurring type of assembly-line application, warping and dimensional problems were caused by a combination of technology selection, design gaps, and print setup.",
          "Print optimization helped stabilize the existing FDM application while HP MJF was evaluated. Concept validation, design input, and sample builds gave the customer evidence to revisit the assumptions behind the original choice. Once the operating requirements were clear, the production team carried out the revised plan.",
          "The result was a more successful part and a transition away from a project that was close to being abandoned. Improved confidence in the application also supported wider consideration of additive manufacturing.",
        ],
      },
    ],
  },
  {
    slug: "maintenance-error-traceability",
    title: "Maintenance and error traceability",
    summary:
      "Connecting machine use, print history, errors, maintenance, and technician actions so defects can be traced before they create further loss.",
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
          "The SharePoint framework connects print history, machine use, error events, maintenance history, and technician actions. QR-linked entry lets staff record events at the relevant equipment across the production floor, so the record can be used later to reconstruct what happened to a part.",
          "If a part is found to have a print defect, technicians can trace it back to the machine and build associated with it. That history allows the equipment to be checked before the same condition affects more parts. The system supports faster investigation and better use of material and production time.",
          "The framework relies on structured records, manual entry, filtering, and human investigation. It does not use AI or claim predictive maintenance. A future improvement would connect it with the order-tracking system through available APIs so relevant action points can be created automatically.",
        ],
      },
    ],
  },
  {
    slug: "slip-maker",
    title: "Slip Maker",
    summary:
      "A bounded local-LLM workflow that turns purchase-order information and part files into a reviewed, printable production document.",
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
          "Slip Maker was built to reduce the time required to create a production document from purchase-order information and part files. The workflow needed to be faster without allowing model output to move directly into production without review.",
          "The tool accepts purchase-order sheets and STL files. A locally hosted Llama 3.2 model running through Ollama extracts relevant order information from the purchase order. Ordinary code generates part thumbnails, structures the information, and produces a printable Excel document after manual confirmation or correction.",
          "The design limits the language model to extraction because purchase orders vary, while the production document needs a consistent structure and a clear review step. Deterministic code handles document generation, and staff confirm or correct extracted fields before use. AI coding assistance supported implementation and Windows packaging.",
          "During use with French documents, the model occasionally placed part-level information in the wrong column or misread quantity information. A manual override was added so production staff could correct the output before generating the document. The tool reduced normal preparation time from approximately 20 minutes to approximately 2 minutes per document, including review and correction.",
          "Slip Maker was used by production-floor staff and temporarily supported the digital shop-traveller workflow before the broader production platform replaced that function. It remains available when the document-generation need occurs.",
        ],
      },
    ],
  },
];

export function getWorkEntry(slug: string) {
  return workEntries.find((entry) => entry.slug === slug);
}
