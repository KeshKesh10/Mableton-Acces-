# Demo Script (3–5 minutes)

**Target runtime:** about 4 minutes at a steady pace.
**Before presenting:** The department summaries are based on Mableton.gov and were checked October 29, 2026. They are navigation help, not verified service instructions. Translations are drafts, and the City pages may be in English. Demonstrate a generated AI response only after verifying the Vercel deployment and real Gemini request; GitHub Pages intentionally disables AI.

## Rakesh Olanda — Introduction and problem (about 45 seconds)

“Hi, we’re Rakesh, Owen, and Charles from Morehouse College. Our project is called Mableton Access. We built it for the Georgia 311 Challenge’s Reach Every Resident track.

“We wanted to make it easier to find the right City page. This is a student prototype, not an official City website or a way to report emergencies.”

## Owen Brown — Live application demonstration (about 2 minutes)

1. “The notice makes clear that this is a student prototype, not a City website.”
2. “These tabs give residents separate ways to find a service, browse departments, or look for meetings and documents.”
3. “In Departments, I can search for ‘permits.’ Community Development comes up with a short summary and a link to the official City page.”
4. “Meetings and documents opens the City's current calendar, agenda center, and archive pages. We link to the live pages instead of copying dates or documents that could go out of date.”
5. “The language menu includes English, Spanish, Chinese, Vietnamese, Korean, and Portuguese. The summaries are translated drafts, and the official pages may still be in English.”
6. “The language, text-size, and contrast controls are together in the top-right of the page. I can use the keyboard and listen to a description when the device has a matching voice.”
7. “The AI assistant uses a server-side Gemini endpoint and links to the records behind a supported answer. It is an informational tool, not an official City representative. It can be wrong, so residents should check the links.”
8. “If the AI is unavailable, the separate local service-directory search still works. The static GitHub Pages demo disables AI because it cannot securely host the API key.”

## Charles Butler III — Civic impact and adoption (about 1 minute)

“We haven’t tested the prototype with residents yet, so we can’t claim it has improved access. The AI integration still needs a successful real-key end-to-end test before it can be called complete. Our next step would be to ask City staff to verify the links and then test whether people can find information they’re looking for.

“The site has no resident accounts or database, and it does not retain assistant questions. In an AI-enabled deployment, the question is sent to Google Gemini, so residents should not enter sensitive information. The static GitHub Pages version keeps AI disabled. If the City wanted to try it, staff would need to own the content updates and reviewers would need to check every translation.”

## Team — Closing (15–30 seconds)

“That’s Mableton Access: separate paths to City resources, department information, and current official updates. Thanks for your time.”

## Backup recorded-demo checklist

- Record the current production build or local preview at desktop and mobile widths.
- Capture all three tabs, department search, the live calendar/agenda/archive links, language switch, accessibility controls, and a service detail view.
- Demonstrate speech only if a matching installed voice is available; otherwise show the fallback.
- Keep the disclaimer and source-review limitation visible.
- If no verified AI-enabled Vercel environment is available, do not type questions into a pretend chatbot or claim Gemini generated a response. Explain that the serverless implementation is present but its live Gemini call has not been verified; demonstrate the local directory instead.
- Do not show personal data, unverified contacts, or imply city endorsement.
- Keep a local screen recording and static build available in case internet access fails.
