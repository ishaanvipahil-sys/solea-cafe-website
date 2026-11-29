# SŌLÉA Café — AI Integrity Log

**Project:** Designing a Café with AI — SoCS option (Café Website, Café Chatbot and Café Dashboard)  
**Disclosure:** AI assistance was used during the website's ideation, drafting and coding. The website also contains server-side AI features: the Café Chatbot (`POST /api/chat`) and mood-based menu recommender (`POST /api/recommend`) call the OpenAI API when `OPENAI_API_KEY` is configured. The team remains responsible for checking outputs, correcting errors and deciding what is included.

**Privacy commitment:** Do not enter real customer names, phone numbers, email addresses, IDs, payment details, private messages or confidential information about real people into AI tools or this classroom demo. Use fictional test entries only. The dashboard password and API key must remain private and must never appear in this shared file, screenshots or presentation.

## Verified system description (source-code review, 30 November 2026)

- The Café Chatbot sends café-related conversation history to the server, which calls OpenAI's Chat Completions API using `gpt-4o-mini` when the key is configured.
- The mood recommender now calls the server route `POST /api/recommend`; the server asks the model to recommend only from the listed menu. If the API is unavailable, the page displays fixed sample suggestions clearly labelled as a fallback, not AI-generated.
- Reservation requests are stored as pending requests. The website does not check live table availability, send email/SMS, or confirm bookings.
- Contact enquiries are stored for the café team; no email is sent automatically.
- Menu customisation preferences are stored separately from reservations and enquiries. Saving a preference is not an order and does not process payment.
- The dashboard is a classroom demonstration with basic password access, not production-grade security.
- The backend writes JSON files locally. On a host with an ephemeral filesystem, records can disappear after a restart/redeploy. Persistent storage or a database is needed for reliable long-term records.

## Evidence log

Only enter facts that the team personally observed or can support with screenshots, source files or a test record. Add a dated row for every meaningful AI use. Do not present a placeholder as evidence.

| Date | Tool / feature | Task or test | Observed output / evidence | Verification | Human decision | Status |
|---|---|---|---|---|---|---|
| 30 Nov 2026 | ChatGPT-assisted source review | Compare menu-page recommendation behaviour with the AI Concierge page and backend route. | Source review found the Menu page used fixed mood-to-item rules even though the Concierge page and server included an AI recommendation route. | Compared `menu.html`, `concierge.html` and `server.js`. | Updated Menu page to call `POST /api/recommend`; fixed sample suggestions remain visibly labelled as fallback only. | Revised; local API route test passed, live test after redeploy still required |
| 30 Nov 2026 | Café Chatbot (OpenAI API) | User tested the live chatbot on the deployed site. | User reported that the chatbot responded. Exact prompt and response were not retained in this project record. | User-reported live test; save a dated screenshot and exact test prompt if available. | Retain the feature; test that it stays within café information and does not invent prices, hours or booking confirmations. | User-reported working; evidence screenshot needed |
| 30 Nov 2026 | Dashboard | User opened the deployed dashboard. | User reported that the dashboard page opened and initially showed zero reservations and zero contact enquiries. | Dashboard counts are consistent with there being no submitted reservation/contact test records at that point. | Test each form using fictional data before judging the dashboard. | Page-open test reported; data-flow test pending |

| 30 Nov 2026 | Local backend integration test | Submit fictional reservation, menu preference and contact records; read them through the dashboard API. | All three POST routes returned success; the dashboard API returned the saved booking, preference and contact record. | Ran the Node.js server locally and checked the API responses; temporary test records were removed afterward. | Confirmed local data flow; this does not prove the deployed Render instance is fixed. | Passed locally; repeat on the live site after redeployment |

## Required evidence still to collect — do not fabricate

The assignment asks the team to show at least two AI errors caught, at least one bias correction, at least one human override, and one example of something deliberately not delegated to AI. The entries below are intentionally blank until genuine examples are observed.

| Requirement | What the team must record | Evidence to attach | Status |
|---|---|---|---|
| AI error caught #1 | A real AI response that contains a factual or reasoning error, the check that exposed it, and the correction. | Exact prompt/response plus reliable source or reproducible test. | Not yet evidenced |
| AI error caught #2 | A second, different real AI error and how it was corrected. | Exact prompt/response plus reliable source or reproducible test. | Not yet evidenced |
| Bias identified and corrected | A real output that makes an unfair assumption or treats a group unfairly; explain the impact and revise it. | Exact output and revised wording/decision. | Not yet evidenced |
| Human override | A recommendation the team deliberately rejected or changed, with the team's independent reason. | AI suggestion, chosen alternative and reason. | Candidate: team decides whether to keep the project as a preference demo rather than adding checkout; confirm this was a team decision before logging. |
| Deliberately not done by AI | A task kept under human control (for example, approving/confirming a reservation or entering real customer data). | Project workflow and explanation. | Suitable project boundary identified; team should confirm and explain it. |

## Test record template

Copy this row for each new test:

| Date | AI tool/model | Exact prompt or test | Output | How checked | Error/bias found | Human correction or override | Used/revised/rejected |
|---|---|---|---|---|---|---|---|
| [date] | [tool/model] | [prompt] | [output summary] | [source/test] | [actual finding or none] | [decision and reason] | [decision] |

**Important:** A code/documentation mismatch is useful evidence of human verification, but it is not automatically an AI-generated factual error. Do not count the mismatch above as one of the two required AI errors unless the team can show that it originated in an AI output and preserve that output.
