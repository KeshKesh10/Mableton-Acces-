# Proposed Solution

## Overview

We built Mableton Access as a small, responsive directory of public Mableton links. Residents can search by word, browse by topic, and open the original source. It is a student project, not a City service or an emergency reporting system.

We could not review the City pages from our development environment, so the five current entries are starting points only. They are not verified instructions for city services. City staff should confirm the pages and details before a pilot, and qualified reviewers should check the translations.

## What problem it solves

The app addresses a practical question: “Where should I start?” It puts five supplied links in one place, lets residents search or browse by topic, and gives a short explanation before sending them to the source. English, Spanish, Simplified Chinese, Vietnamese, Korean, and Portuguese are available in the interface and resource summaries. Residents can also adjust text size, switch contrast, use a keyboard, or listen to a description when their device supports it.

The directory cannot answer service questions, decide whether the City or County is responsible, or translate the linked pages. It makes a starting point easier to find; residents still need to confirm current details with the source.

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

The app gives residents one consistent way to search a handful of links instead of needing to know a page title first. Whether that makes tasks easier is something we still need to test with residents and City staff.

## Technology and responsible data use

The app uses React, TypeScript, Vite, CSS, and a local JSON file. The resident-help box currently searches that same file. It does not send questions anywhere or generate answers. There is no database, account, analytics, or AI service. Updating the links means changing the data file and deploying the site again.

### AI-ready direction (not connected in this prototype)

We may add an AI guide later. For now, the box is a local search and the page says so. If we add AI, it should use City-reviewed information, show links for its suggestions, be clear when it cannot answer, and keep credentials out of the browser. The app should still work if the AI service is unavailable. Any resident-facing answers and translations need human review.

## Expected benefits and evaluation

Expected outcomes to test include whether residents can locate a selected source more easily, understand which organization a page belongs to, use the site with keyboard and assistive settings, and find the language controls. Evaluation should measure task completion, time, errors, and qualitative feedback with participant consent; this prototype has not yet been evaluated.

## MVP limitations and future work

The links still need City review, and all non-English text is draft translation. The AI is not connected; the prompt only searches the directory. We have not tested the app with residents or the City. Before expanding it, we need to verify the entries, review translations with fluent speakers, test accessibility, and decide who will keep the information current.
