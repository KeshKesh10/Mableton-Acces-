# Mableton Access
### Georgia 311 Challenge · Team 2: Reach Every Resident
**Rakesh Olanda · Owen Brown · Charles Butler III**  
**Morehouse College · Prototype brief · October 2026**

## Page 1 — Need and solution

### Problem

As one of Georgia's newest cities, Mableton is working to make public information and resources easier to reach. A resident may not know which page to open, which agency to ask, or how to find information in a usable format. Language, disability, and digital-literacy barriers can add to that effort. Some responsibilities may also sit with Cobb County rather than the City.

These are the issues our project is designed around. They are not a claim that every resident has the same experience. We have not tested the prototype with residents or measured its impact.

### Evidence and limits

We started with five public links provided for the project: the City website, Resident Resource Guide, 2045 Comprehensive Plan, City Clerk page, and a 2024 meeting packet. On October 28, 2026, the four `mableton.gov` pages returned HTTP 403 from our development environment. We could open the PDF URL, but could not extract its text. The current build therefore does not claim that we verified service procedures or the plan's findings. The source limitation is documented in [DATA_SOURCES.md](./DATA_SOURCES.md).

### Residents and proposed solution

Mableton Access puts those five links in a searchable, mobile-friendly directory. Residents can browse by topic, choose from six interface languages, adjust text size or contrast, and open the original page. The site complements existing City resources. It is a student prototype, not an official City service or an emergency reporting system.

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

We hope the directory makes it easier to reach a useful official page without knowing its exact title. We have not measured that yet. A pilot could test whether residents can find assigned information, which searches fail, and whether the language and accessibility options help. The prototype addresses the judging categories through its directory, multilingual interface, accessibility controls, public-source links, no-data-collection design, and low-cost static hosting. Those are features and goals, not measured results.

### Sources

Official resource links and their access outcomes are listed in [DATA_SOURCES.md](./DATA_SOURCES.md). This two-section brief is formatted for approximately two pages when exported with standard document margins and readable type; exact pagination depends on the export settings.
