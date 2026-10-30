# Data Sources

The app is a resident-friendly starting point for finding City information. Department descriptions below are short summaries of the City's official department listings, not City-approved translations, complete service catalogs, or instructions. Each summary links to the City page where residents can confirm current information.

## City departments

The City's [Departments page](https://www.mableton.gov/35/Departments) was reviewed on **October 29, 2026**. It describes the departments' responsibilities. The links below open the corresponding official pages; contact information, eligibility, deadlines, and detailed procedures are not copied into the app.

| Department | Official page |
|---|---|
| Office of the City Manager | [City Manager](https://www.mableton.gov/1197/Office-of-the-City-Manager) |
| Office of the City Clerk | [City Clerk](https://www.mableton.gov/1194/Office-of-the-City-Clerk) |
| Code Enforcement | [Code Enforcement](https://www.mableton.gov/1201/Code-Enforcement-Department) |
| Community Development | [Community Development](https://www.mableton.gov/1203/Community-Development-Department) |
| Communications | [Communications](https://www.mableton.gov/1202/Communications-Department) |
| Economic Development (ONEMableton) | [Economic Development](https://www.mableton.gov/1204/Economic-Development) |
| Finance | [Finance](https://www.mableton.gov/1205/Finance-Department) |
| Human Resources | [Human Resources](https://www.mableton.gov/1236/Human-Resources-Department) |
| Information Technology & Security Risk | [Information Technology & Security Risk](https://www.mableton.gov/1352/Information-Technology-Security-Risk) |
| Parks and Recreation | [Parks and Recreation](https://www.mableton.gov/1394/Parks-and-Recreation-Department) |
| Sustainability, Greenspace & Beautification | [Sustainability, Greenspace & Beautification](https://www.mableton.gov/1206/Sustainability-Greenspace-Beautification) |

English summaries are adapted from the City's department descriptions. English, Spanish, Simplified Chinese, Vietnamese, Korean, and Portuguese versions are draft translations written for this prototype. Qualified translators and City staff should review them before public use. `checkedAt` dates in [departments.json](../src/data/departments.json) record when the source descriptions were checked; recheck them before relying on them.

## Current meetings and documents

The meetings and documents view shows a rolling three-month calendar of upcoming and recent CivicClerk meeting records. It displays posted meeting details, agendas and minutes, links to recordings when available, and an in-page PDF preview. The browser fetches this feed directly from `https://mabletonga.api.civicclerk.com/v1` using the shared calendar loader. This works locally and on static GitHub Pages without a Gemini key or a serverless deployment. An optional server-side `/api/city-calendar` endpoint reuses the same loader. Mock records exist only in automated tests, not the application.

The view also links directly to the City's live pages:

| Source | What residents can find | Link |
|---|---|---|
| City Calendar | Official City calendar; check here for the latest notices | [Calendar](https://www.mableton.gov/Calendar.aspx) |
| Agenda Center | Current and past agendas and minutes for boards and commissions | [Agendas and minutes](https://www.mableton.gov/AgendaCenter) |
| Archive Center | Recent City archives and searchable categories such as budgets, ordinances, plans, and meeting materials | [City archives](https://www.mableton.gov/ArchiveCenter) |

The live meeting feed is a convenience view, not a replacement for official City notices. CivicClerk may publish items before they appear in this app; verify current details and authoritative notices on Mableton.gov or the linked CivicClerk record. Meeting times are displayed as the local wall-clock times published by the City. Published PDFs are fetched from CivicClerk and rendered using a self-hosted PDF.js worker, with previous/next-page controls and extracted page text for assistive technology. This avoids CivicClerk's download-only headers and browsers without native PDF embedding. Original document and meeting-record links remain available; non-PDF files and unsupported PDFs show a preview error rather than an empty frame. Meeting titles and document contents remain in the source language.

The Archive Center page was checked on October 29, 2026 and listed 2026 planning and zoning materials, budgets, and City ordinances. If Mableton.gov or CivicClerk changes its pages or blocks access, the live feed may be unavailable; official-source links remain available as handoffs.

## Original resource links

These resources were supplied for the project and remain in the service search:

| Source | URL | Use in the app |
|---|---|---|
| City of Mableton | [mableton.gov](https://www.mableton.gov/) | Official City starting point |
| Mableton Resident Resource Guide | [Resident Resource Guide](https://www.mableton.gov/1212/Resident-Resource-Guide) | Link to the City's guide; contents are not summarized |
| Mableton 2045 Comprehensive Plan | [Comprehensive Plan](https://www.mableton.gov/1274/Mableton-2045-Comprehensive-Plan) | Link to the City's plan; contents are not summarized |
| Office of the City Clerk | [City Clerk](https://www.mableton.gov/1194/Office-of-the-City-Clerk) | Link to official clerk information |
| Special meeting packet, January 24, 2024 | [Agenda and supporting documents](https://www.mableton.org/wp-content/uploads/2024/01/01.24.24-AGENDA-with-docs-Mableton-Special-Meeting.pdf) | Historical example only; not a current meeting notice |

The special-meeting PDF was previously reachable, but its text could not be extracted with the available tools. It is labeled historical and is not included in the live meeting/document list.

## Language and access context

The nearby Cobb County School District's [International Welcome Center](https://www.cobbk12.org/international-welcome-center) and [Translation & Interpretation Department](https://www.cobbk12.org/translation-interpretation-department) provide regional context for a multilingual prototype. They are not City of Mableton services and do not establish which languages are most common among Mableton residents. The six language options should be validated with residents and City staff.

## Verification and limitations

- Department summaries were checked against the City's Departments page on October 29, 2026. Individual pages are linked for residents to confirm current details.
- Summaries do not establish service eligibility, responsible agency for a specific case, office hours, contact details, or step-by-step procedures.
- The calendar feed is fetched on demand from the public CivicClerk API. The optional serverless endpoint caches successful responses briefly, but the browser loads the public feed directly. Neither is a permanent archive or a guarantee that every City posting is represented.
- Non-English text is draft translation and has not received qualified human review or City approval.
- Review every source before a pilot and update the static JSON data when a department summary or link changes.
- The prototype does not collect, store, or send resident search text or personal information.
