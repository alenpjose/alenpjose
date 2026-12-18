import type { Article } from "./types";

export const publishedArticles: Article[] = [
  {
    slug: "reprints-at-shift-change",
    title: "What a prototype taught me before an ERP rollout",
    takeaway: "Phasio gave me a starting structure. I still had to map how the floor worked and decide what to roll out first.",
    sections: [
      {
        heading: "The work I could reuse",
        paragraphs: [
          "By the time I chose Phasio, I had already built a smaller tool in SharePoint and put it into daily use. That meant I had worked through the details of moving an order from one shift to the next before I had to configure those steps in an ERP.",
          "Phasio came with the skeleton. I had to map our process and recreate it inside the platform. Having built the earlier tool helped me decide which parts needed attention first and break the deployment into stages.",
          "One way to see how much detail sits inside a single step is to follow a reprint through a shift change.",
        ],
      },
      {
        heading: "Nine parts on the bench",
        paragraphs: [
          "Imagine an order for ten parts. Nine pass inspection. The tenth needs another print, and the customer is expecting a shipment tomorrow. The shift is ending.",
          "A job marked 90% complete tells the next person very little. Are they waiting for the last part to cool? Has it failed inspection? Has somebody already put a replacement into the next build? The same number fits all three situations.",
          "This is a fictional order, but the handover problem is familiar. Before our ERP rollout, the answer could be in an email, a spreadsheet, a paper note or a phone call.",
        ],
      },
      {
        heading: "Put the missing part back into the plan",
        paragraphs: [
          "A note saying that a part failed explains why the order is short. The person preparing the next build also needs to see the replacement alongside the other parts competing for space.",
          "In Phasio, the team can return the scrapped part to the print queue. When the next shift groups parts by deadline for nesting, the replacement is there to consider. The order conversation and handover explain how it got there.",
        ],
      },
      {
        heading: "What can leave today?",
        paragraphs: [
          "Go back to those nine good parts. If the customer can accept a partial shipment, we can split the batch and prepare the documents in the same workflow. If all ten have to arrive together, the replacement now determines when the order can leave.",
          "The dashboard I built pulls live job data from the Phasio API. It helps the team see which orders need attention. Deciding where to put people and what to build next stays with the team.",
          "That gives me a practical test for a handover. Can the incoming shift find the missing part, tell whether someone has already queued it and decide what can ship without having to call the person who just went home?",
        ],
      },
    ],
  },
  {
    slug: "checking-a-production-slip",
    title: "When the right quantity lands on the wrong line",
    takeaway: "How I divided the work of preparing a production slip between a local language model, code and the person checking the order.",
    sections: [
      {
        heading: "A total that still adds up",
        paragraphs: [
          "Suppose a purchase order calls for two brackets and eight covers. The production slip says eight brackets and two covers. Both documents add up to ten parts. Even a check that every quantity appears somewhere on the original would pass.",
          "That example is illustrative. The issue I saw with Slip Maker was that on some French purchase orders the model misread a quantity or placed part details in the wrong column. A neatly formatted slip could still give the floor the wrong instructions.",
        ],
      },
      {
        heading: "Three jobs inside one document",
        paragraphs: [
          "Purchase orders arrive in different layouts. I used Llama 3.2 running locally through Ollama to read the order details and put them into fields that staff could review.",
          "The STL files already contained the geometry. Code generated a thumbnail for each part and arranged the information for the slip. There was no need to ask a language model what the part looked like.",
          "Staff could correct the extracted fields before generating the printable Excel file. In the bracket example, the useful comparison is between each part and its quantity on the original order. Checking the total alone would let the mistake through.",
        ],
      },
      {
        heading: "Count the time spent checking",
        paragraphs: [
          "The part of the process worth timing ends when someone has a slip they can use. Preparing one took roughly 20 minutes before Slip Maker and about 2 minutes with it, including review. Those are approximate times from normal use.",
          "The production platform eventually took over the digital shop traveller. Slip Maker is still available for standalone documents. If I were testing a new extraction model, I would keep the swapped quantities as a test case. I would want to know whether each value stayed attached to the right part.",
        ],
      },
    ],
  },
];
