export type ChecklistItem = {
  id: string;
  name: string;
  required: boolean;
  note: string;
  warning?: string;
};

export type ChecklistSection = {
  title: string;
  items: ChecklistItem[];
};

export type ChecklistTemplate = {
  id: string;
  country: string;
  visaType: string;
  applicantType: string;
  lastUpdated: string;
  summary: string;
  sections: ChecklistSection[];
};

export const checklistTemplates: ChecklistTemplate[] = [
  {
    id: "france-schengen-tourist",
    country: "France",
    visaType: "Schengen Tourist Visa",
    applicantType: "Short-stay tourism applicant",
    lastUpdated: "2026-05-11",
    summary:
      "A client-friendly preparation checklist for travelers applying for a France short-stay Schengen tourist visa.",
    sections: [
      {
        title: "Identity and Application Forms",
        items: [
          {
            id: "fr-passport",
            name: "Valid passport",
            required: true,
            note: "Passport should normally be valid for at least three months after planned departure from the Schengen Area and include blank visa pages.",
            warning: "Do not enter or store passport numbers in this website.",
          },
          {
            id: "fr-application-form",
            name: "Completed Schengen visa application form",
            required: true,
            note: "Complete the official application form accurately and sign it before submission.",
          },
          {
            id: "fr-photo",
            name: "Recent passport-style photograph",
            required: true,
            note: "Use a recent photo that follows the official Schengen photo specifications.",
          },
        ],
      },
      {
        title: "Travel Plan",
        items: [
          {
            id: "fr-itinerary",
            name: "Travel itinerary",
            required: true,
            note: "Prepare planned dates, cities, and entry or exit details.",
          },
          {
            id: "fr-accommodation",
            name: "Accommodation proof",
            required: true,
            note: "Hotel bookings, host invitation documents, or other lodging evidence may be requested.",
          },
          {
            id: "fr-insurance",
            name: "Schengen travel medical insurance",
            required: true,
            note: "Insurance should meet official Schengen coverage requirements for the full travel period.",
          },
        ],
      },
      {
        title: "Financial and Ties Evidence",
        items: [
          {
            id: "fr-funds",
            name: "Proof of sufficient funds",
            required: true,
            note: "Applicants commonly prepare recent bank statements or sponsorship evidence for official review.",
            warning: "Do not upload or store bank statements on this website.",
          },
          {
            id: "fr-employment",
            name: "Employment, study, or business proof",
            required: false,
            note: "A job letter, student letter, business registration, or leave approval can support the application.",
          },
          {
            id: "fr-return-ties",
            name: "Evidence of return ties",
            required: false,
            note: "Property, family, employment, or study ties may help explain the applicant's intention to return.",
          },
        ],
      },
    ],
  },
  {
    id: "spain-schengen-tourist",
    country: "Spain",
    visaType: "Schengen Tourist Visa",
    applicantType: "Short-stay tourism applicant",
    lastUpdated: "2026-05-11",
    summary:
      "A practical checklist for preparing a Spain short-stay Schengen tourist visa file before appointment submission.",
    sections: [
      {
        title: "Identity and Application Forms",
        items: [
          {
            id: "es-passport",
            name: "Valid passport",
            required: true,
            note: "Check passport validity, blank pages, signature requirements, and prior visa copies if requested.",
            warning: "Do not enter or store passport numbers in this website.",
          },
          {
            id: "es-application-form",
            name: "Signed Schengen visa application form",
            required: true,
            note: "Use the current official form required by the Spain visa application center or consulate.",
          },
          {
            id: "es-photo",
            name: "Visa photograph",
            required: true,
            note: "Prepare a recent compliant photograph according to the application center instructions.",
          },
        ],
      },
      {
        title: "Trip Evidence",
        items: [
          {
            id: "es-itinerary",
            name: "Detailed travel itinerary",
            required: true,
            note: "Include planned travel dates, destinations in Spain, and any other Schengen countries.",
          },
          {
            id: "es-transport",
            name: "Transport reservations",
            required: true,
            note: "Prepare flight or transport reservations as required by the official checklist.",
          },
          {
            id: "es-accommodation",
            name: "Hotel bookings or host documents",
            required: true,
            note: "Accommodation should cover the planned stay and match the itinerary.",
          },
          {
            id: "es-insurance",
            name: "Travel medical insurance",
            required: true,
            note: "Insurance should satisfy Schengen minimum coverage and validity requirements.",
          },
        ],
      },
      {
        title: "Financial and Personal Circumstances",
        items: [
          {
            id: "es-funds",
            name: "Financial means evidence",
            required: true,
            note: "Prepare recent financial evidence according to official Spain requirements.",
            warning: "Do not upload or store bank statements on this website.",
          },
          {
            id: "es-work-study",
            name: "Work, study, or business documents",
            required: false,
            note: "Provide documents that explain the applicant's current activity and leave approval if relevant.",
          },
          {
            id: "es-minor-documents",
            name: "Additional minor applicant documents",
            required: false,
            note: "Minor applicants may need birth certificate, parental consent, and guardian documents.",
          },
        ],
      },
    ],
  },
  {
    id: "us-b1-b2-visitor",
    country: "United States",
    visaType: "B1/B2 Visitor Visa",
    applicantType: "Temporary business or tourism visitor",
    lastUpdated: "2026-05-11",
    summary:
      "A preparation checklist for organizing common documents before a United States B1/B2 visitor visa interview.",
    sections: [
      {
        title: "Application and Appointment",
        items: [
          {
            id: "us-ds160",
            name: "DS-160 confirmation page",
            required: true,
            note: "Complete the DS-160 on the official U.S. Department of State website and print the confirmation page.",
            warning: "Do not store visa appointment account details on this website.",
          },
          {
            id: "us-appointment",
            name: "Appointment confirmation",
            required: true,
            note: "Bring the appointment confirmation required by the U.S. embassy or consulate.",
          },
          {
            id: "us-passport",
            name: "Valid passport",
            required: true,
            note: "Check passport validity requirements for your nationality and bring prior passports if relevant.",
            warning: "Do not enter or store passport numbers in this website.",
          },
          {
            id: "us-photo",
            name: "Visa photograph if requested",
            required: false,
            note: "Some applicants may need to bring a printed photo if the uploaded photo is not accepted.",
          },
        ],
      },
      {
        title: "Purpose of Travel",
        items: [
          {
            id: "us-travel-purpose",
            name: "Evidence of travel purpose",
            required: true,
            note: "Prepare an itinerary, meeting agenda, invitation letter, conference details, or tourism plan as applicable.",
          },
          {
            id: "us-invitation",
            name: "Invitation or host letter",
            required: false,
            note: "A host, company, or event invitation can help explain the planned visit.",
          },
          {
            id: "us-trip-funding",
            name: "Trip funding explanation",
            required: false,
            note: "Prepare a clear explanation of who will pay for the trip and supporting evidence if requested.",
            warning: "Do not upload or store bank statements on this website.",
          },
        ],
      },
      {
        title: "Home Country Ties",
        items: [
          {
            id: "us-employment",
            name: "Employment, study, or business proof",
            required: false,
            note: "Bring documents that show current work, study, business ownership, or approved leave.",
          },
          {
            id: "us-family-property",
            name: "Family, property, or community ties",
            required: false,
            note: "Relevant evidence may help explain why the applicant intends to return after a temporary visit.",
          },
          {
            id: "us-prior-travel",
            name: "Prior international travel evidence",
            required: false,
            note: "Prior visas or entry stamps can be useful context when relevant to the case.",
          },
        ],
      },
    ],
  },
];
