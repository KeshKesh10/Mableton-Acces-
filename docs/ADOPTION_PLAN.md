# Adoption Plan

Mableton Access is a student prototype, not an official city service. Any adoption decision belongs to the City of Mableton.

## Phase 1 — Pilot

- Select a small set of current official resources and services with city staff.
- Verify responsible agency, link, eligibility, procedure, contact details, and review date for every record.
- Review the AI knowledge base, server-side key handling, public endpoint rate limiting, and privacy disclosure before enabling it for a pilot.
- Require a successful end-to-end test with a real Gemini key and validate unsupported questions, citations, timeouts, quota limits, and fallback behavior.
- Have qualified translators review every supported language; do not present draft translations as approved.
- Test accessibility with residents, including keyboard, screen-reader, mobile, language, and text-size tasks.
- Gather feedback with consent and a minimal-data approach; publish no personal data.

## Phase 2 — Expansion

- Add only additional verified services and official links.
- Prioritize additional language support with residents and City staff; have qualified human reviewers validate every translation.
- Prioritize fixes from accessibility and resident testing.
- Assign a content owner and establish a scheduled link/content review process and rapid correction channel.

## Phase 3 — City Integration

- Evaluate linking from the official city website and confirm branding, ownership, disclaimers, and records-retention expectations.
- Assign accountable content and technical owners.
- Establish change review, testing, release, link-checking, security, and maintenance procedures.
- Define an accountable owner for AI provider quotas, prompt/knowledge-base changes, privacy review, and incident response. Do not treat the prototype's in-memory limiter as production abuse protection.
- Keep AI output informational; require actual City staff review and approval before any generated text is reused as official communication.
- Reassess hosting, accessibility, privacy, and security needs before adding data collection, submissions, or integrations.

## Cost and sustainability

The static prototype can be built with free/open-source tooling and may be hosted on GitHub Pages subject to current repository terms; that version disables AI. The serverless version uses a Vercel function and Gemini's limited free-tier model access, subject to account eligibility and project quotas. No billing should be activated for this prototype. Provider terms, quota, and free-tier availability can change; confirm before deployment and do not promise permanent free hosting. No live public deployment or successful Gemini request has been verified.

Potential future costs include staff review time, translation, accessibility audits and testing, domain registration, security review, and city-approved hosting. These amounts have not been estimated because requirements and procurement arrangements are unknown.

## AI oversight and data safeguards

The assistant is not an official City representative or decision-maker. It shows a disclaimer and source links, does not persist or log question text, and does not publish or send generated content. Questions are nevertheless sent to Google Gemini for processing, so residents must not submit personal or sensitive information. The source set is small and includes link-only entries; unsupported questions receive a fixed fallback. The prototype does not implement a staff approval workflow. Any official reuse must be reviewed and approved by City staff outside this app before publication.

## Responsibilities, risks, and mitigations

| Area | Responsibility or risk | Mitigation |
|---|---|---|
| Content accuracy | Stale or incomplete links could misdirect residents. | City-appointed owner verifies source, agency, details, and date before publication and on a defined schedule. |
| Translation | Draft translation may be inaccurate or misunderstood. | Qualified human review before release; label language and provide official-source links. |
| Accessibility | Features may not meet an individual's access needs. | Test with residents and assistive technology; do not claim compliance without audit. |
| Scope and trust | Residents may mistake the prototype for an official reporting channel. | Keep prototype disclaimer visible; do not accept reports or imply official status. |
| Hosting | Free hosting terms or eligibility can change. | Reconfirm terms; keep a portable static build and plan a city-approved alternative if adopted. |
| AI errors and prompt manipulation | A generated answer can be wrong or a prompt may try to override rules. | Use only retrieved records, validate source IDs, show the official link and uncertainty notice, and retain human review for official reuse. These safeguards reduce but do not eliminate errors. |
| Privacy and abuse | A public endpoint sends questions to Google and its in-memory rate limit is not global. | Warn against sensitive data, avoid question logs, monitor provider quotas, and require stronger privacy/abuse controls before a public pilot. |
| Maintenance | Student team may not be able to maintain the prototype after the challenge. | Transfer ownership only with city acceptance and documented responsibilities. |

Sustainable adoption depends on an accountable city content owner and resident-tested value, not just free hosting.
