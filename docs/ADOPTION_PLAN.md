# Adoption plan

Mableton Access is an independent student project. A City pilot would need the City's agreement, a clear owner, and evidence that the app helps residents. Working software alone is not enough.

## First: make a small pilot trustworthy

- Ask City staff to check the selected services, responsible agencies, URLs, summaries, and review dates. Do not turn preparation tips into approved procedures without checking them.
- Have qualified reviewers check every translation, then test realistic tasks with residents, including keyboard, screen-reader, mobile, text-size, and language use.
- Review the AI's official-page reader, reviewed records, citations, privacy wording, quotas, and failure behavior. Local real-key English/Spanish requests and a Docker answer have worked; repeat those checks in the actual pilot environment.
- Confirm branding and keep independent attribution clear. The supplied City footer logo is a link to the City site, not permission to imply endorsement.
- Decide who receives corrections, reviews changes, and can disable AI if something goes wrong.

Gather feedback with consent and collect as little data as possible. We have not run a resident study or measured impact yet.

## Next: learn before expanding

Give participants tasks such as finding a department, locating a recent agenda, and identifying an official source. Record completion, mistakes, time, and feedback only under an agreed privacy plan.

Fix the main obstacles before adding more services or languages. Agree on a review schedule and a quick correction path. Adding a link is easy; keeping its responsibilities and instructions current is the ongoing work.

## Before a City-facing release

Assign named content and technical owners. Agree on hosting, access, records-retention expectations, releases, accessibility checks, incident response, and support. Have City staff approve any AI text reused in an official communication outside this app; the prototype has no approval or publication workflow.

The AI accepts original English/Spanish public-service questions and reads bounded official pages. It is not restricted to the saved FAQ examples, but it does not remember earlier turns. The app does not submit reports, contact agencies, or make decisions.

Questions go to Google Gemini even though this app does not save or log their text. Review current provider handling and legal/privacy requirements. A public release also needs stronger abuse protection: the current eight-per-minute, per-process limiter is neither distributed nor persistent.

## Hosting and costs

Docker packages the frontend and API together. A host can share a trusted-LAN URL without teammates changing their environment or receiving a key. This has been tested from the hosting computer, not Owen's actual device. LAN sharing is not a public HTTPS deployment, and the host must remain awake.

Vercel is another full-stack option; its public deployment is still unverified. GitHub Pages serves an AI-disabled static build. Free-tier eligibility, Gemini quotas, and hosting terms can change. Confirm them before a pilot and do not enable paid billing to work around prototype limits.

Likely costs include staff time, translation review, accessibility work, security review, a domain, and suitable hosting. We have not estimated amounts without agreed requirements. Plan a handoff rather than assuming the student team can provide indefinite support.

## Risks to keep visible

| Risk | Practical response |
|---|---|
| An old link or unclear jurisdiction sends someone to the wrong place. | Verify each record and review it regularly. Do not infer ownership of every road or service. |
| A translation or interface excludes someone. | Use qualified reviewers and resident/assistive-technology testing. Do not claim conformance without an audit. |
| Someone mistakes the app for an official reporting channel. | Keep attribution and AI limits clear; do not imply that viewing guidance submits a request. |
| An AI answer contains an unsupported claim. | Restrict sources, validate citations, display uncertainty, and require human review for official reuse. Citation checks do not prove every claim. |
| A source blocks automated reading or a quota runs out. | Show an explicit error and keep local guidance and original links available. Do not bypass blocked pages. |
| No one owns maintenance after the challenge. | Transfer ownership only with an accepted support and review plan. |
