# Mableton Access

Mableton Access is an independent, mobile-friendly student prototype for the Georgia 311 Challenge, Team 2 — Reach Every Resident. It is intended to make official public information easier to locate and understand; it is not an official City of Mableton service, and it is not an emergency reporting system.

## Team

- Rakesh Olanda
- Owen Brown
- Charles Butler III
- Morehouse College

## Problem and proposed solution

Residents can have trouble finding a useful starting point among government pages, understanding which organization to contact, or using information in a language and format that works for them. Mableton Access addresses that discovery gap: it groups five supplied official links into a searchable, topic-based directory, presents plain-language guidance in six languages, and takes residents back to the original source. It does not deliver city services, establish which agency handles a specific issue, or replace official information.

## Features

- Client-side search and category filtering across five official resource links.
- English, Spanish, Simplified Chinese, Vietnamese, Korean, and Portuguese interface and resource summaries.
- A resource details view with agency attribution, usage instructions, and source link.
- A resident-help prompt that searches local resource links; the AI guide is labeled as coming soon and is not connected.
- Browser text-to-speech when a matching device voice is available.
- Adjustable text size, high-contrast mode, visible keyboard focus, and skip navigation.
- A visible student-prototype disclaimer and source-verification notice.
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

The application contains links to five public resources supplied for this project: the City of Mableton website, Resident Resource Guide, 2045 Comprehensive Plan, Office of the City Clerk, and a January 24, 2024 special-meeting document. On October 28, 2026, requests to the four `mableton.gov` pages returned HTTP 403 in the development environment. The provided PDF URL was reachable, but its text could not be extracted in that environment. Accordingly, the app presents link-only descriptions, not verified descriptions of city services. Resource pages, responsibilities, contact details, and translations must be reviewed by city staff and language reviewers before public use. See [docs/DATA_SOURCES.md](./docs/DATA_SOURCES.md).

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

- Source-page content and service-specific responsibilities have not been verified because the city website blocked access from the development environment. Do not treat this directory as a complete or authoritative service catalog.
- Translations are prototype drafts, not approved City translations; qualified human review and resident testing are needed before publication.
- Speech output depends on browser support and an installed voice for the selected language. It is not a substitute for accessible text.
- No residents have participated in a usability or accessibility study; no impact results are claimed.
- The app does not collect personal resident information, accept reports, send messages, or provide emergency response.
- Update the static JSON data and re-deploy to change content. A named content owner and review schedule are needed before adoption.

## Judging criteria

The prototype is designed to address civic impact by reducing friction to public information; working prototype by providing search, filtering, details, and source links; equity and accessibility through six-language draft content and assistive settings; responsible data use by keeping data static and collecting no personal information; feasibility and cost through a static, dependency-light deployment; and communication through a short demo and project brief. These are design goals, not measured outcomes or official endorsement.

Language selection reflects the team's inclusive pilot scope and nearby Cobb County School District evidence of translation and interpretation support. It is not a claim about the most-spoken languages or language rankings within Mableton; the City should validate priorities with residents.
