# Mableton Access
### Georgia 311 Challenge · Team 2: Reach Every Resident
**Rakesh Olanda · Owen Brown · Charles Butler III**  
**Morehouse College · Prototype brief · October 2026**

## Page 1 — Need and solution

### Problem

As one of Georgia's newest cities, Mableton is working to make public information and resources easier to reach. A resident may not know which page to open, which agency to ask, or how to find information in a usable format. Language, disability, and digital-literacy barriers can add to that effort. Some responsibilities may also sit with Cobb County rather than the City.

These are the issues our project is designed around. They are not a claim that every resident has the same experience. We have not tested the prototype with residents or measured its impact.

### Evidence and limits

We started with five public links provided for the project: the City website, Resident Resource Guide, 2045 Comprehensive Plan, City Clerk page, and a 2024 meeting packet. On October 28, 2026, direct requests to the four supplied `mableton.gov` pages returned HTTP 403 from our development environment. On October 29, we reviewed the City's Departments page and its current Calendar, Agenda Center, and Archive Center through a browser research tool. The department summaries use the City's public department descriptions; they are not detailed service instructions. The special-meeting PDF text could not be extracted, and the 2045 plan's findings are not summarized here. See [DATA_SOURCES.md](./DATA_SOURCES.md).

### Residents and proposed solution

Mableton Access gives residents three direct paths: find a service, browse plain-language summaries of 11 City departments, or open the City's live calendar and document pages. Residents can choose from six interface languages, adjust text size or contrast, and follow an official link for current details. The site complements existing City resources. It is a student prototype, not an official City service or an emergency reporting system.

### Main features

- Three top-level tabs for service search, department browsing, and meetings/documents.
- Search and category filters for government information, resident resources, planning, City Clerk information, and a public meeting record.
- Summaries and source links for 11 City departments, with translated draft summaries in English, Spanish, Simplified Chinese, Vietnamese, Korean, and Portuguese.
- A rolling three-month calendar of public meeting records, agendas, minutes, and available recordings, alongside official City Calendar, Agenda Center, and Archive Center links. The live feed is a convenience view, not a replacement for official notices.
- Detail views with source links, agency attribution, and a reminder to confirm current information.
- An informational Mableton AI Assistant using a server-side Gemini function, a small keyword-retrieved knowledge base, source-ID validation, and official links. It answers in English or Spanish only; a live Gemini response still needs an end-to-end test with credentials.
- A separate local service-directory search remains available when the assistant is disabled or unavailable.
- Browser speech output when a matching voice is installed.
- Keyboard-operable navigation, adjustable text size, high contrast, visible focus, and responsive layouts.

## Page 2 — Delivery, responsibility, and impact

### Technical implementation

The app uses React, TypeScript, Vite, static JSON, a Vercel serverless function, and Google's `@google/genai` SDK. Directory search runs locally. The Gemini key is held by the backend, not the browser; questions submitted to the assistant are sent to Google Gemini and are not logged or persisted by this app. There is no database, account, or resident submission/publication workflow. GitHub Pages remains a static, AI-disabled deployment; Vercel is required for the serverless route, subject to current free-plan eligibility and terms.

### Accessibility and responsible information

The interface uses semantic page regions and labeled controls, keyboard-operable tabs, a skip link, visible keyboard focus, top-right font-size and high-contrast controls, and optional browser SpeechSynthesis. AI responses have a polite screen-reader announcement, official source links, and a speech control. Five non-English interface languages are draft translations, not approved municipal translations; the AI itself accepts English and Spanish only. The language set is a pilot choice, not a measured ranking of Mableton residents' languages. The official source pages may still be in English. Neither accessibility conformance nor language quality has been audited. Human review and resident testing are prerequisites to public use.

The app links to public City pages and short department summaries based on official department descriptions. It intentionally omits unverified phone numbers, hours, detailed procedures, and service eligibility claims. It collects no personal resident information and sends no messages. A City content owner should confirm agency responsibility, current URLs, and update cadence before adoption.

### Feasibility, cost, and adoption

The prototype has a backend function but no billing-enabled service. Gemini model access has a limited free tier subject to project/model quotas. Vercel Hobby is for personal, non-commercial use; eligibility for this public-service context must be confirmed before deployment. GitHub Pages can host only the static demo, which disables AI. Neither provider's terms are guaranteed to remain unchanged, and the team has not obtained a deployment confirmation or verified a live Gemini answer. Future costs could include domain registration, professional translation, accessibility testing, security review, staff time, or city-supported hosting and maintenance.

The adoption path is a limited city-reviewed pilot, resident usability/accessibility testing, content expansion only after verification, and a decision about linking from the official website. A named owner must review links and content regularly.

### Civic impact and judging

We hope the separate paths and summaries make it easier to reach a useful official page without knowing its exact title. We have not measured that yet. A pilot could test whether residents can find assigned information, which searches fail, and whether the language and accessibility options help. The prototype addresses the judging categories through its service directory, department guide, multilingual interface, accessibility controls, live public-source links, no-data-collection design, and low-cost static hosting. Those are features and goals, not measured results.

### Sources

Official resource links and their access outcomes are listed in [DATA_SOURCES.md](./DATA_SOURCES.md). This two-section brief is formatted for approximately two pages when exported with standard document margins and readable type; exact pagination depends on the export settings.
