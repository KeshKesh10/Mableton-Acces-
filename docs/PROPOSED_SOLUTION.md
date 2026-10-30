# Proposed Solution

## Overview

Mableton Access gives residents direct ways into City information: find a service, browse City departments, open the City's current calendar and document pages, or ask the informational Mableton AI Assistant. Short department summaries use plain language and are translated into six prototype languages. Each department links to its official City page so residents can confirm current details.

The project is an independent student prototype, not a City service or an emergency reporting system. The summaries are a guide to where to start, not complete service instructions.

## What problem it solves

The app addresses a practical question: “Where should I start?” Separate top-level views let residents search a small set of supplied resources, browse summaries of 11 City departments, or go straight to live official calendar and document pages. The interface and department summaries are available in English, Spanish, Simplified Chinese, Vietnamese, Korean, and Portuguese. Residents can also adjust text size, switch contrast, use a keyboard, or listen to a description when their device supports it.

The directory cannot answer individual service questions, decide whether the City or County is responsible, or translate the linked City pages. Department translations are drafts. The meetings view fetches a short-lived, rolling calendar of public CivicClerk records, but this feed may not include the newest City notices; residents should confirm current details with the official source.

## Objectives and features

- Offer distinct navigation for service search, department browsing, and current City updates.
- Make a small selection of official resources searchable by name and description.
- Summarize the responsibilities of 11 City departments and link each summary to its official page.
- Link to the live City Calendar, Agenda Center, and Archive Center instead of maintaining potentially stale event listings.
- Present interface labels and draft department summaries in English, Spanish, Simplified Chinese, Vietnamese, Korean, and Portuguese.
- Offer an English/Spanish AI assistant that retrieves from existing local records, validates cited source IDs, and links to the original official pages.
- Keep local directory search available as a separate fallback when the AI service is disabled or unavailable.
- Offer speech playback using the device's browser speech engine and language voices when available.
- Provide text-size controls, a high-contrast setting, visible focus, and keyboard access.
- Send users to the original government source for authoritative, current information.

## Resident journey

1. A resident opens the prototype and sees its student-project disclaimer and language control.
2. They choose a top-level path: find a service, browse departments, or view meetings and documents.
3. They search resources or departments, or open a live City calendar/document page.
4. They may change languages, increase text size, enable high contrast, or request speech playback where available.
5. They confirm detailed or current information with the official source.

## Why this may improve access

The app gives residents a small set of plain-language paths without requiring them to know a department or page title first. Whether these choices and translations make tasks easier is something we still need to test with residents and City staff.

## Technology and responsible data use

The app uses React, TypeScript, Vite, CSS, and local JSON data. The service-directory search remains in the browser. The AI assistant uses a Vercel serverless API and the official Google `@google/genai` SDK; its key is server-side, and its questions are sent to Gemini. No database, resident account, analytics, or chat-history storage is implemented. Department summaries are static and must be reviewed and redeployed when they change. Calendar, agenda, and document links open the live official pages. GitHub Pages remains a static build and disables the AI assistant.

### AI assistant safeguards and limits

The assistant retrieves up to four relevant City department or existing service records, requests a structured answer, validates every returned source ID, and maps IDs to URLs stored by the application. It has no unrestricted browsing. Link-only resources do not establish the underlying page's facts, and the current data does not establish Cobb County responsibilities. The assistant must admit when a record is insufficient. It is not a City representative or decision-maker; answers may still be inaccurate. Users are told not to enter sensitive information, and questions are not logged by the backend. The feature supports English and Spanish only. If Gemini is unavailable, the local directory remains usable. AI text is not published or sent to residents. The live Gemini round trip has not yet been verified without an API key and deployment; see [AI_INTEGRATION.md](./AI_INTEGRATION.md).

## Expected benefits and evaluation

Expected outcomes to test include whether residents can locate a selected source more easily, understand which organization a page belongs to, use the site with keyboard and assistive settings, and find the language controls. Evaluation should measure task completion, time, errors, and qualitative feedback with participant consent; this prototype has not yet been evaluated.

## MVP limitations and future work

The City should review the department summaries and links, and qualified reviewers should check all non-English text. The AI feature needs a real-key end-to-end test and an AI-enabled serverless deployment before it can be demonstrated as working. We have not tested the app with residents or the City. Before expanding it, we need resident testing, accessibility review, stronger production rate limiting, and a clear owner and schedule for checking the static department information.
