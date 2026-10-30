# Mableton AI Assistant

## Status

The application includes an assistant UI and a server-side Gemini function. The API has been type-checked and its input validation, retrieval, fallback, and source-ID checks have automated tests. A successful live Gemini response has **not** been verified: no API key or Vercel deployment was available during implementation. Do not describe the live integration as complete until that end-to-end check succeeds.

The assistant is disabled in the GitHub Pages build. GitHub Pages only hosts static files and cannot keep `GEMINI_API_KEY` secret or execute the API function. Use the same-origin Vercel deployment for AI requests. The local service directory remains available either way.

## Overview and model choice

The assistant answers informational questions about Mableton services in English or Spanish. It is not a City representative, official decision-maker, emergency service, or announcement publisher. Its answers may be wrong or incomplete; residents are shown the official source records used for supported answers.

Google's official [GenAI SDK documentation](https://ai.google.dev/gemini-api/docs/libraries) recommends `@google/genai` for JavaScript/TypeScript. This project uses the stable `gemini-3.1-flash-lite` text model, which supports structured output. Google's [pricing page](https://ai.google.dev/gemini-api/docs/pricing) lists a limited free tier for eligible models; verify that this model remains free and available in the project's AI Studio quotas before use. Quotas and eligibility can change. No billing should be enabled for this student prototype.

## Architecture

1. The browser sends `{ question, language }` as JSON to same-origin `POST /api/ask`.
2. The Vercel Node.js function validates content type, request size, question length (1–500 characters), and language (`en` or `es`). It applies an in-memory best-effort limit of eight requests per minute per forwarded client address.
3. A small normalized keyword search selects at most four records from the existing department and service JSON files. If none are relevant, the server returns a fixed “cannot verify” answer and does not call Gemini.
4. The server sends only the question, selected record text, source IDs, and response-language instruction to Gemini. It does not send source URLs or browse external websites.
5. Gemini is asked for a structured JSON answer, source IDs, and a sufficiency flag. The server validates the structure, requires source IDs to belong to the retrieved records, and maps those IDs to the original trusted URLs in application data.
6. The browser displays the response, source links, check dates, and text-to-speech controls. Errors are presented as generic user-facing messages.

No chat history is persisted. The API does not log resident question text. Google Gemini receives the question and selected context in order to generate an answer; users are warned not to submit personal or sensitive information.

## Knowledge base and sources

The knowledge base is assembled at request time from:

- [`src/data/departments.json`](../src/data/departments.json): department summaries based on official City department pages, with the supplied `sourceName`, `sourceUrl`, and `checkedAt` date.
- [`src/data/services.json`](../src/data/services.json): existing service/resource entries with their responsible agency, original URL, and review date.
- [`src/data/official-updates.json`](../src/data/official-updates.json): shared Calendar, Agenda Center, and Archive Center URLs and their check dates, used by both the app and assistant.

Some service entries are explicitly marked `link-only` and say that the linked page contents were not reviewed. Such records are navigation starting points, not proof of the underlying service details. Department summaries were checked October 29, 2026; several resource links were checked October 28, 2026. Re-check records before public use and keep dates truthful.

Retrieval is deliberately simple: normalized question terms are scored against a record's title, agency, and selected-language labels/description. The English or Spanish interface labels help find records; the grounded description sent to Gemini is the English text from the source record. Current City Calendar/Agenda/Archive links are part of the shared knowledge base. This is not semantic search and may miss relevant questions. Cobb County responsibility is not represented in the current knowledge base, so the assistant must not guess which agency owns a service.

## Response grounding and validation

The model receives no URLs. It can return only the supplied record identifiers. The server rejects malformed responses, unknown or duplicate IDs, uncited “sufficient” answers, and answers that exceed the size limit. Only after validation does the server map IDs to `sourceUrl` values stored in the repository. Unsupported answers use fixed English/Spanish wording with no generated citation. An emergency query receives a fixed instruction to call 911; the assistant does not provide dispatch.

Prompt instructions are not a guarantee of accuracy. Keyword retrieval, structured output, source validation, explicit limitations, and direct links reduce risk but do not make responses error-free.

## API security

- `GEMINI_API_KEY` is read only by `api/ask.ts` from the server process environment. Never use a `VITE_` variable for secrets.
- `VITE_AI_ENABLED` is a non-secret build-time UI flag only; it does not contain or protect the API key. The frontend stays disabled unless the deployment explicitly sets it to `true`.
- The API is same-origin and returns no CORS permission for other origins.
- Requests must be JSON; questions are limited to 500 characters; unsupported languages are rejected.
- A 20-second Gemini request timeout, generic error responses, and a 30-second Vercel function limit are configured.
- The in-memory rate limit is a lightweight prototype safeguard only. Serverless instances do not share the map, so this is not a durable or global quota.
- The API is unauthenticated and public on a Vercel deployment. Restrict the Gemini key to the intended API where possible, monitor free-tier quotas, and do not add billing. A production service needs stronger abuse protection and an accountable operator.
- Do not log questions, credentials, or raw provider errors. The function only logs a generic failure category and numeric status.

## Environment and local setup

1. Use Node.js 22 or later and run `npm ci`.
2. Create a Gemini API key in [Google AI Studio](https://aistudio.google.com/apikey). Confirm `gemini-3.1-flash-lite` free-tier availability and quota in the same project. Do not enable billing.
3. Open the root `.env.local` file, paste your key after `GEMINI_API_KEY=`, and keep `VITE_AI_ENABLED=true` for a Vercel dev session. The flag is not a secret; the key is. `.env.local` is ignored by Git; never commit it or paste a real key into source, chat, logs, or screenshots. Keep this file in the project root so the local tools load it automatically.
4. Run `npx vercel dev` to serve the frontend and `/api/ask` together. The Vercel CLI may ask you to authenticate or link a project. `npm run dev` starts only Vite; it does not provide the API.
5. Run `npm test` for API/retrieval tests and `npm run build` for frontend and API TypeScript checks plus the production bundle.

The `.env.example` value is only a placeholder. A missing or invalid key disables the API safely; it must never be replaced with a browser-visible variable.

## Deployment

For an AI-enabled deployment, connect the repository to Vercel, add `GEMINI_API_KEY` as a server-side environment variable and `VITE_AI_ENABLED=true` as a build-time environment variable for the intended environment, then deploy. The `VITE_` flag is public and is not the key. `vercel.json` configures the Vite build output and `api/ask.ts` function. Verify the API with a real English/Spanish request and confirm a source link before sharing the deployment.

Vercel's Hobby plan is offered without a monthly fee for personal, non-commercial use and is subject to current quotas and terms ([plan details](https://vercel.com/docs/plans/hobby)). Because this prototype targets a public-service context, do not assume Hobby eligibility; confirm with Vercel and the City's IT or procurement owner before deploying. Do not activate paid services to work around a limit. The existing GitHub Pages workflow remains a static demo and intentionally disables AI.

## Human oversight

Responses are labeled automated informational assistance, include an uncertainty notice, and link to source pages. The assistant does not make government decisions, accept resident reports, send messages, publish announcements, or initiate other actions. If AI-generated text is ever reused in an official communication, a designated City staff member must review and approve it outside this prototype before publication. This repository does not implement a staff approval workflow.

## Known limitations

- The live Gemini round trip and deployed serverless function have not been verified without a real key and deployment.
- AI questions are limited to English and Spanish, although the rest of the interface has six languages.
- The knowledge base is small and static; link-only records do not verify their pages' contents. The assistant cannot reliably answer requests that require current details, complete service instructions, contact details, County responsibilities, or eligibility decisions.
- AI output can be inaccurate despite retrieval and citation checks; links and dates need staff review.
- The per-instance rate limiter is not global, persistent, or suitable as production abuse protection.
- Google free-tier quotas, data handling, model availability, and Vercel free-plan eligibility can change. Review the providers' current terms and quotas before a pilot.
- Translations are drafts and need qualified human review. Speech depends on browser voices.

## Troubleshooting

| Symptom | Check |
|---|---|
| Assistant is disabled on the current deployment | GitHub Pages is static by design. Use the Vercel deployment with the API function. |
| `assistant_unavailable` / 503 | Confirm `GEMINI_API_KEY` exists in the server environment and redeploy or restart local `vercel dev`. Do not expose it in Vite. |
| Rate-limit response | Wait and retry; the app applies a small per-instance limit and Google also enforces project/model quotas. |
| No source or “cannot verify” answer | The knowledge base may not contain relevant reviewed information. Use the local directory and official City pages. |
| Invalid response or timeout | Retry later; no raw provider error is returned to residents. Check server logs only for the generic status category, never resident question text. |
| Spanish query finds no relevant record | Search depends on the existing translated labels and simple keywords. Try a short phrase or use the official directory. |

## Official references

- [Gemini API JavaScript/TypeScript libraries](https://ai.google.dev/gemini-api/docs/libraries)
- [Gemini 3.1 Flash-Lite model details](https://ai.google.dev/gemini-api/docs/models/gemini-3.1-flash-lite)
- [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing)
- [Gemini API rate limits](https://ai.google.dev/gemini-api/docs/rate-limits)
- [Vercel Functions limits](https://vercel.com/docs/functions/limitations)
