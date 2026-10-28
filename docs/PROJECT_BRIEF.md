# Mableton Access
### Georgia 311 Challenge · Team 2: Reach Every Resident
**Rakesh Olanda · Owen Brown · Charles Butler III**  
**Morehouse College · Prototype brief · October 2026**

## Page 1 — Need and solution

### Problem

As one of Georgia's newest cities, Mableton faces the challenge of making government services, public information, and community resources accessible to its diverse population. Residents who face language barriers, disabilities, limited digital literacy, or difficulty navigating government websites may struggle to locate and understand essential city services. Project materials describe translation, disability accommodations, technology access, and inclusive engagement as relevant planning considerations. Some services may also be administered by Cobb County rather than the City, which can make it difficult for residents to identify the correct agency.

These are the problem areas the team intends to address, not claims about every resident's experience. The prototype has not yet been tested with residents and does not report survey findings or measured impact.

### Evidence and limits

The public resources supplied for this project include the City of Mableton website, its Resident Resource Guide, the Mableton 2045 Comprehensive Plan, the Office of the City Clerk page, and a special-meeting agenda packet. From the development environment, the four `mableton.gov` pages returned HTTP 403 on October 28, 2026. The PDF URL was reachable, but its text could not be extracted. The team therefore does not claim independent verification of service details or planning findings in this build. Before a pilot, city staff should review each source and the problem evidence; the source access limitation is recorded in [DATA_SOURCES.md](./DATA_SOURCES.md).

### Residents and proposed solution

Mableton Access is a mobile-friendly, no-cost-to-use starting point for five official resource links. It is intended for residents seeking government information, including people who prefer Spanish, Simplified Chinese, Vietnamese, Korean, or Portuguese, use assistive technology, benefit from larger text, or want simpler navigation. It complements existing city resources; it is not an official City service, an emergency reporting system, or a replacement for government staff.

### Main features

- Search and category filters for government information, resident resources, planning, City Clerk information, and a public meeting record.
- English, Spanish, Simplified Chinese, Vietnamese, Korean, and Portuguese interface labels and draft translated text.
- Detail views with source links, agency attribution, and a reminder to confirm current information.
- Browser speech output when a matching voice is installed.
- Keyboard-operable navigation, adjustable text size, high contrast, visible focus, and responsive layouts.

## Page 2 — Delivery, responsibility, and impact

### Technical implementation

The prototype uses React, TypeScript, Vite, CSS, and static JSON. Search runs locally in the browser. There is no database, account, AI-generated response, resident submission form, or API credential. The static build can be hosted on GitHub Pages, subject to account/repository eligibility and the platform's changing terms.

### Accessibility and responsible information

The interface uses semantic page regions and labeled controls, a skip link, visible keyboard focus, font-size controls, high contrast, and optional browser SpeechSynthesis. Five non-English languages are included as draft translations, not approved municipal translations. The language set is a pilot choice, not a measured ranking of Mableton residents' languages. Neither accessibility conformance nor language quality has been audited. Human review and resident testing are prerequisites to public use.

All records point to public resources supplied for the challenge. The app reproduces only resource titles and generic navigation guidance; it intentionally omits unverified phone numbers, hours, procedures, and service claims. It collects no personal resident information and sends no messages. A city content owner should confirm agency responsibility, current URLs, and update cadence before adoption.

### Feasibility, cost, and adoption

The prototype has no paid API or backend and can be built with free/open-source development tools. GitHub Pages may provide static hosting at no charge under current eligibility and terms; there is no guarantee that provider terms remain unchanged. The team has not obtained a deployment confirmation. Future costs could include domain registration, professional translation, accessibility testing, security review, staff time, or a city-supported hosting and maintenance arrangement.

The adoption path is a limited city-reviewed pilot, resident usability/accessibility testing, content expansion only after verification, and a decision about linking from the official website. A named owner must review links and content regularly.

### Civic impact and judging

The intended civic benefit is a shorter, clearer route from a resident's question to a relevant official web page. The directory can reduce the need to know a page title in advance by providing search, topic filters, plain-language summaries, and six language options. It does not answer service questions or guarantee that source websites are translated or accessible. No outcome has been measured, so impact should be evaluated through resident task-completion testing and feedback. The project addresses the judging categories as design goals: civic impact through access; working prototype through directory interactions; equity through language and accessibility features; responsible data use through static public links and no collection; feasibility through a simple static architecture; and communication through the demo and public documentation.

### Sources

Official resource links and their access outcomes are listed in [DATA_SOURCES.md](./DATA_SOURCES.md). This two-section brief is formatted for approximately two pages when exported with standard document margins and readable type; exact pagination depends on the export settings.
