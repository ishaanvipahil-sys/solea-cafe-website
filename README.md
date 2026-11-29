# SŌLÉA Café — project website

A responsive, multi-page café website. Pages: Home (`index.html`), Our Story (`about.html`), Menu (`menu.html`), AI Concierge (`concierge.html`), Reservations (`reservation.html`) and Contact (`contact.html`).

## Run it (recommended)

This updated version includes a small Node.js backend. **Do not open `index.html` by double-clicking** when testing forms or AI; that bypasses the backend.

1. Install Node.js 18 or newer on the computer.
2. Extract this whole folder.
3. Open a terminal inside `solea_cafe_website`.
4. Run `npm start` (or `node server.js`).
5. Open `http://localhost:3000` in the computer's browser.

No npm packages need to be installed.

## Use it on a phone (same Wi-Fi)

1. Start the server on the laptop/computer using the steps above and keep it running.
2. Connect the phone and computer to the **same Wi-Fi network**.
3. Find the computer's local IPv4 address (Windows: open Command Prompt and run `ipconfig`; look for IPv4 Address under the active Wi-Fi adapter. Mac: System Settings → Wi-Fi → Details → TCP/IP).
4. On the phone, open Chrome/Safari and visit `http://COMPUTER-IP:3000` (replace COMPUTER-IP with the address, e.g. `http://192.168.1.5:3000`).
5. If Windows asks, allow Node.js through the firewall on **Private networks only**. Do not expose the server to public networks.

If the project must be opened on phones that are not on the same Wi-Fi, deploy the folder and backend to a Node.js host that supports persistent storage. A static file share/Google Drive preview is not enough for API features.

## Enable the AI Concierge

The concierge calls the OpenAI API from the server, so the API key stays out of the browser code. Set `OPENAI_API_KEY` as an environment variable on the computer running the server, then restart it.

Windows PowerShell (for the current terminal only):

```powershell
$env:OPENAI_API_KEY="your-own-api-key"
npm start
```

macOS/Linux:

```bash
export OPENAI_API_KEY="your-own-api-key"
npm start
```

Without a key, the concierge displays clearly labelled sample menu suggestions. API usage may incur charges. Never put an API key in HTML/JavaScript or share it in the group folder/chat. One group member should configure it privately if the group has authorised access.

## Reservations and contact messages

Reservation requests are saved on the server in `data/bookings.json`; contact enquiries are saved in `data/messages.json`. A reservation is **pending** until the café confirms it. This student project does not check live table availability, send email/SMS, or process payments. Keep the `data` folder with the server if you need to retain submissions. Do not use real customer personal information in a classroom demo.

## Share with your group

Share the complete ZIP/folder, not just `index.html`. Everyone needs the six HTML pages plus `server.js` and `package.json`. Each person can run the site locally, or one group member can host it on their laptop and let others on the same Wi-Fi open its local IP address.

## Café Chatbot and Dashboard (added for the SoCS brief)

- Open **AI Concierge** to use the mood-based menu recommender and the conversational **Café Chatbot**. Both call the server-side OpenAI API when `OPENAI_API_KEY` is configured. If the recommendation API is unavailable, the page labels its fixed sample suggestions as a fallback, not AI output. The chatbot is limited to café-related questions and the listed menu/policies.
- Open **Café Dashboard** at `/dashboard.html` (for example, `http://localhost:3000/dashboard.html`) to view saved reservation requests and contact enquiries.
- Set a dashboard password on the server before using the dashboard:

Windows PowerShell:
```powershell
$env:DASHBOARD_PASSWORD="choose-a-private-demo-password"
$env:OPENAI_API_KEY="your-own-api-key"
npm start
```

macOS/Linux:
```bash
export DASHBOARD_PASSWORD="choose-a-private-demo-password"
export OPENAI_API_KEY="your-own-api-key"
npm start
```

On Render, add both as **Environment Variables** in the service settings, then redeploy/restart. Do not put either secret in HTML, JavaScript, screenshots, or the shared ZIP. The dashboard password is basic access control for a classroom prototype, not production-grade security.

## Project brief reminders

The Computer Science option is **The Café Website — The Café Chatbot — The Café Dashboard**, and the brief requires a working demo with a real AI function (a static mockup is not enough). The project is marked out of 50: group presentation 30 and individual viva 20. Work in a group of 6; a group of 5 is allowed only where numbers genuinely do not allow 6; groups smaller than 5 cannot submit. Presentation is in December; exact dates are to be confirmed by the APO.

The presentation rubric is: Café Challenge & Opportunity (4), AI Use & Verification (6), Café Design & AI Application (6), Feasibility & Implementation Plan (5), Responsible AI & Data Ethics / Integrity Log (6), and Communication & Presentation (3). The viva assesses each student's understanding, contribution, ability to defend AI decisions and handling of questions.

Keep `AI_INTEGRITY_LOG.md` updated from day one. The brief requires evidence of what the team deliberately did not enter into AI, at least two actual caught errors, at least one actual bias correction, at least one human override, and a clear AI-use disclosure. The prompts in the log are placeholders: fill them only with genuine interactions and verification evidence. Never invent examples or enter real personal/confidential data into AI tools.


## Menu preference demo
The menu customisation dialog saves preferences to `data/preferences.json` through `POST /api/preferences`. The team dashboard displays these separately from reservations and contact enquiries. Saving a preference is not an order and does not collect payment. On hosting platforms with an ephemeral filesystem (including a typical free web-service instance), JSON submissions can be lost after a restart or redeploy. Configure `DATA_DIR` to a genuinely persistent mounted disk, or use a database, before relying on the records. Do not assume that setting `DATA_DIR` alone creates persistent storage.


## Important testing notes
- Do not test forms by double-clicking an HTML file inside the ZIP. The pages need the Node.js server because their forms call `/api/...` endpoints. Test the deployed Render URL, or run `npm start` and open `http://localhost:3000`.
- Saved menu preferences appear in the Team Dashboard under **Saved menu preferences**. They are customisation notes only; this student prototype does not take orders or payments.
- Reservation requests appear under **Reservation requests** and remain pending until manually confirmed.
- Contact form submissions appear under **Contact enquiries**. If the section is empty, no contact form has been successfully submitted yet.
- If the OpenAI account has no credits, the chatbot uses a clearly labelled menu-based FAQ fallback. This keeps the chat usable but is not a live generative-AI response. Restoring live AI requires available API credits on the account configured by the project team.
