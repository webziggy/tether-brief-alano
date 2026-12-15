# Part 3 Video Walkthrough Script (~2m 30s / Max 3m)

**Submission Metadata (Include in Reply Email):**
- **Live Prototype URL:** https://webziggy.github.io/tether-brief-alano/
- **AI Tools Used:** Google Antigravity + Gemini (`React 19`, `Vite`, `TypeScript`, `Tailwind CSS`), grounded in live testing of Keet v4.27.2 (Android) and `docs.pears.com`.
- **Approximate Build Time:** ~50 minutes (from PM spec alignment through multi-pass flow and state verification).

---

## Recording Setup
- Open https://webziggy.github.io/tether-brief-alano/ (or `http://localhost:4173/`) with Chrome **viewport** set to **1280×800** (using Window Resizer's *Viewport* preset — matches the exact single-screen height so nothing clips).
- Wait until the screen settles on **Scene 1 · Start Here** with the red-outlined notification on the left phone lock screen, then hit Record.

---

## Timed Spoken Script (~315 words · Natural UK Pace)

### 0:00–0:15 · Intro (Already Loaded on Scene 1)
> *"Hi — Alan Ogilvie here. For Part 3, I've built a clickable prototype of our core fix from Parts 1 and 2: making offline messaging and mobile notifications dependable without putting readable messages on central servers or draining your battery."*
* *(Screen starts directly on **Scene 1 · Start Here**, pointing cleanly at the locked phone on the left.)*

### 0:15–0:45 · Scene 1 — Today's "Ghost Notification" Bug
* **Tap:** the `"✉️ You may have unread messages"` banner on the lock screen → pause ~2.4s until `"Taking longer than expected"` renders → click **`Next: Scene 2 (Proposed Fix) →`**.
> *"Starting with how Keet works today: Maya sends a message while my phone is locked on strict hotel Wi-Fi. Apple or Google only shows a generic prompt — 'You may have unread messages'. When I tap it, the app struggles to reconnect when the firewall blocks direct peer-to-peer UDP traffic, sits on 'Loading messages…', and times out — leaving people staring at a blank screen."*

### 0:45–1:20 · Scene 2 — Proposed Fix (`<= 4 KB` Lock-Screen Read)
* **Tap:** Maya's readable notification banner on the lock screen → click **`Next: Scene 3 (420 MB Video & TTL) →`**.
> *"Now for our proposed fix. Because short texts fit well inside Apple and Google's 4 KB push limit, a locked helper node triggers a tiny encrypted push through the relay — without being able to read a word. My phone decrypts it locally using my device key before the banner even appears, so I read Maya's message straight on the lock screen. When I tap through, Keet switches straight to an encrypted relay and opens the populated chat in under half a second."*

### 1:20–2:05 · Scene 3 — 420 MB Video, Battery Care & Two-Tier Expiry
* **Tap:** the lock-screen banner → *(optional: click **`Fetch video from helper`** to flash the contextual battery prompt, then cancel or continue)* → click **`Jump +8 days`** → click **`Wake Maya Online`** → watch the cyan backfill bar complete → click **`Next: Scene 4 →`**.
> *"In Scene 3, Maya sends a big 420 MB video alongside text. Keet markets unlimited file transfers directly between online devices — and because the app is closed-source, it isn't public whether hosted blind peers cache large files at all today. Yet in practice, shared offline helpers can't hold huge videos forever without building a huge server bill, so the app has to manage that caveat honestly. Keet pulls the text first so the chat isn't blank, and leaves 'Running in background' off by default to spare battery — only asking permission when you actually request a large file. If we jump 8 days past the helper storage window, the chat text stays safe while the expired video tells you honestly it's waiting for Maya online — plus an optional Personal Helper upgrade. As soon as Maya wakes online, the two devices stream the video directly between themselves, with zero central server cost."*

### 2:05–2:30 · Scene 4 — Offline Reply & Mirror Failover
* **Click:** **`Send Sample Reply`** → click **`Helper #1 Outage`** → click **`Wake Maya`**.
> *"Finally, replying while Maya sleeps shows an honest 'Held by encrypted helper' tag rather than fake read ticks. If Helper #1 goes offline, Keet switches cleanly to Mirror #2 — and promotes your message to Direct P2P the moment Maya reconnects. You can also explore Settings or toggle networks yourself under Free Sandbox Controls. Thanks for watching!"*
