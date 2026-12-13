import type { WorkEntry } from "./types";

export const workEntries: WorkEntry[] = [
  {
    slug: "production-workflow-control",
    title: "Leading a manufacturing ERP rollout",
    summary:
      "How do you choose an ERP that a production team will use every day? I led the process from testing an in-house tool on the shop floor to selecting Phasio, moving production records into it and training the team.",
    cardSummary: "A shop-floor trial of my own workflow tool helped define what we needed from an ERP. I selected Phasio, a platform built for additive manufacturing, and led data migration, workflow configuration and staff training.",
    status: "Deployed production system",
    role: "In-house prototyping, ERP evaluation, implementation, staff training and ongoing workflow ownership",
    featured: true,
    topics: ["Manufacturing ERP", "Phasio", "Shop-floor visibility", "Workflow adoption"],
    evidenceLevel: "ERP workflow and job dashboard used in production",
    aiInvolvement: "I used AI-assisted coding on an earlier workflow prototype.",
    revisionDate: "2026-12-13",
    media: {
      kind: "video",
      src: "/assets/control-system-walkthrough.mp4",
      poster: "/assets/control-system-poster.jpg",
      alt: "Sanitized walkthrough of the earlier additive manufacturing workflow prototype",
      caption: "Earlier workflow prototype. Sanitized walkthrough with demonstration records.",
    },
    sections: [
      {
        heading: "Testing requirements on the shop floor",
        paragraphs: [
          "At shift change, the next person needed to know which jobs had moved, what was due first and which parts needed a reprint. Finding those answers could mean piecing together emails, spreadsheets, paper notes and phone calls.",
          "To see where information went missing, I mapped the path of an order and built a SharePoint tool for the team to try in daily production. The trial showed which records needed to stay together and what each shift needed to pass on.",
        ],
      },
      {
        heading: "Choosing an ERP for additive manufacturing",
        paragraphs: [
          "One build can contain parts from several orders. If a part fails, it needs a place in a future build while the rest of the order moves ahead. That made it important to evaluate how each platform handled individual parts, deadlines and reprints.",
          "Using the pilot as a reference, I compared platforms and selected Phasio, an ERP designed for additive manufacturing.",
        ],
      },
      {
        heading: "Moving the team onto Phasio",
        paragraphs: [
          "The rollout brought together workflow configuration, data migration and staff training. I configured the production steps, moved order records into Phasio and worked with the floor team to document and teach the new process.",
          "Each shift could now pick up a recorded handover, review the order conversation, group parts for nesting by deadline and return scrapped parts to the print queue. After launch, I remained responsible for adapting the workflow as priorities changed.",
        ],
      },
      {
        heading: "Extending the ERP with a live dashboard",
        paragraphs: [
          "I built a dashboard that pulls live job data from Phasio through its API. The floor team can use it to prioritize jobs and decide where to put people without opening the ERP. The team still makes the schedule.",
        ],
      },
    ],
  },
  {
    slug: "additive-application-judgment",
    title: "Choosing the right additive manufacturing process",
    summary:
      "A part can meet its dimensions on a sample build and still be difficult to produce in volume. Choosing the right technology means weighing how the part will perform, what the design demands and what the team can reliably deliver.",
    cardSummary: "The part’s intended use guides the choice of material and printing technology. Sample builds help confirm that the design meets engineering requirements and that production can repeat the result.",
    status: "Professional practice",
    role: "Application discovery, technical direction, DFAM, validation, and production planning",
    featured: false,
    topics: ["Application discovery", "DFAM", "Process selection", "Production planning"],
    evidenceLevel: "Generalized professional experience",
    confidentialityNote:
      "This is a generalized account of work performed across multiple customer applications. Proprietary application details are excluded.",
    aiInvolvement: "None. The work is based on engineering and production judgment.",
    revisionDate: "2026-12-13",
    sections: [
      {
        heading: "Defining the engineering requirements",
        paragraphs: [
          "Where will the part be used? How will it be handled? Which dimensions or surfaces determine whether it works? My SPIN Selling training helps me guide that conversation with the customer. The answers, along with budget and quantity, define what a sample needs to prove.",
        ],
      },
      {
        heading: "Matching the design to the process",
        paragraphs: [
          "A critical surface is a good example. Build orientation affects where supports touch the part, how easily the team can remove them and whether the surface needs finishing. Those decisions can change which process makes sense for the job.",
          "During a design review, I weigh material behaviour, geometry and tolerances against the capabilities of each technology. Sometimes a design change makes the current process viable. Other parts are better suited to a different technology.",
        ],
      },
      {
        heading: "From sample builds to repeatable production",
        paragraphs: [
          "The printer alone does not determine the outcome. A sample lets the customer check fit and function while the production team evaluates the work involved in building, finishing and inspecting the required quantity.",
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
          "An assembly-line application was close to being abandoned after repeated warping and dimensional problems. The first decision was which issues could be resolved through changes to the FDM setup and which warranted a different process.",
          "Changes to the setup helped stabilize the existing parts. I then guided a design review and HP Multi Jet Fusion sample builds. Reviewing the parts with the customer clarified the operating requirements and gave the team a revised production plan that kept the project moving.",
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
