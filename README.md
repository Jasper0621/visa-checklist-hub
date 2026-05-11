# Visa Checklist Hub

Visa Checklist Hub is an open source Next.js website for visa information sharing and client checklist preparation. It provides starter visa guides and printable document checklists without collecting sensitive client information.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- React

## Features

- Home page with project positioning and privacy-first scope
- Visa guide index at `/guides`
- Visa guide detail pages at `/guides/[slug]`
- Checklist builder at `/checklist`
- FAQ, privacy policy, and disclaimer pages
- Three starter checklists:
  - France Schengen Tourist Visa
  - Spain Schengen Tourist Visa
  - United States B1/B2 Visitor Visa

## Local Development

```bash
npm install
npm run dev
npm run build
npm run lint
```

Open `http://localhost:3000` after starting the development server.

## Add a New Checklist

1. Open `data/checklists.ts`.
2. Add a new object to `checklistTemplates`.
3. Include `id`, `country`, `visaType`, `applicantType`, `lastUpdated`, `summary`, and `sections`.
4. For each section, include `title` and `items`.
5. For each item, include `id`, `name`, `required`, `note`, and optional `warning`.
6. Do not include private customer data or sensitive identifiers.

## Add a New Guide

1. Open `data/visaGuides.ts`.
2. Add a new object to `visaGuides`.
3. Include `slug`, `title`, `country`, `visaType`, `lastUpdated`, `summary`, and `sections`.
4. Keep wording professional and remind users to check official requirements.
5. Match the guide slug with any links you add elsewhere.

## Privacy Warning

The current version does not collect client documents, passport numbers, ID numbers, bank statements, phone numbers, UID, visa appointment account details, or private client case information. Do not add database, authentication, payment, file upload, or sensitive client data storage without a formal privacy review.

## Disclaimer

This project provides general preparation information only. It is not legal or immigration advice. Visa approval is not guaranteed, and applicants must check current official requirements before submission.
