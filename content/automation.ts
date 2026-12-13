export const automationProjects = [
  {
    method: "AI-assisted development",
    title: "An in-house ERP prototype",
    description:
      "Before choosing a platform, I mapped how orders, parts and builds fit together. With AI coding assistance, I built a working ERP prototype to test those relationships against shop-floor scenarios.",
    decision:
      "The prototype gave us a way to compare ideas for handling exceptions, such as a reprint that affects only one part of an order.",
  },
  {
    method: "Local AI",
    title: "Keeping order data local",
    description:
      "Customer purchase orders needed to stay on site. For Slip Maker, I ran Llama 3.2 locally through Ollama so the tool could extract order details without sending documents to an external AI service.",
    decision:
      "The model drafts the fields. Staff verify quantities and part details before the software generates the final slip.",
  },
  {
    method: "API integration",
    title: "A live shift handover",
    description:
      "What does the incoming shift need to see first? I used the Phasio API to bring live job status, deadlines and progress into a single dashboard for the floor.",
    decision:
      "The dashboard automates the update. Shift leads decide which jobs take priority and where to assign people.",
  },
];
