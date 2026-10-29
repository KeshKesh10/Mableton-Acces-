# Mableton Access

Mableton Access is our student prototype for the Georgia 311 Challenge, Team 2 — Reach Every Resident. It gives residents one place to search a small set of Mableton links and continue to the official source. This is not a City of Mableton service or an emergency reporting system.

## Team

- Rakesh Olanda
- Owen Brown
- Charles Butler III
- Morehouse College

## Problem and proposed solution

Residents can have trouble finding the right City page, especially when government language or an English-only website creates an extra barrier. Mableton Access gives residents three direct paths: search for a service, browse what City departments do, or open the City's current calendar and document pages. Short department summaries are available in six languages, with direct links to the official pages for current details. This is a student prototype, not a City service.

## Features

- Three keyboard-accessible views for finding a service, browsing 11 City departments, and opening current meetings and documents.
- Client-side search and category filtering across five official resource links, plus department search.
- English, Spanish, Simplified Chinese, Vietnamese, Korean, and Portuguese interface and department summaries.
- Direct links to the City's live calendar, Agenda Center, and Archive Center; the app does not copy dates or documents that could become outdated.
- A resource details view with agency attribution, usage instructions, and source link.
- A resident-help prompt that searches local resource links; the AI guide is labeled as coming soon and is not connected.
- Browser text-to-speech when a matching device voice is available.
- Adjustable text size, high-contrast mode, visible keyboard focus, and skip navigation.
- A visible student-project disclaimer and a notice that the linked information needs City review.
- An original Mableton Access wordmark in green, distinct from the City's official logo.
- No account, resident data collection, database, external AI service, or API key.

## Technology

React, TypeScript, Vite, CSS, and a local JSON file. No application server or API key is required.

## Run locally

Requirements: Node.js 22 or later and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To create and preview a production build:

```sh
npm run build
npm run preview
```

## Deployment

The repository includes a GitHub Actions workflow for GitHub Pages. Push to `main`, then in the repository settings choose **Pages → Build and deployment → GitHub Actions**. The workflow builds the static site and deploys the `dist` directory. The Vite base path is configured for this repository name. GitHub Pages availability and terms may change; verify repository eligibility and deployment status before the demo. No custom domain or billing-enabled service is required.

## Data sources and limitations

The original resource links were supplied for this project. The department summaries are based on the City's official Departments page, checked October 29, 2026. Each summary links to the related City page. Meeting and document listings open the City's live Calendar, Agenda Center, and Archive Center rather than copying event details into this static app. See [docs/DATA_SOURCES.md](./docs/DATA_SOURCES.md) for sources and review notes.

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

## Known limitations and responsible use

- Department summaries are brief navigation aids, not a complete or authoritative service catalog. Confirm current details and procedures on the official City page.
- Non-English translations are prototype drafts, not approved City translations; qualified human review and resident testing are needed before publication.
- Speech output depends on browser support and an installed voice for the selected language. It is not a substitute for accessible text.
- No residents have participated in a usability or accessibility study; no impact results are claimed.
- The app does not collect personal resident information, accept reports, send messages, or provide emergency response.
- Department summaries live in `src/data/departments.json`; a named content owner and review schedule are needed to keep them current. The meetings and documents tabs link to live City pages.

## Judging criteria

For judging, we can demonstrate the working directory, search and filters; explain the access and language choices; show that the app uses public links and collects no resident data; and describe how a small static site could be maintained. These are design choices, not measured impact or City endorsement.

Language selection reflects the team's inclusive pilot scope and nearby Cobb County School District evidence of translation and interpretation support. It is not a claim about the most-spoken languages or language rankings within Mableton; the City should validate priorities with residents.
