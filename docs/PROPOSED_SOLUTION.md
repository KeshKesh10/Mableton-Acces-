# Proposed Solution

## Overview

Mableton Access is a free, responsive web prototype that helps residents find a starting point among selected public Mableton resources. It complements rather than replaces the official city website. It is a student project, not an official City of Mableton service or an emergency reporting system.

Because the official website pages could not be reviewed from the development environment, the current MVP provides five source links with explicit link-only descriptions. It does not claim to contain verified instructions for individual city services. City staff and qualified language reviewers should verify and approve content before any public pilot.

## What problem it solves

The app solves a limited wayfinding problem: public information may be spread across pages, and a resident may not know which page to open first. Instead of asking residents to navigate a list of unrelated URLs, it brings five supplied official links into one place where people can search, browse by topic, read a brief description, and continue to the source. Six language options, text-size and contrast controls, keyboard navigation, and optional speech give residents different ways to use that directory.

It does not itself answer service questions, verify eligibility or agency jurisdiction, translate the linked City websites, or guarantee successful access to an external page. It reduces one navigation step and makes the handoff clearer; it cannot replace City confirmation or direct service delivery.

## Objectives and features

- Make a small selection of official resources searchable by name and description.
- Let visitors filter five resource categories and open a clear detail view.
- Present interface labels and draft resource descriptions in English, Spanish, Simplified Chinese, Vietnamese, Korean, and Portuguese.
- Offer a resident-help prompt that currently searches the local directory and displays matching official links.
- Offer speech playback using the device's browser speech engine and language voices when available.
- Provide text-size controls, a high-contrast setting, visible focus, and keyboard access.
- Send users to the original government source for authoritative, current information.

## Resident journey

1. A resident opens the prototype and sees its student-project disclaimer and source-review notice.
2. They search for a word or select a resource category.
3. They open a result to see its source title, agency attribution, and guidance to verify current details.
4. They may change languages, increase text size, enable high contrast, or request speech playback.
5. They follow the external link and confirm information with the official source.

## Why this may improve access

The prototype puts a few source links behind a consistent search and category interface, with larger text, language switching, and an accessible path to the original. It does not assert that city information is absent from existing channels or that the prototype improves outcomes before evaluation. Its value should be tested with residents and city staff.

## Technology and responsible data use

React, TypeScript, Vite, CSS, and local JSON provide a small static application suitable for free static hosting, subject to provider terms and availability. The resident-help prompt is a local directory search only: it does not use a language model, send the prompt to a server, or generate an answer. No database, account, API keys, analytics, or user submissions are included. Content is curated as static records and changes require code review and redeployment.

### AI-ready direction (not connected in this prototype)

The interface marks AI guidance as coming soon. The current prompt is usable as a transparent local search so residents can try the same starting workflow before AI is added. A future implementation should connect through a server-side component, keep provider credentials out of browser code, answer only from City-reviewed sources, link each recommendation to its source, say when the available information is insufficient, and avoid retaining personal resident questions. Human review is required for resident-facing translations and content. The static app remains useful if no AI service is configured or available.

## Expected benefits and evaluation

Expected outcomes to test include whether residents can locate a selected source more easily, understand which organization a page belongs to, use the site with keyboard and assistive settings, and find the language controls. Evaluation should measure task completion, time, errors, and qualitative feedback with participant consent; this prototype has not yet been evaluated.

## MVP limitations and future work

The content is link-only pending direct source review, all non-English text is draft translation, the record set is intentionally limited, and Web Speech availability varies by device and language. The AI guide is not connected; the prompt only searches the local directory. The language set is an inclusive starting point, not a ranking of Mableton's language communities. No city or resident validation has occurred. Future work should first verify services and agency roles, review translations with qualified speakers, conduct accessibility and resident testing, set a content owner and update schedule, and only then consider expanding the directory or adding a carefully bounded AI service.
