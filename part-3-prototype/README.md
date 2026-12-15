# Part 3 — AI-Built Clickable Prototype: Offline Delivery & Honest Sync

Interactive React prototype bringing **Part 1 Rule #1** and **Part 2 (Offline Delivery & Mobile Alerts)** to life in a UI styled after **Keet v4.27.2** (Android).

- **Live Hosted URL (GitHub Pages):** https://webziggy.github.io/tether-brief-alano/
- **Watch Video Walkthrough (`2m 58s / <= 3m`):** https://webziggy.github.io/tether-brief-alano/walkthrough.html *(or [raw MP4](walkthrough.mp4))*
- **Walkthrough Script:** [WALKTHROUGH_SCRIPT.md](WALKTHROUGH_SCRIPT.md)
- **AI Tools Used:** Google Antigravity + Gemini (`React 19`, `Vite 6`, `TypeScript`, `Tailwind CSS v4`, `Lucide Icons`)
- **Approximate Build Time:** ~50 minutes (from PM spec alignment through multi-pass flow & state verification)

[![Keet Offline Delivery & Honest Sync Prototype Preview — click to watch walkthrough video](prototype-preview.jpg)](https://webziggy.github.io/tether-brief-alano/walkthrough.html)

---

## Interactive Walkthrough (4 Guided Scenes)

Opens directly onto **Scene 1 (`Step 1 of 4 · Start Here`)** with a live interactive Android frame on the left and guided checklists + live P2P packet/privacy trace on the right (plus a `Free Sandbox Controls` tab for ad-hoc testing):

1. **Today's "Ghost" Notification Bug:** Generic placeholder push (`✉️`) → cold wake timeout behind strict Wi-Fi (`"Loading messages…"` → `"Taking longer than expected"` blank screen).
2. **`<= 4 KB` Lock-Screen Decryption:** `blind-peer` initiates push (`184 B / 4,096 B` cap) → phone decrypts locally before banner display → instant room open over encrypted relay (`0s` blank wait).
3. **420 MB Video + Two-Tier TTL + P2P Backfill:** Text loads first ahead of heavy media; contextual *"Allow background sync?"* prompt protects default-OFF idle battery; `+8 days` expiry shows honest peer-overlap waiting states + optional **Personal Helper**; waking Maya triggers live sparse P2P chunk backfill (`0 B` central server bandwidth).
4. **Reply While Maya Sleeps + Mirror Failover:** Outbound reply shows `"Held by encrypted helper"`, promotes cleanly to `"Direct P2P"` when Maya wakes, and demonstrates `Helper #1` → `Mirror #2` failover (`pick: 2`).

---

## Local Development & Build

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Type-check (tsc) and build production bundle into dist/
npm run preview  # Serve production build locally
```
