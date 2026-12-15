# Part 3 Video Walkthrough Script (Target: ~2m 25s / Max 3m)

**Submission Metadata (Include in Reply Email):**
- **Live Prototype URL (once GitHub Pages deploys `main`):** `https://webziggy.github.io/tether-brief-alano/`
- **AI Tools Used:** Google Antigravity + Gemini (React 19, Vite, TypeScript, Tailwind CSS), grounded in live UX observation of Keet v4.27.2 Android and `docs.pears.com`.
- **Approximate Build Time:** ~50 minutes (from PM spec alignment through multi-pass flow & state verification).

---

## Timed Recording Script (Opens Straight onto Scene 1 · Start Here)

### 0:00–0:15 · Intro (Already Loaded on Scene 1)
> *"Hi — Alan Ogilvie here. For Part 3, I built a clickable prototype of our Part 1/Part 2 solution: fixing mobile offline delivery and 'ghost notifications' without compromising Keet's zero-key privacy or phone battery."*
* *(Screen starts directly on **Scene 1 · Start Here**, with the generic alert pulsing on the left phone lock screen.)*

### 0:15–0:45 · Scene 1 — Today's "Ghost Notification" Bug
* **Tap:** the generic `"✉️ You may have unread messages"` banner on the left phone → wait ~2.4s until `"Taking longer than expected"` renders → then click **`Next: Scene 2 (Proposed Fix) →`**.
> *"Starting with Today's behaviour: Maya sends a message while my phone sits locked on strict hotel Wi-Fi. Apple or Google only delivers a generic 'New encrypted activity' prompt. When I tap through, the app tries a cold wake over blocked UDP, spins on 'Loading messages…', and stalls on 'Taking longer than expected' — leaving users staring at an empty room."*

### 0:45–1:20 · Scene 2 — Proposed Fix (`<= 4 KB` Local Lock-Screen Decrypt)
* **Tap:** Maya's decrypted notification banner on the lock screen → then click **`Next: Scene 3 (420 MB Video & TTL) →`**.
> *"In Scene 2 with our fix: the blind-peer helper initiates `blind-push` via the push gateway with a compact 184-byte encrypted packet inside Apple and Google's 4,096-byte cap. My phone's notification helper decrypts it locally with my on-device key before displaying the banner — so I read Maya's message straight on the lock screen. Tapping fails over immediately to encrypted relay and opens the populated room in under half a second."*

### 1:20–2:00 · Scene 3 — 420 MB Video + Two-Tier Helper TTL + Peer Backfill
* **Tap:** the lock-screen banner → (optional: tap `Fetch video from helper` to flash the battery-safe prompt) → click **`Jump +8 days`** → click **`Wake Maya Online`** → watch the cyan `Auto-backfilling 420 MB via Maya` banner complete → click **`Next: Scene 4 →`**.
> *"In Scene 3, Maya sends a 420 MB raw video alongside text. Text syncs ahead of heavy media so the room loads calmly, while Keet leaves 'Running in background' off by default and prompts only for heavy transfers. Jump 8 days past the helper media window: text stays intact while the expired video shows 'Waiting for Maya online' plus an optional Personal Helper card. Once Maya wakes online, sparse P2P chunk backfill pulls the video directly with zero central server bandwidth."*

### 2:00–2:25 · Scene 4 — Reply While Maya Sleeps & Mirror Failover
* **Click:** **`Send Sample Reply`** → click **`Helper #1 Outage`** → (optional: click **`Wake Maya`** to show `Held` → `Direct P2P`).
> *"Finally, replying while Maya sleeps shows an honest 'Held by encrypted helper' state instead of fake read receipts — and toggling Helper #1 Outage proves replaceable zero-key mirror failover in real time. Thanks for watching!"*
