# Mableton Access

**Georgia 311 Challenge - Team 2: Reach Every Resident**

**Rakesh Olanda, Owen Brown, Charles Butler III - Morehouse College**

October 2026

## What we built, and why

Someone looking for a permit, a meeting agenda, or help with a neglected property should not have to know the name of the right department first. Mableton Access brings a few useful starting points together, with plain-language guidance and links back to the public source.

The app is an independent student project. It does not take service requests or replace the City website. We have not run a resident study, so easier access is our goal, not a measured result.

## Four ways to find information

- **Find a service:** search or filter five saved resources and open their details.
- **Get help:** ask an original question in English or Spanish, choose an issue in the guided finder, or search locally without AI. Only one help mode appears at a time.
- **Departments:** browse 11 departments, expand one for a short explanation and preparation tips, then open its official page.
- **Meetings & documents:** see recent meetings and the next three months of published CivicClerk records. Open agendas and minutes in the page, or follow available video and original-document links.

The home page is titled “Mableton services and local information.” Below the photos, “How do I...” groups questions about property, permits, records, parks, business, and government. Each opens local resource guidance rather than sending an AI question or submitting a service request. The layout takes inspiration from a municipal directory; its content remains specific to Mableton.

The home page uses six supplied community photos, with a translucent dark-green panel behind the welcome text so the pictures remain visible. A linked City logo appears in the shared footer beside the independent-project attribution. It is not a claim of endorsement.

## Access and language

The interface and local guidance support English, Spanish, Simplified Chinese, Vietnamese, Korean, and Portuguese. Text-size and contrast controls sit beside the language selector. Keyboard navigation, a skip link, visible focus, and optional speech give residents other ways to use the page. The photo carousel has pause and manual controls and respects reduced motion.

Translations need qualified review. Speech needs a matching installed voice, and PDFs may not contain usable text. We have not completed an accessibility audit or claimed WCAG conformance. The six languages are a pilot choice, not a ranking of languages spoken in Mableton.

## What the AI actually does

Gemini receives the resident's question, selects official government pages, and works from readable page text and relevant reviewed records. It can answer questions outside the suggestions and saved directory; those buttons are examples, not the only supported questions.

The app sends the last four question/answer exchanges with follow-ups. This page-only history is cleared on refresh, language change, or Clear conversation; it is not saved in browser storage. Citations are checked against the evidence supplied to the model, but that does not make every claim correct. The assistant is informational, not a government representative, and cannot submit a report or make a decision.

## How it runs

The frontend uses React, TypeScript, Vite, and local JSON. A server-side API uses Google's SDK; the key never belongs in the browser. The app has no resident accounts or database and does not store or log question text. AI questions are nevertheless sent to Google, so residents must not include sensitive information.

Docker serves the built app and API together. One host can share a trusted-LAN URL so a teammate needs no Node installation, key, or environment changes. Local Vite also supports the API. GitHub Pages serves a static, AI-disabled demo; Vercel is another full-stack option, not the only one.

Real-key English/Spanish requests and a Docker AI response have been verified locally. That is not verification of a public Vercel deployment or access from a teammate's actual device. See [Testing](./TESTING.md).

## What adoption would take

A useful pilot needs a City content owner, checked service responsibilities and links, reviewed translations, resident testing, accessibility review, and suitable hosting/privacy/abuse controls. The prototype's per-process rate limit is not production protection. Provider quotas and hosting terms need checking; we do not promise permanent free operation or enable paid billing to work around limits.

We would measure whether residents can complete realistic tasks, where they get stuck, and whether the language and access controls help. We have not collected those results yet.

Source dates and access limits are in [Data sources](./DATA_SOURCES.md). The working demo is described in [Demo script](./DEMO_SCRIPT.md), and the handoff steps are in [Adoption plan](./ADOPTION_PLAN.md).
