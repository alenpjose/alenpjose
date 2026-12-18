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
    revisionDate: "2026-12-17",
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
          "The pilot also raised a longer-term question. Who would maintain the software, test changes and manage releases? Keeping that work in-house would have made software delivery a continuing responsibility for the production team. The cost and time involved made a dedicated software team the better choice.",
          "I evaluated commercial platforms, including Materialise CO-AM, against the requirements we had tested on the floor. I selected Phasio for additive manufacturing and kept responsibility for how our team used it.",
        ],
      },
      {
        heading: "Moving the team onto Phasio",
        paragraphs: [
          "Phasio gave me the basic structure. I had to map how we handled an order on the floor and recreate that process in the system. Building the SharePoint tool first helped me decide what to prioritize and roll out the workflow in stages.",
          "Regular discussions with the people doing the work helped identify which steps were useful and which added clutter. Once we agreed on the simplest reliable way to handle an order, I configured Phasio to make that path the default.",
          "Training followed the same steps people would use on shift. I migrated the production records, trained the team and made the documented workflow available for everyone to reference.",
          "Each shift could now read the handover and order conversation without searching across multiple systems. The team could group parts for nesting by deadline and return scrapped parts to the print queue.",
          "We also brought document preparation into the workflow. When an order needs to ship in stages, staff can split a batch into separate shipments. After launch, I remained responsible for adapting the workflow as priorities changed.",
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
    slug: "production-leadership",
    title: "Balancing urgent orders across production",
    summary: "Several customers can need parts urgently on the same day. The scheduling decision starts with what each customer needs to keep their line running and when those parts have to arrive.",
    cardSummary: "Mixed builds let several customers’ priority parts move through production together. When existing capacity falls short, I assess equipment and expansion options for senior management.",
    status: "Production leadership",
    role: "Master scheduling, staffing, supplier coordination, quality acceptance and delivery recovery",
    featured: false,
    topics: ["Capacity planning", "Customer commitments", "Mixed builds", "Capital planning"],
    evidenceLevel: "Recurring scheduling decisions in an operation producing approximately 70,000 parts annually",
    aiInvolvement: "The production team makes scheduling decisions using current job and resource information.",
    revisionDate: "2026-12-13",
    sections: [
      {
        heading: "Agreeing on the critical delivery",
        paragraphs: [
          "At Designfusion, I manage production across several additive technologies. When requests to expedite orders conflict, the first conversation is about what each customer needs most urgently and what we can realistically commit to.",
          "A customer may need only a few parts to keep an assembly line moving. Knowing which parts matter changes the question from which order goes first to which parts need to ship first.",
        ],
      },
      {
        heading: "Planning a mixed build",
        paragraphs: [
          "When process and material requirements are compatible, I can combine priority parts from several orders in one build. The plan also has to fit machine availability, material deliveries, maintenance windows and staffing across shifts.",
          "A printer finishing on time still leaves work before shipment. I check that the team can finish and inspect the parts in time, then adjust the build plan or revisit the delivery commitment if a constraint changes.",
        ],
      },
      {
        heading: "When rescheduling reaches its limits",
        paragraphs: [
          "When we need more resources, I estimate the output we could expect from additional equipment or a factory expansion. That means checking whether the rest of the operation can handle the added work. A faster printer contributes little if finishing is already at capacity.",
          "My responsibility is to validate the estimates and recommend where an investment would improve throughput. Senior management decides whether to proceed.",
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
        heading: "When tooling works better in sections",
        paragraphs: [
          "A factory tool may need to resist impact in one area, stay rigid in another and protect sensitive components from electrostatic discharge (ESD). Breaking the tool down by function lets us choose materials and printing technologies for each section.",
          "Build orientation matters when loads act along several axes. Splitting the design lets each section print in an orientation suited to the loads it carries. The trade-off is an extra assembly step, so the decision depends on whether the performance benefit justifies that work.",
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
    cardSummary: "A single equipment fault can affect parts from several orders. Linked build and service records help technicians narrow the investigation to a printer, build unit or component before the next run.",
    status: "Operational framework",
    role: "System design, SharePoint implementation, rollout, and production ownership",
    featured: false,
    topics: ["Traceability", "Maintenance", "Root-cause investigation", "SharePoint"],
    evidenceLevel: "Working professional framework",
    aiInvolvement: "None. Entry, filtering, and investigation are manual and human-led.",
    revisionDate: "2026-12-13",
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
        ],
      },
      {
        heading: "Tracking a fault across HP Multi Jet Fusion builds",
        paragraphs: [
          "A printer or build unit can develop a fault without an obvious warning. In a mixed build, the same problem can affect several customers before anyone spots it at inspection.",
          "The investigation starts with the affected parts. Which builds did they come from? Did those builds share a printer or a particular build unit? Comparing that history with errors, service records and technician observations helps narrow the search to specific components.",
          "A shared machine is a lead, not proof of the cause. Technicians still need to check the equipment and confirm the fault. Catching it before another run helps limit scrap, reprints and delivery delays.",
        ],
      },
    ],
  },
  {
    slug: "slip-maker",
    title: "Slip Maker",
    summary:
      "Preparing a production slip from a purchase order and part files used to take roughly 20 minutes. With Slip Maker, staff could do it in about 2 minutes, including review.",
    cardSummary: "Slip Maker cut preparation time from roughly 20 minutes to 2 per document. That includes the time staff spent checking quantities and correcting order details.",
    status: "Working internal tool",
    role: "Workflow design, implementation, testing, packaging, and rollout",
    featured: false,
    topics: ["Local LLM", "Document automation", "Structured output", "Human review"],
    evidenceLevel: "Deployed internal tool",
    aiInvolvement:
      "Llama 3.2 performs bounded local extraction. AI assistance also contributed to coding and packaging the application.",
    revisionDate: "2026-12-17",
    currentLimits:
      "Extraction still requires human confirmation, particularly when document structure or language varies.",
    sections: [
      {
        paragraphs: [
          "Purchase orders come in different layouts, and customer documents needed to stay on site. I ran Llama 3.2 locally through Ollama to extract the order details. The part thumbnails came straight from the STL files, so I used code to generate them and lay out the fields for review.",
          "I used AI coding assistance to implement the tool and package it for Windows.",
          "Staff check the extracted fields before generating the printable Excel slip.",
        ],
      },
      {
        heading: "When to switch to manual entry",
        paragraphs: [
          "A missing finishing instruction or an incorrect quantity can be corrected during review. When an order arrives as an unstructured block of text, staff can skip extraction and enter the details manually.",
          "The review mattered on French purchase orders, where the model occasionally put part-level details in the wrong column or misread quantities.",
          "Slip Maker was used by production-floor staff and temporarily supported the digital shop-traveller workflow before the broader production platform replaced that function. It remains available when the document-generation need occurs.",
        ],
      },
    ],
  },
];

export function getWorkEntry(slug: string) {
  return workEntries.find((entry) => entry.slug === slug);
}
