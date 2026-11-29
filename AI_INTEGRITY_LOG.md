# SŌLÉA — AI Integrity Log (required project evidence)

**Project disclosure:** We used AI during ideation, drafting, coding support and the live café chatbot/concierge. Team members reviewed and edited outputs before deciding what to include. The live chatbot uses the OpenAI API through the server when `OPENAI_API_KEY` is configured. If it is not configured, the live chatbot reports that it is unavailable; the separate mood recommender shows clearly labelled rule-based sample suggestions. Do not describe fallback suggestions as AI output.

**Privacy commitment:** We deliberately did NOT enter real names, phone numbers, email addresses, IDs, payment details, private messages, or confidential information about real people into AI tools. Use fictional examples only. Do not enter real customer data into the demo forms.

## Evidence log — add a row for every meaningful AI use from day one

| Date | AI tool | What we asked it to do | Output used | How we verified it | Error/bias found | Human decision/correction | Used / revised / rejected |
|---|---|---|---|---|---|---|---|
| [fill actual date] | [tool/model] | [exact task/prompt summary] | [specific output] | [test/source/person who checked it] | [none, or describe observed issue] | [what the team changed and why] | [used/revised/rejected] |
| [fill actual date] | [tool/model] | [record a real test that produced an error] | [what it suggested] | [how you proved it was wrong] | **Error caught #1 — record actual evidence** | [correction] | [decision] |
| [fill actual date] | [tool/model] | [record another real test that produced an error] | [what it suggested] | [how you proved it was wrong] | **Error caught #2 — record actual evidence** | [correction] | [decision] |
| [fill actual date] | [tool/model] | [record a real test that exposed a biased assumption] | [what it suggested] | [how you identified the bias] | **Bias corrected — describe the observed bias** | [more inclusive/fair correction] | [decision] |
| [fill actual date] | [tool/model] | [record a real AI recommendation the team did not accept] | [recommendation] | [criteria/evidence used to assess it] | [why it was unsuitable] | **Human override — explain the team's independent choice** | [rejected/revised] |

> Important: These are evidence prompts, not pre-filled claims. Replace every bracket with a genuine interaction, test, source, and team decision. Do not claim two errors, a bias correction, or a human override until you have actually observed and documented them. Keep dated screenshots or notes as evidence.

## Current system behaviour and limitations

- The AI Concierge mood recommender calls the OpenAI API from the server and restricts suggestions to the listed menu when `OPENAI_API_KEY` is configured. If not configured or unavailable, the page displays explicitly labelled rule-based sample suggestions.
- The Café Chatbot uses the same API and is instructed to answer only café-related questions using the listed menu and stated demo policies. It must not invent menu items, prices, opening hours or reservation availability.
- Reservation requests are stored as pending requests in `data/bookings.json`; the system does not check live availability or confirm bookings.
- Contact enquiries are stored in `data/messages.json`; no email is sent automatically.
- The dashboard displays saved requests and enquiries and requires the `DASHBOARD_PASSWORD` environment variable.
- Food customisation is a front-end demonstration and does not send orders to a kitchen or point-of-sale system.
- This is an educational prototype, not a live commercial café service.
