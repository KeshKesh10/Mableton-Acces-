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
| Meetings and documents view | Pass with limitation | Confirmed the live Calendar, Agenda Center, and Archive Center links and their URLs. The app does not cache or reproduce current event dates or documents. |
| Resident-help prompt | Pass with limitation | Browser-checked “planning” returning the local comprehensive-plan link and “emergency” showing clear no-match guidance. It only filters local directory data; it is not connected to AI and does not send queries to a server. |
| Text-to-speech works where supported | Not tested | Uses browser SpeechSynthesis and matching installed voices; runtime voice availability was not tested. |
| Font-size controls work | Pass | Increased from 100% to 105%; document root font size changed from 16 px to 16.8 px in the browser. |
| High-contrast mode works | Pass with limitation | Enabled the high-contrast class via the interface. Color contrast has not been systematically measured. |
| Keyboard navigation works | Pass with limitation | Used the right-arrow key to move from the Departments tab to Meetings & documents. A complete keyboard-only audit is still needed. |
| Official source links work | Partial | Confirmed the app's links point to Mableton.gov. The Calendar, Agenda Center, and Archive Center pages were reviewed; browser behavior and availability of every linked destination still need resident-device testing. |
| Mobile layout works | Pass with limitation | At a 375 px viewport width, document width was also 375 px while displaying the Chinese interface; no horizontal overflow. Full device testing remains outstanding. |
| Updated visual design | Pass with limitation | Reviewed the refreshed desktop and mobile layouts in the integrated browser; layout is responsive and branded as an independent prototype. Broader usability testing remains outstanding. |
| Production build succeeds | Pass | `npm run build` completed successfully on October 29, 2026, including TypeScript project checks and Vite production bundling. |
| No API keys are exposed | Pass by inspection | No API credentials, AI integration, or backend are included in source. |
| No private information is collected | Pass by inspection | The app has no user submission, account, database, or analytics feature. |

## Manual checklist before public demo

- [ ] Start the dev server and confirm page load with no console errors.
- [x] Search localized resource titles in each of the six supported languages; each returned the matching card in the browser.
- [x] Submit “planning” and confirm a local match; submit “emergency” and confirm no-match guidance. The implementation uses local data only and makes no AI/server request.
- [x] Switch among the three top-level tabs and use the right-arrow key to move between tabs.
- [x] Search department names and summaries; confirm the official department links, current City Calendar, Agenda Center, and Archive Center links are shown.
- [ ] Have qualified reviewers assess the quality and cultural suitability of translations.
- [ ] Select each category and verify the result set; verify the empty-results message.
- [ ] Open each resource detail, use back navigation, and open the correct source in a new tab.
- [ ] Switch language while on the list and details; inspect all labels and instructions.
- [ ] Test speech in a browser with matching voices for all supported languages; test missing-voice fallback and stop control.
- [ ] Increase and decrease text size to both bounds; verify high-contrast toggle and readability.
- [ ] Complete all interactions with keyboard only; confirm focus visibility and skip link.
- [ ] Inspect at a narrow mobile viewport and desktop width.
- [ ] Confirm source pages and agency responsibilities with City staff before a pilot.
- [ ] Have qualified reviewers approve all non-English content and assess accessibility.
- [ ] Run `npm run build`; check that no credentials or private data are shipped.
- [ ] Verify GitHub Pages workflow and public deployment before claiming it is live.

Untested requirements are deliberately not marked as passed. Update this report only after the listed tests are performed.
