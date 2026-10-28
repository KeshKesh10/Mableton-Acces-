# Data Sources

All resource links below were supplied as public sources for the project. The team attempted to open them on **October 28, 2026**. The app currently uses the page title and URL as a navigation entry, not as evidence for detailed service procedures.

| Source | Organization | URL | Information used | Access outcome and use |
|---|---|---|---|---|
| City of Mableton | City of Mableton | [mableton.gov](https://www.mableton.gov/) | Official site name and root URL | HTTP 403 from the development environment. Included as an official-source starting point; page contents not extracted. |
| Mableton Resident Resource Guide | City of Mableton | [Resident Resource Guide](https://www.mableton.gov/1212/Resident-Resource-Guide) | Page title and URL | HTTP 403. Included as a resource link; guide listings and contacts are not reproduced. |
| Mableton 2045 Comprehensive Plan | City of Mableton | [Comprehensive Plan](https://www.mableton.gov/1274/Mableton-2045-Comprehensive-Plan) | Page title and URL | HTTP 403. Included as a resource link; plan contents are not summarized. |
| Office of the City Clerk | City of Mableton | [Office of the City Clerk](https://www.mableton.gov/1194/Office-of-the-City-Clerk) | Page title and URL | HTTP 403. Included as a resource link; duties and procedures are not stated. |
| Mableton special meeting agenda and documents, January 24, 2024 | Public document at mableton.org | [PDF agenda packet](https://www.mableton.org/wp-content/uploads/2024/01/01.24.24-AGENDA-with-docs-Mableton-Special-Meeting.pdf) | Document title, date, and URL as supplied | The PDF URL returned content, but its text could not be extracted with available tools. It is labeled historical and is not presented as a current meeting notice. |
| International Welcome Center | Cobb County School District | [International Welcome Center](https://www.cobbk12.org/international-welcome-center) | Context that a nearby public school district supports multilingual families and offers translation/interpretation services | Page reviewed October 28, 2026. Used only as regional context for a multilingual prototype; it does not establish language counts or rankings for Mableton residents. |
| Translation & Interpretation Department | Cobb County School District | [Translation & Interpretation Department](https://www.cobbk12.org/translation-interpretation-department) | Context that translation and interpretation support is available to local school communities | Page reviewed October 28, 2026. Not a City of Mableton service and not a referral for municipal matters. |

## Verification policy and limitations

- The four `mableton.gov` pages returned HTTP 403 during access checks. A successful response for a URL does not verify its current content, and these responses did not allow review.
- The public PDF was reachable, but no substantive statement from its contents is used in the app.
- English descriptions are generic navigation text, not service details extracted from inaccessible sources. Spanish, Simplified Chinese, Vietnamese, Korean, and Portuguese copy are prototype translations and need qualified human review.
- English, Spanish, Simplified Chinese, Vietnamese, Korean, and Portuguese are the prototype's initial language options, not a statistically established ranking of Mableton residents' languages. Nearby school-district material is context only; city-specific language priorities should be confirmed with residents and City staff.
- Current agency responsibility, service eligibility, procedures, contact details, hours, and link validity must be confirmed by city staff before public use.
- No private resident information is collected, stored, or used.

Record access dates are recorded in `src/data/services.json`. Recheck every source before a pilot and update that date only after a human has actually reviewed the source.
