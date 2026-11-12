# Mableton Access

Looking for a meeting agenda, a City department, or somewhere to start with a local question? Mableton Access brings those starting points into one place, with short explanations and links to the original public sources.

We built this independent student project for the Georgia 311 Challenge, Team 2 — Reach Every Resident. It is not a City service or an emergency reporting system.

## Team

- Rakesh Olanda
- Owynn Brown
- Morehouse College

## Copyright and reuse

Copyright © 2026 Rakesh Olanda and Owynn Brown. All rights reserved for original project code and materials. No license is granted to copy, modify, or distribute those materials; contact the copyright holders for permission. Third-party assets, City materials, and dependencies are excluded and remain subject to their own rights and terms.

## Find your way around

- **Find a service:** search five saved resources, filter by topic, and open the details.
- **Get help:** ask AI a question, choose a guided issue, or search locally. One mode appears at a time, so you don't have to work through a wall of panels.
- **Departments:** learn what 11 departments do, expand one for practical starting guidance, and open its official page.
- **Meetings & documents:** browse recent meetings and the next three months, preview published agendas/minutes, and follow available recording links.

## A few things worth knowing

- The interface and local guidance have six languages: English, Spanish, Simplified Chinese, Vietnamese, Korean, and Portuguese. Translations are drafts and need qualified review.
- Language, text size, and contrast are together in the header. Keyboard navigation and optional matching-language speech are available throughout.
- Departments and meetings open one card at a time. PDFs have page controls, retry, and original-document links; the app ships no mock meetings.
- The AI answers original English/Spanish public-service questions, not just the suggestions. The server reads official government pages and gives Gemini that text and relevant reviewed records. **It does not remember earlier questions.** Repeat the topic in a follow-up.
- Guided choices and local search share curated matching, multilingual terms, and limited typo handling without sending questions to a server. Uncertain responsibilities lead to a labeled resource guide, not an invented agency.
- AI follow-ups include the last four successful exchanges, kept only in the open page. Refresh, language changes, and Clear conversation reset them. These messages are sent to Gemini; do not include personal or sensitive details.
- Voting, registration, polling-place, and absentee-ballot searches now lead to reviewed Cobb County Elections guidance in all six languages. Editing a local search clears the previous result. Local search only covers saved topics; it does not search the web or answer every question.
- A district reference map can be expanded, but its date/boundaries are unverified. Use the official lookup to determine your district.
- The home page starts with “Mableton services and local information,” followed by a “How do I...” section grouped by resident tasks. Each question opens the existing local resource guidance; it does not submit a request or call the AI. South Fulton screenshots inspired the grouped layout, not the service information.
- Six supplied photos slide across the home background every three seconds. A translucent dark-green welcome panel keeps the text readable while leaving more of the photos visible, with direct help/department buttons. Pause, manual navigation, reduced motion, and high contrast are supported.
- The shared footer includes the supplied City logo linked to the City website, separate from the independent-project attribution. It does not imply endorsement.
- There are no accounts, stored chats, report submissions, or automatic messages. AI questions go to Google Gemini; **do not enter sensitive personal information**.

## Technology

React, TypeScript, Vite, CSS, JSON, Lucide icons, PDF.js, and Google's `@google/genai` SDK. Vite development, the Docker/Node production server, and Vercel use the shared assistant handler. The key is read only on the server from `GEMINI_API_KEY`.

## Run locally

Requirements: Node.js 22.13 or later and npm. Both the Vite dev server and GitHub Pages load real meeting records directly from CivicClerk's public API. Only the AI assistant requires a server-side endpoint.

```sh
npm ci
npm run dev       # frontend, public meetings/PDFs, and local AI API
npm test          # routing, source-reading, API, calendar, and server tests
```

To enable AI locally, copy `.env.example` to an ignored `.env.local`, set `GEMINI_API_KEY`, set the non-secret `VITE_AI_ENABLED` flag to `true`, and run `npm run dev`. The Vite development server now serves `/api/ask` using the same server-side handler as Vercel; restart it after changing the key. `npx vercel dev` remains an alternative for deployment parity. Neither a static preview nor GitHub Pages hosts the AI API. Do not commit `.env.local`. To create the production build:

```sh
npm run build
```

## Docker: no local Node setup required

Install and start Docker Desktop (or Docker Engine with Compose **2.24 or newer**). From the repository directory:

```sh
docker compose up --build -d --wait
```

Open **http://localhost:8080**. Docker builds the frontend and runs it alongside the real `/api/ask` endpoint using Node 24, so Owen does not need to install Node/npm, change his system environment, or run a separate API server. Local search, departments, meetings, PDFs, and speech controls work without a Gemini key.

**AI still needs a runtime key.** Compose automatically reads the existing ignored root `.env.local` if present; set `GEMINI_API_KEY` there once for the computer hosting the app. No shell exports are needed. The Docker build excludes environment files, and no secret is baked into the image or JavaScript. Docker's frontend is built with AI enabled; `VITE_AI_ENABLED` in the runtime file is not needed. Without a key, AI requests explicitly return unavailable while all local features remain usable. Do not send a key-bearing configuration file to teammates or commit it; sharing the running URL avoids their needing a key.

### Let Owen open your running app

On the hosting computer, bind the port to the network for a **trusted LAN/Wi-Fi** demo:

```sh
MABLETON_BIND_ADDRESS=0.0.0.0 docker compose up --build -d --wait
```

Owen opens `http://HOST_LAN_IP:8080` in a browser on the same network. Only the host needs Docker and the key; Owen needs neither environment changes nor credentials. Keep the host awake and Docker running. Firewall rules and guest-network client isolation may prevent access. This is LAN sharing, not an internet deployment; do not forward this port on your router. For remote/public access, use an HTTPS deployment with appropriate access controls, or the documented Vercel option.

The normal command defaults to loopback-only access; re-running it without `MABLETON_BIND_ADDRESS` returns the port to local-only use. The setting is command-scoped and does not change your shell configuration. If port 8080 is occupied, prefix the command with `MABLETON_PORT=8081` and use that port in the URL.

```sh
docker compose ps                    # health and published port
docker compose logs --tail=50 app     # server diagnostics; do not print environment variables
docker compose down                  # stop this app and its network
```

The runtime runs as an unprivileged user with a read-only filesystem. `/healthz` reports process readiness, not Gemini quota or upstream availability. The same validated API handler serves Vite, Docker, and Vercel. Direct socket addresses, not client-supplied forwarding headers, identify production rate-limit clients. A reverse proxy may therefore share one rate limit across users; configure gateway limits before public use. `npm start` runs this production server outside Docker after `npm run build`, but reads only process environment variables (it does not automatically load `.env.local`).

## Deployment

### Cloudflare Workers (frontend and AI API)

The checked-in `wrangler.jsonc` targets the renamed Worker `mableton-access`, serves `dist`, and routes `/api/*` to `worker/index.ts` before single-page-app fallback. The dashboard Worker name must match this name; the GitHub repository name remains unchanged. Wrangler is pinned in the development dependencies so builds do not need automatic framework setup.

In Cloudflare Workers Builds, use:

- Build command: `npm run build:worker`
- Deploy command: `npx wrangler deploy`
- Root directory: the repository root
- Runtime Variables and Secrets: add `GEMINI_API_KEY` as a **Secret** in Production, and separately in Previews if AI is needed there. Do not add the key as a build variable or a `VITE_` variable.

The Worker build explicitly enables the AI interface; Wrangler also runs this build before deployment, so the existing `npm run build` dashboard command cannot leave the deployed chat box disabled. Local `.env.local` settings do not configure Cloudflare's runtime secrets. A missing runtime key returns an explicit HTTP 503 rather than a fabricated answer.

The Worker delegates to the shared assistant handler, with the same JSON, body-size, language, history, citation, and per-instance rate-limit checks. It uses Cloudflare's `CF-Connecting-IP` rather than caller-supplied forwarding identities. Its government-page reader uses Workers-compatible DNS and fetch APIs, validates official URLs and public DNS addresses on every redirect, and bounds HTML reads to one megabyte. Unlike the Node reader, Workers does not support HTTPS DNS address pinning; do not add private-network/VPC bindings to this public page reader.

Commit and push the configuration changes before retrying the failed build. The production URL is `https://mableton-access.rakeshbarker.workers.dev/`.

To validate without uploading:

```sh
npm run check:worker
npx wrangler deploy --dry-run
```

### Other deployment options

The repository includes a GitHub Actions workflow for GitHub Pages. This static deployment intentionally disables AI because Pages cannot keep a key secret or run the API. Docker above runs both parts together; Vercel is another option. For Vercel, add `GEMINI_API_KEY` server-side and `VITE_AI_ENABLED=true` at build time, and do not enable paid Gemini billing. `vercel.json` configures the function and static output. Confirm current eligibility and free-tier terms for both providers before deployment; setup and limitations are in [docs/AI_INTEGRATION.md](./docs/AI_INTEGRATION.md).

## Data sources and limitations

The original resource links were supplied for this project. The department summaries are based on the City's official Departments page, checked October 29, 2026. The AI uses those summaries and other reviewed records as optional context, plus official pages fetched per question. The interface labels successful page reads separately from manual record check dates. Blocked pages are not bypassed; saved link-only records do not verify page contents. Answers can be incomplete or wrong, and users should check the linked source. Meeting listings load real past and upcoming records directly from the public CivicClerk API; PDF.js renders published PDFs inside the app, with previous/next-page controls and links to the originals. No mock records are shipped. Official City Calendar, Agenda Center, and Archive Center links remain available. See [docs/DATA_SOURCES.md](./docs/DATA_SOURCES.md) and [docs/AI_INTEGRATION.md](./docs/AI_INTEGRATION.md) for review notes.

## Accessibility

The prototype includes semantic page regions, labeled search and filters, keyboard-operable controls, a skip link, focus styles, adjustable text size, high contrast, reduced-motion handling, and SpeechSynthesis support when a matching voice is installed. It has not been formally audited and does not claim WCAG 2.2 AA conformance. See [docs/ACCESSIBILITY.md](./docs/ACCESSIBILITY.md).

## Documentation

- [Problem statement](./docs/PROBLEM_STATEMENT.md)
- [Proposed solution](./docs/PROPOSED_SOLUTION.md)
- [Project brief](./docs/PROJECT_BRIEF.md)
- [Data sources](./docs/DATA_SOURCES.md)
- [Accessibility](./docs/ACCESSIBILITY.md)
- [Adoption plan](./docs/ADOPTION_PLAN.md)
- [Demo script](./docs/DEMO_SCRIPT.md)
- [Testing checklist and results](./docs/TESTING.md)
- [AI integration and limitations](./docs/AI_INTEGRATION.md)

## Known limitations and responsible use

- Department summaries are brief navigation aids, not a complete or authoritative service catalog. Confirm current details and procedures on the official City page.
- Non-English translations are prototype drafts, not approved City translations; qualified human review and resident testing are needed before publication.
- Speech output depends on browser support and an installed voice for the selected language. It is not a substitute for accessible text.
- No residents have participated in a usability or accessibility study; no impact results are claimed.
- Do not enter personal or sensitive information in the assistant. The backend does not log question text, but questions are sent to Google Gemini for generation. The app does not accept service reports, send messages, publish AI content, or provide emergency response.
- Gemini supports English and Spanish questions in this prototype; the translated interface does not mean AI answers are available in the other four interface languages.
- Department summaries live in `src/data/departments.json`; a named content owner and review schedule are needed to keep them current. Meeting data is loaded on demand, not permanently archived. Source availability and browser cross-origin access are required; failures are displayed alongside official source links.

## Judging criteria

For judging, show the actual directory, department guidance, meeting PDFs, and live AI in a full-stack runtime. Explain the language and access choices, source limits, and maintenance plan. The app does not retain questions, but AI questions do leave the app for Google processing. These are design choices, not measured impact or City endorsement.

Language selection reflects the team's inclusive pilot scope and nearby Cobb County School District evidence of translation and interpretation support. It is not a claim about the most-spoken languages or language rankings within Mableton; the City should validate priorities with residents.
