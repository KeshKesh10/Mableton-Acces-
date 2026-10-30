# Testing

## Results for this implementation

Date: **October 29, 2026**

| Check | Result | Notes |
|---|---|---|
| Website loads in a browser | Pass | Opened the local Vite app in the integrated browser; title, three navigation tabs, and five service cards rendered. |
| Search returns correct results | Pass | Searched for “clerk”; the City Clerk resource was the matching result. |
| Category filters work | Pass | Selected Planning; the comprehensive-plan resource was displayed. |
| Service details open | Pass | Opened a resource detail and confirmed its source link target. |
| Language switching works | Pass with limitation | Browser-checked English, Spanish, Simplified Chinese, Vietnamese, Korean, and Portuguese. For each, the document `lang` changed correctly and searching a localized resource title returned a match. Translation quality still requires qualified review. |
| Localized service details | Pass with limitation | Opened the City Clerk resource in Spanish, Simplified Chinese, Vietnamese, Korean, and Portuguese; titles, agency labels, and back-navigation were displayed. Translation quality still requires qualified review. |
| Department directory and search | Pass with limitation | Confirmed 11 department cards render and searches for “parks”, “permits”, and “records” return the expected departments. Department summaries are draft translations and need qualified review. |
| Department links | Pass with limitation | Confirmed all department cards include a source title, check date, and contextual link to the corresponding Mableton.gov page. City staff should verify each destination and summary before a pilot. |
| Meetings and documents view | Pass with limitation | Verified the public CivicClerk feed returns recent/upcoming records and that the UI displays dates, agendas, video links, document links, and a document preview. Official Mableton.gov Calendar, Agenda Center, and Archive Center links remain available; confirm authoritative notices with the City. |
| CivicClerk calendar API | Pass | Automated tests cover City-local rolling three-month date boundaries, method validation, cursor pagination, duplicate removal, event/document/video link normalization, and upstream failures. A live public-feed request returned recent and upcoming events. |
| Meeting-record UI | Pass with limitation | Browser-checked the unmocked CivicClerk feed: 16 upcoming and 31 recent records appeared, with no mock meeting. The real October 29 Planning Commission agenda rendered inside the app using PDF.js; both pages and extracted page text were verified. Previous/next controls, disabled last-page navigation, Spanish labels, original-document links, and a 375px layout without horizontal overflow were checked. Source availability and broader device/accessibility testing remain limitations. |
| Local service-directory search | Pass with limitation | The existing prompt still searches local data and does not send that search to a server. It remains separate from the AI assistant. |
| AI retrieval and grounding | Pass with limitation | Automated tests cover keyword retrieval, Spanish labels, unsupported Cobb County queries, injection text with no relevant records, structured response validation, invented source-ID rejection, and the fixed emergency response. |
| AI API input and failure handling | Pass with limitation | Automated tests cover unsupported methods, non-JSON, oversized request bodies/questions, unsupported languages, missing key, unsupported-question fallback, and the in-memory rate limit. |
| Live Gemini response and verified citations | Blocked | No Gemini API key or Vercel deployment was available. A successful real request and live response citation have not been verified. |
| AI interface keyboard and screen-reader behavior | Not fully tested | The form is labeled, loading/errors use status announcements, and completed answers receive focus. Formal screen-reader and keyboard-only checks remain outstanding. |
| AI English/Spanish language behavior | Partially tested | The server validates English/Spanish and retrieval tests include Spanish labels. The browser check used an AI-disabled build, so the unsupported-language notice in an AI-enabled build has not been runtime-verified. A real generated response in each supported language still needs verification with a key. |
| Text-to-speech works where supported | Not tested | Uses browser SpeechSynthesis and matching installed voices; runtime voice availability was not tested. |
| Font-size controls work | Pass | Increased from 100% to 105%; document root font size changed from 16 px to 16.8 px in the browser. |
| High-contrast mode works | Pass with limitation | Enabled the high-contrast class via the interface. Color contrast has not been systematically measured. |
| Keyboard navigation works | Pass with limitation | Used the right-arrow key to move from the Departments tab to Meetings & documents. A complete keyboard-only audit is still needed. |
| Official source links work | Partial | Confirmed the app's links point to Mableton.gov. The Calendar, Agenda Center, and Archive Center pages were reviewed; browser behavior and availability of every linked destination still need resident-device testing. |
| Mobile layout works | Pass with limitation | At a 375 px viewport width, document width was also 375 px while displaying the Chinese interface; no horizontal overflow. Full device testing remains outstanding. |
| Updated visual design | Pass with limitation | Reviewed the refreshed desktop and mobile layouts in the integrated browser; layout is responsive and branded as an independent prototype. Broader usability testing remains outstanding. |
| Production build succeeds | Pass | `npm run build` completed successfully on October 29, 2026, including frontend and API TypeScript checks and Vite production bundling. |
| GitHub Pages live data and PDF worker | Pass | Built with `GITHUB_ACTIONS=true VITE_AI_ENABLED=false`, served the `/Mableton-Acces-/` output, and verified 47 real meeting records plus the November 5 Planning Commission agenda rendered as a nonblank PDF canvas. No mock records or serverless endpoint were used. |
| No API keys are exposed in frontend | Pass by inspection | The key is read from the server process environment; there is no `VITE_GEMINI_API_KEY`. Confirm again in any deployed frontend bundle. |
| Question privacy and data handling | Pass by inspection with limitation | The app does not persist or log question text, but assistant questions are sent to Google Gemini. The interface warns against submitting sensitive information. |

## Manual checklist before public demo

- [ ] Start `npx vercel dev` and confirm the live meeting feed and document previews on a resident device.
- [x] Search localized resource titles in each of the six supported languages; each returned the matching card in the browser.
- [x] Confirm the local directory search is still separate and local. Automated API tests verify unsupported questions, validation, error responses, and rate limiting.
- [ ] With an approved key in a Vercel environment, ask a supported City department question in English and Spanish; inspect answer relevance and trusted official citations.
- [ ] Confirm non-English AI input is disabled with an English/Spanish notice in an AI-enabled build; full translations still need qualified review.
- [ ] Confirm missing key, provider timeout, provider quota/rate-limit, and malformed Gemini response in a local serverless run. The missing key and malformed response handling are covered in code/tests; provider integration needs a key.
- [ ] Try a prompt-injection attempt that also mentions a real record; verify output remains source-bound with a live model.
- [x] Switch among the three top-level tabs and use the right-arrow key to move between tabs.
- [x] Search department names and summaries; confirm the official department links, current City Calendar, Agenda Center, and Archive Center links are shown.
- [x] Verify the live public CivicClerk API returns a three-month recent/upcoming calendar and preserves official meeting, document, video, and City links.
- [x] Load real meeting records without browser response overrides, open an actual published PDF, and verify page navigation and mobile layout.
- [ ] Have qualified reviewers assess the quality and cultural suitability of translations.
- [ ] Select each category and verify the result set; verify the empty-results message.
- [ ] Open each resource detail, use back navigation, and open the correct source in a new tab.
- [ ] Switch language while on the list and details; inspect all labels and instructions.
- [ ] Test speech in a browser with matching voices for all supported languages; test missing-voice fallback and stop control.
- [ ] Increase and decrease text size to both bounds; verify top-right high-contrast toggle and readability.
- [ ] Test assistant response focus, live announcements, source links, listen/stop controls, and text-to-speech fallback with a screen reader and supported browser.
- [ ] Complete all interactions with keyboard only; confirm focus visibility and skip link.
- [ ] Inspect at a narrow mobile viewport and desktop width.
- [ ] Confirm source pages and agency responsibilities with City staff before a pilot.
- [ ] Have qualified reviewers approve all non-English content and assess accessibility.
- [x] Run `npm test` and `npm run build`; no credentials are included in the frontend.
- [ ] Verify the Vercel serverless deployment, free-tier settings, environment variable, and real Gemini response before claiming the AI integration is complete.
- [ ] Verify GitHub Pages workflow and public static deployment separately; AI is intentionally disabled there.

Untested requirements are deliberately not marked as passed. Update this report only after the listed tests are performed.
