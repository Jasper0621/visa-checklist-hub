export type VisaGuideSection = {
  title: string;
  body: string[];
};

export type VisaGuide = {
  slug: string;
  title: string;
  country: string;
  visaType: string;
  lastUpdated: string;
  summary: string;
  sections: VisaGuideSection[];
};

export const visaGuides: VisaGuide[] = [
  {
    slug: "france-schengen-tourist-visa",
    title: "France Schengen Tourist Visa Guide",
    country: "France",
    visaType: "Schengen Tourist Visa",
    lastUpdated: "2026-05-11",
    summary:
      "Prepare a France tourist visa application with a clear view of common documents, trip evidence, financial proof, and final checks.",
    sections: [
      {
        title: "Who this guide is for",
        body: [
          "This guide is for travelers planning a short tourism stay in France or using France as the main destination in the Schengen Area.",
          "Requirements can vary by nationality, residence country, consulate, and application center. Always confirm the current official checklist before submission.",
        ],
      },
      {
        title: "Core documents",
        body: [
          "Applicants commonly prepare a valid passport, completed Schengen application form, recent visa photo, travel medical insurance, itinerary, accommodation proof, and financial evidence.",
          "The documents should tell a consistent story about the trip dates, planned stay, funding, and intention to leave the Schengen Area on time.",
        ],
      },
      {
        title: "Client preparation notes",
        body: [
          "Review spelling, dates, passport details, and travel dates across all forms and supporting documents before the appointment.",
          "Do not share unnecessary private data in public channels. This website does not collect client documents or private case files.",
        ],
      },
    ],
  },
  {
    slug: "spain-schengen-tourist-visa",
    title: "Spain Schengen Tourist Visa Guide",
    country: "Spain",
    visaType: "Schengen Tourist Visa",
    lastUpdated: "2026-05-11",
    summary:
      "A practical overview for organizing a Spain tourist visa file, including forms, itinerary, accommodation, insurance, and financial evidence.",
    sections: [
      {
        title: "Who this guide is for",
        body: [
          "This guide is for short-stay tourism applicants visiting Spain as their main Schengen destination.",
          "Spain visa requirements may differ depending on the consulate or visa application center handling the file, so official instructions should be checked before submission.",
        ],
      },
      {
        title: "Common document categories",
        body: [
          "Most applicants should expect to organize identity documents, a signed application form, photos, travel bookings, accommodation documents, insurance, and evidence of financial means.",
          "If the applicant is employed, self-employed, a student, retired, sponsored, or a minor, additional supporting documents may apply.",
        ],
      },
      {
        title: "Before the appointment",
        body: [
          "Confirm that reservations, dates, forms, and insurance validity align with the planned travel period.",
          "Use the checklist builder to prepare a client-facing document list, then compare it with the official Spain checklist for the applicant's location.",
        ],
      },
    ],
  },
  {
    slug: "united-states-b1-b2-visitor-visa",
    title: "United States B1/B2 Visitor Visa Guide",
    country: "United States",
    visaType: "B1/B2 Visitor Visa",
    lastUpdated: "2026-05-11",
    summary:
      "Organize a U.S. B1/B2 visitor visa interview file with application confirmations, travel purpose evidence, and home country ties.",
    sections: [
      {
        title: "Who this guide is for",
        body: [
          "This guide is for temporary visitors applying for a U.S. B1/B2 visa for tourism, business meetings, conferences, family visits, medical visits, or similar temporary purposes.",
          "Interview preparation should be honest, concise, and consistent with the DS-160 and supporting documents.",
        ],
      },
      {
        title: "Core preparation",
        body: [
          "Applicants typically bring the DS-160 confirmation page, appointment confirmation, passport, and any documents requested by the specific embassy or consulate.",
          "Supporting evidence may include an itinerary, invitation, employment or study proof, business documents, funding explanation, and evidence of ties outside the United States.",
        ],
      },
      {
        title: "Important cautions",
        body: [
          "A strong document file does not guarantee visa approval. The final decision belongs to the consular officer under applicable law and policy.",
          "Do not store passport numbers, appointment account details, bank statements, or private client case information in this project.",
        ],
      },
    ],
  },
];
