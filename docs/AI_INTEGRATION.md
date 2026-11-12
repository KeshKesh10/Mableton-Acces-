# Mableton AI Assistant

## Status

The application includes an assistant UI and a server-side Gemini research pipeline. Local live requests have been verified with the user's ignored key, including tax and pothole questions not represented in the saved records. Input validation, page planning, direct HTML reading, navigation recovery, URL restrictions, and source-ID validation have automated tests. A hosted Vercel deployment remains unverified.

The assistant is disabled in the GitHub Pages build. Pages only hosts static files and cannot keep a key secret or run the API. Use Vite development, the Docker/Node server, or a configured Vercel deployment for AI. Local guidance remains available either way.

## Is it conversational or a fixed FAQ?
Upcoming-meeting questions in English/Spanish now fetch the same validated CivicClerk schedule used by the app, with an eight-second feed budget. Successful feed retrieval skips URL planning and goes directly to generated synthesis. Feed failure is logged and falls back to the normal evidence pipeline, never invented dates. AI evidence excludes links outside the official-source allowlist; an old historical document remains in the link-only directory but is not eligible as AI evidence.

Missed-trash questions now retrieve a reviewed summary of Cobb County's official Garbage Collection page, checked October 30, 2026. Its private-hauler guidance is explicitly scoped to unincorporated Cobb County; it does not establish a Mableton municipal collection service. The model still writes the answer and may read the official page. It should direct residents to their existing provider, ask for a company name rather than personal details if needed, and never choose a hauler or claim to submit a report.

Follow-up page reading accepts URLs from either successfully read page links or reviewed local records. Already-read URLs are skipped rather than treated as invented navigation. Unknown URLs and invented citations are still rejected. A request with no new evidence returns insufficient evidence rather than repeatedly reading the same page. Permit guidance explicitly distinguishes City limits from a Mableton mailing address and must not infer City permitting authority from County information alone.


The suggestion buttons are just examples. Residents can type a new public-service question, and Gemini chooses official pages and generates an answer from their text and reviewed records. The guided finder and local search are separate, deterministic tools; they do not call AI.

This now supports **page-only multi-turn chat**. The last four successful question/answer exchanges are shown and sent with follow-ups. Refreshing, changing language, or choosing Clear conversation removes that context from this page; it is not saved in browser storage or a server conversation database. This does not control Google's retention policies. History is untrusted context for resolving topics, never evidence for facts or citations. Failed requests leave the previous conversation intact and the draft available for retry. The interface explains the four-exchange limit before submission.

Fresh English small-business and Spanish missed-meeting questions returned HTTP 200, generated answers, and official citations through the real Docker endpoint on October 30, 2026. Together with the earlier tax/pothole checks and the no-local-records regression test, these show that the assistant is not restricted to its suggested questions. They do not prove every generated claim correct or every topic answerable.

## Overview and model choice

The assistant answers residents' own public-service questions in English or Spanish, not only the suggested questions. It can select and read official government pages beyond its saved records, then reason across the available evidence. It is not a City representative, official decision-maker, emergency service, tax adviser, or announcement publisher. Its answers may be wrong or incomplete; residents are shown the sources used for supported answers.

Google's official [GenAI SDK documentation](https://ai.google.dev/gemini-api/docs/libraries) recommends `@google/genai` for JavaScript/TypeScript. This project uses the stable `gemini-3.1-flash-lite` text model, which supports structured output. Google's [pricing page](https://ai.google.dev/gemini-api/docs/pricing) lists a limited free tier for eligible models; verify that this model remains free and available in the project's AI Studio quotas before use. Quotas and eligibility can change. No billing should be enabled for this student prototype.

## Architecture

1. The browser sends `{ question, language, history }` as JSON to same-origin `POST /api/ask`. History is optional for older clients, capped at four question/answer pairs of 500/1500 characters each, with a 32 KiB request-body limit.
2. The shared handler validates content type, request size, question length (1–500 characters), and language (`en` or `es`). It applies a best-effort in-memory limit of eight requests per minute. Vercel supplies the forwarded client address; the standalone Node server replaces that header with the socket address so a caller cannot choose its limiter identity. Clients behind a reverse proxy may share a limit.
3. Keyword retrieval selects up to four reviewed local records as optional context. A lack of keyword matches no longer prevents a Gemini request.
4. [`api/research.ts`](../api/research.ts) asks Gemini to select up to four relevant official page URLs. Agency starting points are navigation hints, not saved answers or a closed list of topics. New agencies can be selected by their `.gov` homepage, and deeper paths should come from the supplied directory or actual discovered links. The shared URL policy restricts reads and citations to HTTPS `.gov` pages or the two known Mableton CivicClerk hosts; credentials, custom ports, non-government sites, and lookalike domains are rejected.
5. [`api/government-pages.ts`](../api/government-pages.ts) fetches public HTML directly, preserving the page title, up to 18,000 text characters, and up to 160 official navigation links. Scripts, styles, and embedded frames are excluded. DNS answers are checked for public addresses and the validated address is pinned to the HTTPS connection. Redirects are revalidated, limited to three, and share the ten-second read budget. Each response is limited to 1 MiB. Blocked sites are not bypassed.
6. If a guessed page fails, the reader tries the department landing page and agency homepage. A structured Gemini response either answers from actual page text and reviewed records or requests up to three exact links discovered on those pages. One follow-up reading round is allowed. No failed read is treated as evidence.
7. The server validates answer length, source IDs, and citations. Only successfully fetched pages or reviewed records can be linked. Contact email addresses must appear in a cited source; arbitrary generated links are not displayed. Unused model navigation suggestions are never rendered or fetched. The browser shares the official URL policy, shows `Page read` for fetched pages versus `Information checked` for saved records, and preserves focus and text-to-speech behavior.
8. Out-of-scope or insufficient-evidence answers remain explicitly unsupported. Source-reading failures return `sources_unavailable`, provider failures remain errors, and immediate emergency questions receive fixed 911 guidance.

No earlier chat turns are sent or stored. The API does not log resident question text. Google Gemini receives the current question, selected public page text/links, and reviewed context; users are warned not to submit personal, financial, or sensitive information. The page reader sends only GET requests and does not submit forms or resident reports.

### Why direct page reading rather than Google Search

The existing key returned HTTP 429 for Google's search-grounding tool. URL Context worked for tax pages but reported errors for publicly reachable Cobb County pages, and the model guessed nonexistent deep paths. The current application instead fetches official pages directly and lets Gemini reason over their real content and follow discovered links. It does not use a hidden search scraper, activate paid search, or change billing. It cannot reliably discover every page or render JavaScript-only content. Each researched question uses two or three model calls, so monitor project quotas.

## Knowledge base and sources

The knowledge base is assembled at request time from:

- [`src/data/departments.json`](../src/data/departments.json): department summaries based on official City department pages, with the supplied `sourceName`, `sourceUrl`, and `checkedAt` date.
- [`src/data/services.json`](../src/data/services.json): existing service/resource entries with their responsible agency, original URL, and review date.
- [`src/data/official-updates.json`](../src/data/official-updates.json): shared Calendar, Agenda Center, and Archive Center URLs and their check dates, used by both the app and assistant.
- [`api/knowledge.ts`](../api/knowledge.ts): resident guidance checked October 29, 2026 against the City's [Find My District](https://www.mableton.gov/1247/Find-My-District) and [Staff Directory](https://www.mableton.gov/contactus) pages. The district answer explains how to use the official address map; the assistant does not collect addresses or determine a resident's district. The directory answer explains how to find a City contact without inventing phone numbers or email addresses.

Some service entries are explicitly marked `link-only` and say that the linked page contents were not reviewed. Such records are navigation starting points, not proof of the underlying service details. Department summaries were checked October 29, 2026; several resource links were checked October 28, 2026. Re-check records before public use and keep dates truthful.

Local retrieval is deliberately simple: normalized question terms are scored against a record's title, agency, and selected-language labels/description. This supplies context, not a restriction on questions. County, state, and federal questions can now be answered by reading official pages even without a saved matching record. Agency responsibility must be supported by those pages, not inferred from the agency's name.

Suggested questions have supporting records in both English and Spanish; a regression test checks every displayed suggestion against the same knowledge builder used by the API. These are examples, not the set of allowable questions. The County-responsibility suggestion was replaced with a City Clerk question before the broader research capability was added.

Live checks after this fix returned cited answers for all five English suggestions through the browser form and all five Spanish suggestions through local HTTP. One Spanish contact request timed out and succeeded on retry; the provider timeout remains a real failure mode, not a grounded-answer fallback.

## Response grounding and validation

The research calls receive actual official page text and navigation links. The final answer can cite only IDs belonging to successfully fetched pages or reviewed records. Failed pages, invented IDs, and unread links are not eligible. The server rejects malformed responses, unknown or duplicate IDs, uncited “sufficient” answers, raw website URLs, and answers over 1500 characters. Verified emails copied from a cited page are allowed. The app maps validated IDs to trusted URLs rather than displaying generated links. Unsupported answers use fixed English/Spanish wording. An emergency query receives fixed 911 guidance; the assistant does not provide dispatch.

Prompt instructions and successful page retrieval are not a claim-level factual audit. Page contents are treated as untrusted data; official-domain restrictions, structured output, confirmed HTTP reads, and source-ID validation reduce risk but cannot eliminate prompt injection, misinterpretation, stale information, or unsupported model claims.

## API security

- `GEMINI_API_KEY` is read only by `api/ask.ts` from the server process environment. Never use a `VITE_` variable for secrets.
- `VITE_AI_ENABLED` is a non-secret build-time UI flag only; it does not contain or protect the API key. The frontend stays disabled unless the deployment explicitly sets it to `true`.
- The API is same-origin and returns no CORS permission for other origins.
- Requests must be JSON; questions are limited to 500 characters; unsupported languages are rejected.
- Each model call has a 15-second timeout and no hidden SDK retries. Page batches run in parallel with ten-second read budgets, bounded fallback/navigation rounds, and one-megabyte responses. The browser allows 80 seconds and the Vercel function limit is 90 seconds. Errors do not return a fabricated successful answer.
- The in-memory rate limit is a lightweight prototype safeguard only. Serverless instances do not share the map, so this is not a durable or global quota.
- The API is unauthenticated and public on Vercel and Cloudflare Workers deployments. Restrict the Gemini key to the intended API where possible, monitor free-tier quotas, and do not add billing. A production service needs stronger abuse protection and an accountable operator.
- Do not log questions, credentials, or raw provider errors. The function only logs a generic failure category and numeric status.

## Environment and local setup

The **Get help** tab now contains separate Ask AI, Guided finder, and Local search modes. Only Ask AI sends questions to Gemini. The service directory has its own uncluttered view; AI examples and the detailed disclosure expand on demand, while a short personal-data warning remains visible.

Docker is an additional full-stack runtime; see [README.md](../README.md#docker-no-local-node-setup-required). The image includes the production frontend and a Node HTTP server, not Vite's development server. Compose injects the hosting computer's ignored `.env.local` at runtime; no API key or environment file enters the build context or image. Owen can run the image without local Node changes, or open a trusted-LAN host's URL without handling a key. AI cannot work in an independently run copy without a supplied runtime key. The shared [HTTP adapter](../api/http.ts) preserves body/type/method validation and delegates to the existing assistant handler. Readiness is available at `/healthz`; it does not test the provider.

1. Use Node.js 22.13 or later and run `npm ci`.
2. Create a Gemini API key in [Google AI Studio](https://aistudio.google.com/apikey). Confirm `gemini-3.1-flash-lite` free-tier availability and quota in the same project. Do not enable billing.
3. Open the root `.env.local` file, paste your key after `GEMINI_API_KEY=`, and set `VITE_AI_ENABLED=true`. The flag is not a secret; the key is. `.env.local` is ignored by Git; never commit it or paste a real key into source, chat, logs, or screenshots. Keep this file in the project root so the local tools load it automatically.
4. Run `npm run dev` to serve the frontend and `/api/ask` together. Vite loads the key into its server process only and mounts the shared assistant handler through [dev/api.ts](../dev/api.ts). Restart after key changes. `npx vercel dev` is also supported and may ask you to authenticate or link a project. Static `npm run preview` does not provide an AI API.
5. Run `npm test` for API/retrieval tests and `npm run build` for frontend and API TypeScript checks plus the production bundle.

The `.env.example` value is only a placeholder. A missing or invalid key disables the API safely; it must never be replaced with a browser-visible variable.

## Deployment

Cloudflare Workers serves both the frontend and `/api/ask`; see [Worker deployment setup](../README.md#cloudflare-workers-frontend-and-ai-api). Add `GEMINI_API_KEY` as a runtime **Secret** in Production and separately in Previews when needed. `npm run build:worker` enables the public AI interface, and Wrangler runs this command before deployment. The local `.env.local` file is not uploaded and does not configure Cloudflare. The Worker uses the shared validation and synthesis logic with a Workers-compatible bounded page reader; it does not call the Node-only `dns.lookup` or use unsupported HTTPS lookup callbacks. Worker runtime tests use dummy credentials and mocked model responses, not a live production Gemini key.

For an AI-enabled deployment, connect the repository to Vercel, add `GEMINI_API_KEY` as a server-side environment variable and `VITE_AI_ENABLED=true` as a build-time environment variable for the intended environment, then deploy. The `VITE_` flag is public and is not the key. `vercel.json` configures the Vite build output and `api/ask.ts` function. Verify the API with a real English/Spanish request and confirm a source link before sharing the deployment.

Vercel's Hobby plan is offered without a monthly fee for personal, non-commercial use and is subject to current quotas and terms ([plan details](https://vercel.com/docs/plans/hobby)). Because this prototype targets a public-service context, do not assume Hobby eligibility; confirm with Vercel and the City's IT or procurement owner before deploying. Do not activate paid services to work around a limit. The existing GitHub Pages workflow remains a static demo and intentionally disables AI.

## Human oversight

Responses are labeled automated informational assistance, include an uncertainty notice, and link to source pages. The assistant does not make government decisions, accept resident reports, send messages, publish announcements, or initiate other actions. If AI-generated text is ever reused in an official communication, a designated City staff member must review and approve it outside this prototype before publication. This repository does not implement a staff approval workflow.

## Known limitations

- The local Gemini round trip has been verified; the deployed serverless function remains unverified.
- AI questions are limited to English and Spanish, although the rest of the interface has six languages.
- AI-selected government URLs can be wrong or inaccessible; landing-page recovery and discovered navigation improve reliability but do not guarantee an answer. JavaScript-only pages and non-HTML documents are not rendered by the reader. This is bounded page reading, not unrestricted search or a complete crawl. Link-only records still do not verify their contents. Do not rely on the assistant for individualized tax/legal advice, eligibility decisions, or time-sensitive facts without checking the cited authority.
- AI output can be inaccurate despite retrieval and citation checks; links and dates need staff review.
- The per-instance rate limiter is not global, persistent, or suitable as production abuse protection.
- Google free-tier quotas, data handling, model availability, and Vercel free-plan eligibility can change. Review the providers' current terms and quotas before a pilot.
- Translations are drafts and need qualified human review. Speech depends on browser voices.

## Troubleshooting

| Symptom | Check |
|---|---|
| Assistant is disabled on the current deployment | GitHub Pages is static by design. On Cloudflare, deploy the updated Worker configuration, which runs `npm run build:worker`. Vite development, Docker, and configured Vercel deployments also support AI. |
| `/api/ask` returns 404 locally | Use the updated `npm run dev` server, not a static preview, and restart Vite. Its local middleware serves the same assistant handler as Vercel. |
| `assistant_unavailable` / 503 | Confirm the host's runtime `GEMINI_API_KEY`, then restart Vite, recreate the Compose container, redeploy Vercel, or save/deploy the Cloudflare runtime secret in the appropriate Production/Preview environment. Never put the key in a `VITE_` variable. |
| Rate-limit response | Wait and retry; the app applies a small per-instance limit and Google also enforces project/model quotas. |
| No source or “cannot verify” answer | The question may be outside public-service scope, or readable official evidence may be insufficient. Add the service or agency name, or check official sources directly. |
| Government pages could not be read | Direct official-page reads and landing-page recovery failed. Retry later; no failed-page citation is displayed. Some sites block automated readers. |
| Invalid response or timeout | Retry later; no raw provider error is returned to residents. Check server logs only for the generic status category, never resident question text. |
| Spanish query finds no saved record | Saved records are optional context now. Gemini can still select and read relevant government pages, then answer in Spanish. |
| A short follow-up loses the topic | Only the last four successful exchanges are sent. Refresh, language change, and Clear conversation reset context. Repeat older topics or clarify an ambiguous reference. |

## Local key verification

On October 29, 2026, the ignored local `GEMINI_API_KEY` was verified with a minimal `gemini-3.1-flash-lite` request. The actual assistant handler also returned HTTP 200, an answered response, and trusted City Clerk source links for an English and a Spanish question. After adding Vite API middleware, the real browser form successfully posted to local `/api/ask` and displayed Gemini answers with official City links in both languages. A subsequent fix added verified district-map and contact-directory guidance because the district suggestion previously had no supporting record. The tests did not print the key, log provider error bodies, or send resident information. This verifies the local server and browser path, not a deployed Vercel environment. GitHub Pages still cannot host the AI endpoint.

The broader research pipeline was verified with “Where can I file my taxes?” through HTTP and the real browser. After replacing URL Context with direct reading, the same tax question again returned official IRS, Georgia DOR, and Cobb Tax Commissioner citations. “Where do I report a pothole?” returned an answer in the browser with real Cobb Transportation and Roadway Maintenance sources, the maintenance desk phone number, SeeClickFix instructions, and road-ownership cautions. The final direct-reader Spanish license-renewal request identified DDS using the official state agency directory and explicitly limited its guidance about specific locations. These were not saved answers or mocked provider responses. Retrieval timestamps are not human-review dates.

## Official references

- [Gemini API JavaScript/TypeScript libraries](https://ai.google.dev/gemini-api/docs/libraries)
- [URL Context and retrieval metadata](https://ai.google.dev/gemini-api/docs/url-context)
- [Gemini 3.1 Flash-Lite model details](https://ai.google.dev/gemini-api/docs/models/gemini-3.1-flash-lite)
- [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing)
- [Gemini API rate limits](https://ai.google.dev/gemini-api/docs/rate-limits)
- [Vercel Functions limits](https://vercel.com/docs/functions/limitations)
