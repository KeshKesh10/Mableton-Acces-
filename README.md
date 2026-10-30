# Mableton Access

Mableton Access is our student prototype for the Georgia 311 Challenge, Team 2 — Reach Every Resident. It gives residents one place to search a small set of Mableton links and continue to the official source. This is not a City of Mableton service or an emergency reporting system.

## Team

- Rakesh Olanda
- Owen Brown
- Charles Butler III
- Morehouse College

## Problem and proposed solution

Residents can have trouble finding the right City page, especially when government language or an English-only website creates an extra barrier. Mableton Access offers service search, department summaries, live City calendar/document links, and an informational AI assistant. Short department summaries are available in six languages, with direct links to the official pages for current details. This is a student prototype, not a City service.

## Features

- Three keyboard-accessible views for finding a service, browsing 11 City departments, and opening current meetings and documents.
- Client-side search and category filtering across five official resource links, plus department search.
- English, Spanish, Simplified Chinese, Vietnamese, Korean, and Portuguese interface and department summaries.
- A rolling three-month view of public CivicClerk meeting records, with agenda/minutes links, video links when available, and in-page document previews, alongside direct links to the City's official calendar, Agenda Center, and Archive Center.
- A resource details view with agency attribution, usage instructions, and source link.
- A Mableton AI Assistant backed by a server-side Gemini function, with keyword retrieval, validated source IDs, official source links, and a fallback when no relevant record exists. AI responses are informational, not official City guidance.
- A separate local service-directory search that remains available when AI is disabled or unavailable.
- Browser text-to-speech when a matching device voice is available.
- Adjustable text size and high-contrast controls in the top-right header, visible keyboard focus, and skip navigation.
- A visible student-project disclaimer and a notice that the linked information needs City review.
- An original Mableton Access wordmark in green, distinct from the City's official logo.
- No account, database, resident profile, automatic publication, or messaging. Questions sent to the assistant are processed by Gemini; do not enter sensitive personal information.

## Technology

React, TypeScript, Vite, CSS, static JSON, a Vercel serverless function, and Google's `@google/genai` SDK. The Gemini key is read only by the serverless function from `GEMINI_API_KEY`; it is not included in the frontend.

## Run locally

Requirements: Node.js 22.13 or later and npm. Both the Vite dev server and GitHub Pages load real meeting records directly from CivicClerk's public API. Only the AI assistant requires a server-side endpoint.

```sh
npm ci
npm run dev       # frontend with real public meeting data and PDF previews
npm test          # API validation and retrieval tests
```

To run the frontend and serverless function together locally, copy `.env.example` to an ignored `.env.local`, set `GEMINI_API_KEY`, change the non-secret `VITE_AI_ENABLED` flag to `true`, and run `npx vercel dev`. Do not commit `.env.local`. To create the production build:

```sh
npm run build
```

## Deployment

The repository includes a GitHub Actions workflow for GitHub Pages. This static deployment intentionally disables the AI assistant because Pages cannot securely host a server-side Gemini key or API route. For a working AI deployment, deploy the repository to Vercel, add `GEMINI_API_KEY` as a server-side environment variable in the project settings, and do not enable paid Gemini billing. `vercel.json` configures the function and static output. Confirm current eligibility and free-tier terms for both providers before deployment; setup and limitations are in [docs/AI_INTEGRATION.md](./docs/AI_INTEGRATION.md).

## Data sources and limitations

The original resource links were supplied for this project. The department summaries are based on the City's official Departments page, checked October 29, 2026. The AI retrieves from those summaries and the existing resource links; link-only records are not treated as verified page contents. Answers can be incomplete or wrong, and users should check the linked source. Meeting listings load real past and upcoming records directly from the public CivicClerk API; PDF.js renders published PDFs inside the app, with previous/next-page controls and links to the originals. No mock records are shipped. Official City Calendar, Agenda Center, and Archive Center links remain available. See [docs/DATA_SOURCES.md](./docs/DATA_SOURCES.md) and [docs/AI_INTEGRATION.md](./docs/AI_INTEGRATION.md) for review notes.

## Accessibility

The prototype includes semantic page regions, labeled search and filters, keyboard-operable controls, a skip link, focus styles, adjustable text size, high contrast, reduced-motion handling, and SpeechSynthesis support when a matching voice is installed. It has not been formally audited and does not claim WCAG 2.2 AA conformance. See [docs/ACCESSIBILITY.md](./docs/ACCESSIBILITY.md).

## Documentation

- [Problem statement](./docs/PROBLEM_STATEMENT.md)
- [Proposed solution](./docs/PROPOSED_SOLUTION.md)
- [Project brief](./docs/PROJECT_BRIEF.md)
- [Data sources](./docs/DATA_SOURCES.md)
- [Accessibility](./docs/ACCESSIBILITY.md)
- [Adoption plan](./docs/ADOPTION_PLAN.md)
- [Demo script](./docs/DEMO_SCRIPT.md)
- [Testing checklist and results](./docs/TESTING.md)
- [AI integration and limitations](./docs/AI_INTEGRATION.md)

## Known limitations and responsible use

- Department summaries are brief navigation aids, not a complete or authoritative service catalog. Confirm current details and procedures on the official City page.
- Non-English translations are prototype drafts, not approved City translations; qualified human review and resident testing are needed before publication.
- Speech output depends on browser support and an installed voice for the selected language. It is not a substitute for accessible text.
- No residents have participated in a usability or accessibility study; no impact results are claimed.
- Do not enter personal or sensitive information in the assistant. The backend does not log question text, but questions are sent to Google Gemini for generation. The app does not accept service reports, send messages, publish AI content, or provide emergency response.
- Gemini supports English and Spanish questions in this prototype; the translated interface does not mean AI answers are available in the other four interface languages.
- Department summaries live in `src/data/departments.json`; a named content owner and review schedule are needed to keep them current. Meeting data is loaded on demand, not permanently archived. Source availability and browser cross-origin access are required; failures are displayed alongside official source links.

## Judging criteria

For judging, we can demonstrate the working directory, search and filters; explain the access and language choices; show that the app uses public links and collects no resident data; and describe how a small static site could be maintained. These are design choices, not measured impact or City endorsement.

Language selection reflects the team's inclusive pilot scope and nearby Cobb County School District evidence of translation and interpretation support. It is not a claim about the most-spoken languages or language rankings within Mableton; the City should validate priorities with residents.
