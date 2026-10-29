# Proposed Solution

## Overview

Mableton Access gives residents three direct ways into City information: find a service, browse City departments, or open the City's current calendar and document pages. Short department summaries use plain language and are translated into six prototype languages. Each department links to its official City page so residents can confirm current details.

The project is an independent student prototype, not a City service or an emergency reporting system. The summaries are a guide to where to start, not complete service instructions.

## What problem it solves

The app addresses a practical question: “Where should I start?” Separate top-level views let residents search a small set of supplied resources, browse summaries of 11 City departments, or go straight to live official calendar and document pages. The interface and department summaries are available in English, Spanish, Simplified Chinese, Vietnamese, Korean, and Portuguese. Residents can also adjust text size, switch contrast, use a keyboard, or listen to a description when their device supports it.

The directory cannot answer individual service questions, decide whether the City or County is responsible, or translate the linked City pages. Department translations are drafts and the app does not cache or reproduce current agendas, event dates, or archive files. Residents still need to confirm current details with the official source.

## Objectives and features

- Offer distinct navigation for service search, department browsing, and current City updates.
- Make a small selection of official resources searchable by name and description.
- Summarize the responsibilities of 11 City departments and link each summary to its official page.
- Link to the live City Calendar, Agenda Center, and Archive Center instead of maintaining potentially stale event listings.
- Present interface labels and draft department summaries in English, Spanish, Simplified Chinese, Vietnamese, Korean, and Portuguese.
- Offer a resident-help prompt that currently searches the local directory and displays matching official links.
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

The app uses React, TypeScript, Vite, CSS, and local JSON data. The resident-help box currently searches the local resource directory; it does not send questions anywhere or generate answers. There is no database, account, analytics, or AI service. Department summaries are static and must be reviewed and redeployed when they change. Calendar, agenda, and document links open the live official pages.

### AI-ready direction (not connected in this prototype)

We may add an AI guide later. For now, the box is a local search and the page says so. If we add AI, it should use City-reviewed information, show links for its suggestions, be clear when it cannot answer, and keep credentials out of the browser. The app should still work if the AI service is unavailable. Any resident-facing answers and translations need human review.

## Expected benefits and evaluation

Expected outcomes to test include whether residents can locate a selected source more easily, understand which organization a page belongs to, use the site with keyboard and assistive settings, and find the language controls. Evaluation should measure task completion, time, errors, and qualitative feedback with participant consent; this prototype has not yet been evaluated.

## MVP limitations and future work

The City should review the department summaries and links, and qualified reviewers should check all non-English text. The AI is not connected; the prompt only searches the local resource directory. We have not tested the app with residents or the City. Before expanding it, we need resident testing, accessibility review, and a clear owner and schedule for checking the static department information.
