# Accessibility

People use the app in different ways. These are the access features we have built and the limits we still need to test, not a claim that the app works for everyone yet.

## Implemented in the prototype

- English, Spanish, Simplified Chinese, Vietnamese, Korean, and Portuguese labels and draft department summaries, switchable through a labeled language selector.
- Text-size buttons that adjust the application text from 85% to 140%.
- A high-contrast mode with stronger foreground/background contrast.
- A labeled four-tab list for services, Get help, departments, and meetings/documents. Left/right arrow keys and Home/End move between tabs. The associated tab panel contains the active view's full content.
- Get help uses native pressed-state buttons to show just AI, guided choices, or local conversational search. Expandable AI examples, privacy details, listening panels, and the district map keep optional content out of the default reading flow. A short AI/privacy warning stays visible.
- On narrow screens the four main tabs use two columns, and the header scrolls with the page rather than obscuring content at enlarged text sizes.
- Semantic header, main, tabs and tab panel, sections, headings, lists, and footer.
- Associated labels for search and category controls; accessible names for text-size controls.
- Top-right language, text-size, and contrast controls in the shared site header.
- A labeled local service-directory search with keyboard operation and a polite status announcement when local matches are found.
- A labeled English/Spanish assistant form, visible loading and error messages, focus moved to completed responses, screen-reader announcements, source links, and text-to-speech controls for answers.
- Keyboard-operable native inputs, buttons, selects, and links, plus a skip-to-main-content link.
- Department search across translated department names and summaries; live City calendar, agenda, and archive links.
- Meeting and department cards use heading buttons with `aria-expanded` and `aria-controls` for keyboard-operable, single-open expansion. Collapsed panels are hidden from assistive technology. Bounded lists can be focused and scrolled with the keyboard; a labeled select switches meeting periods.
- PDF previews open inside their meeting card, receive focus, and return focus to the trigger when closed. Localized page controls and retry buttons remain available. Translated resident guidance is included in department search.
- A visible `:focus-visible` outline.
- Text alternatives for the meaning of controls and result-count / status announcements.
- Optional contextual “Listen to This Page” panels for primary page information, expanded departments, guided instructions, resource recommendations, and AI answers. Native controls provide play, pause, resume, stop, replay, and 0.75x/1x/1.25x/1.5x speeds.
- One reusable speech hook owns playback, cancels previous sessions and stale callbacks, handles asynchronous voice availability, and stops on language/content changes or unmount. It chooses the configured locale before a same-language alternative, never an unrelated language. Navigation, raw URLs, and hidden department content are not included.
- Six keyboard-operable guided category cards with Lucide icons, native issue buttons, result announcements, and heading focus on back/category navigation. Language, text size, and contrast stay unchanged within the workflow.
- A native expandable district-map panel with a descriptive text alternative, full-size image link, explicit unverified-reference notice, and an official lookup link. It does not collect addresses or depend on map colors to identify a resident's district.
- A reduced-motion media query.
- The home hero uses six decorative supplied photos in a sideways-sliding background, advancing every three seconds. Native previous/next and pause/play buttons remain available. Automatic changes pause on hover, stop after keyboard focus or manual navigation, and do not run in hidden tabs or reduced-motion mode. Reduced motion replaces the inactive play control with a localized explanation; manual navigation still works. High contrast hides both photos and their now-unneeded controls. Images are excluded from assistive reading; auto-changing photo counts do not announce repeatedly.
- The home heading and welcome copy sit on a 72%-opaque dark-green panel with white text; the surrounding photo has only a light tint. The panel is narrower so more of each photo stays unobstructed. Its help/department buttons move to the associated tab and focus that tab. High contrast keeps an opaque black panel with white text and hides decorative photos.
- The shared footer's City logo has an empty image alternative because the same link already has a localized visible name. Its dimensions are reserved and its width is constrained on small screens. Independent-project attribution stays separate.
- The narrow header can wrap the language selector, and resource counts wrap below the section heading. Photo controls occupy a separate layout row so translated reduced-motion text cannot overlap the welcome panel at large text sizes.

## Testing procedure

Before any pilot, complete the manual checks in [TESTING.md](./TESTING.md), including keyboard-only use, zoom/text size, mobile viewport, and speech availability in supported browsers. Also use a screen reader and automated contrast checker on target devices. Test representative tasks with people with disabilities and speakers of the supported languages, with consent and without collecting unnecessary personal information. Have qualified reviewers assess every translation. Log issues and retest after changes.

## Limitations

No formal WCAG audit, screen-reader test, resident usability test, or systematic color-contrast measurement has been completed. High-contrast mode and text scaling are prototype controls, not proof of conformance. Speech control transitions and failure states were browser-tested with simulated speech/voice implementations; actual audio quality, long-form playback, and installed voices on residents' devices remain unverified. Speech synthesis depends on browser and operating-system voices, which may not be installed for every language. Non-English text is a draft and has not been professionally reviewed. The project does not claim WCAG 2.2 AA conformance.
