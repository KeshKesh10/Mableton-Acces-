# Proposed solution

## A useful first stop

Mableton Access starts with a simple idea: residents should be able to describe what they need without already knowing how local government is organized.

We bring resource links, department explanations, meeting records, and an informational assistant into one place. Original sources stay available, but residents can read short explanations and published meeting PDFs without leaving the app.

## A typical visit

1. Choose a language, and adjust text size or contrast if helpful.
2. Browse **Find a service**, or choose **Get help** when you are unsure where to start.
3. In Get help, ask Gemini an original question, choose a guided issue, or use local search. These are separate modes, not three competing panels.
4. Open a department to learn what it does, or go to **Meetings & documents** for recent and upcoming records.
5. Read a document preview or an answer, and check its linked official source before relying on time-sensitive details.

The home page has a translucent dark-green welcome panel over community photos, with a light background tint rather than a heavy full-photo overlay. Its two buttons lead directly to Get help and Departments. The shared footer links the supplied Mableton logo to the City website while retaining the project's independent attribution.

## What happens behind the scenes

The directory filters saved resources in the browser. Guided choices and local question matching share the same curated routing, including multilingual terms and limited typo handling. They do not call Gemini. Unknown responsibilities lead to a clearly labeled starting point rather than an invented agency.

The AI path is different. The server asks Gemini to choose relevant official pages, reads bounded HTML, and can follow actual links discovered on those pages. Gemini then reasons across that text and reviewed local records. The answer's source IDs must match supplied evidence. It is not a fixed FAQ or unrestricted web search. Follow-ups include the last four exchanges as untrusted context, not factual evidence. Refreshing, changing language, or clearing the conversation resets the page-only history.

Meetings come from the public CivicClerk feed, not mock data. The app shows rolling three-month recent/upcoming windows, expandable meeting cards, available recordings, and PDF.js previews. The original City calendar, agenda, and archive pages remain available if a feed or preview fails.

## Access without a wall of content

Four tabs separate tasks. Department and meeting lists open one card at a time. Help examples, privacy details, speech controls, and the district reference map expand only when needed.

The six-language interface supports keyboard use, text scaling, high contrast, and optional matching-language speech. Photos rotate every three seconds, with manual navigation, pause, and reduced-motion handling. These are implemented features, not proof of accessibility conformance or approved translation quality.

## Running and maintaining it

React, TypeScript, Vite, CSS, and JSON keep the frontend straightforward. Vite development, the Docker/Node production server, and Vercel use the shared assistant handler. Docker allows a teammate to open a host's trusted-LAN URL without installing Node or handling the key. GitHub Pages hosts only the AI-disabled static version.

There are no accounts, submissions, resident database, or retained chats. AI questions leave the app for Google processing; do not enter sensitive information. The key stays server-side.

## What we still need to learn

Local tests and real Gemini requests show that the implementation works in the development/Docker environment. They do not establish the accuracy of every answer, a public deployment's readiness, or improved outcomes for residents.

Before a pilot, City staff should verify responsibilities and source content, qualified reviewers should check translations, and residents should try realistic tasks with assistive technology and mobile devices. Hosting, privacy, stronger abuse controls, and an accountable maintenance owner also need decisions. See [Adoption plan](./ADOPTION_PLAN.md) and [Testing](./TESTING.md).
