# Accessibility

## Implemented in the prototype

- English, Spanish, Simplified Chinese, Vietnamese, Korean, and Portuguese labels and draft department summaries, switchable through a labeled language selector.
- Text-size buttons that adjust the application text from 85% to 140%.
- A high-contrast mode with stronger foreground/background contrast.
- A labeled tab list for switching among services, departments, and meetings/documents without navigating through one long list. Left/right arrow keys and Home/End move between tabs.
- Semantic header, main, tabs and tab panel, sections, headings, lists, and footer.
- Associated labels for search and category controls; accessible names for text-size controls.
- Top-right language, text-size, and contrast controls in the shared site header.
- A labeled local service-directory search with keyboard operation and a polite status announcement when local matches are found.
- A labeled English/Spanish assistant form, visible loading and error messages, focus moved to completed responses, screen-reader announcements, source links, and text-to-speech controls for answers.
- Keyboard-operable native inputs, buttons, selects, and links, plus a skip-to-main-content link.
- Department search across translated department names and summaries; live City calendar, agenda, and archive links.
- A visible `:focus-visible` outline.
- Text alternatives for the meaning of controls and result-count / status announcements.
- Optional browser speech output for a selected resource description or assistant answer. A language-matched installed voice is required; the page displays a fallback message if speech or a matching voice is unavailable.
- A reduced-motion media query.

## Testing procedure

Before any pilot, complete the manual checks in [TESTING.md](./TESTING.md), including keyboard-only use, zoom/text size, mobile viewport, and speech availability in supported browsers. Also use a screen reader and automated contrast checker on target devices. Test representative tasks with people with disabilities and speakers of the supported languages, with consent and without collecting unnecessary personal information. Have qualified reviewers assess every translation. Log issues and retest after changes.

## Limitations

No formal WCAG audit, screen-reader test, resident usability test, or systematic color-contrast measurement has been completed. High-contrast mode and text scaling are prototype controls, not proof of conformance. Assistant screen-reader announcements and speech have not been formally tested. Speech synthesis depends on browser and operating-system voices, which may not be installed for every language. Non-English text is a draft and has not been professionally reviewed. The project does not claim WCAG 2.2 AA conformance.
