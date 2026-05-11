<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project Goal

Visa Checklist Hub is an open source website for visa information sharing and client checklist preparation. It should remain professional, client friendly, and privacy first.

# Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS

# Core Pages

- `/` home page
- `/guides` visa guides index
- `/guides/[slug]` visa guide detail page
- `/checklist` checklist builder
- `/faq` frequently asked questions
- `/privacy` privacy policy
- `/disclaimer` disclaimer

# Privacy Rules

- Do not add a database.
- Do not add authentication.
- Do not add payment.
- Do not add file upload.
- Do not store passport numbers.
- Do not store ID numbers.
- Do not store bank statements.
- Do not store phone numbers.
- Do not store UID.
- Do not store visa appointment account details.
- Do not store private client case information.
- Do not include real customer data.

# Development Rules

- Use English content for the first version.
- Keep wording professional and client friendly.
- Remind users to check official requirements before submission.
- Make clear that visa approval is not guaranteed.
- Avoid heavy dependencies and unnecessary animations.
- Keep the interface clean, mobile friendly, and aligned with a white and slate palette.

# Build Command

```bash
npm run build
```
