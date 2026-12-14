# Master Outline: Keet Product Challenge (Parts 1–4 Coupled Spine)

> **Overarching Question:** *"How does Keet get from where it is today to 1 billion users, and what are we building first?"*  
> **Coupled Thesis:** Solve **mobile async reliability & zero-friction entry** first to retain Keet's organic wedge, then compound **Tether's emerging-market value rails (WDK)** and **zero-cloud-cost local AI (QVAC)** on a sustainable two-tier P2P cost base.

---

## Sequencing Plan
1. **Now:** Draft **Part 1 (Board Vision Deck, max 8 slides)** and **Part 2 (Technical Deep Dive, max 2 pages)** in parallel with hands-on Keet Android & Desktop testing.
2. **Next:** Build **Part 3 (Clickable AI-Built Prototype + <=3 min walkthrough)** grounded in current Keet UI patterns and real onboarding/sync friction observed during testing.
3. **Final:** Produce **Part 4 (First Two 2-Week Sprints)** directly mirroring the finalised Part 1–3 scope, ownership boundaries (Mobile / Desktop / Core P2P), and **Stable vs. Experimental** gating.

---

## Part 1: Board Vision Deck (`max 8 slides`, PDF)

* **Core Framing:** Reframe Keet from *"a privacy-only chat app"* (which caps around Signal's ~70–100M MAU ceiling) to **unblockable, zero-metadata P2P communication & unlimited direct sharing**—compounded at scale by **native self-custodial digital dollars (WDK)** and **free on-device AI (QVAC)**.
* **Why Competitors Leave an Opening Keet Can Win:**
  * **WhatsApp (3B+ MAU):** Phone-number/SIM lock-in, Meta metadata harvesting, file/video compression, centrally blockable by states (e.g., Russia Feb 2026), and legally/structurally unable to offer permissionless self-custodial digital dollars.
  * **Telegram (1B+ MAU):** Standard chats and all group chats are **not E2EE by default**; centrally throttled/blocked.
  * **Signal (~70–100M MAU):** Phone-number requirement + centralised AWS architecture (~$50M/yr at current scale → ~$500M–$714M/yr at 1B MAU without a revenue engine).
  * **Matrix / Element:** Federation metadata leaks social graphs across homeservers; heavy self-hosting UX.
  * **SimpleX / Session / Briar:** Missing mature HD group calling or mega-group scale (`SimpleX`/`Session`), or entered maintenance mode (`Briar`, July 2026; Android-only, no calls).
* **Stage-1 Wedge:** *Cross-border remote teams, creators, and high-trust communities (including throttled/censored corridors)* needing VPN-free reachability, unthrottled raw media/file transfer, and phone-numberless entry—anchored on fixing mobile retention before scaling acquisition.
* **4-Horizon Path (Today ~2.5M Android installs → 1B MAU) + Stage Metrics:**
  1. **Horizon 1 (Today → 15–25M MAU):** Mobile reliability floor + sub-60s onboarding + <80 MB APK diet across high-intent censored/cross-border hubs.
  2. **Horizon 2 (25M → 150M MAU):** Emerging-market value chat (WDK USDT/BTC/XAUT with paymaster fee abstraction + human-readable `@handles`).
  3. **Horizon 3 (150M → 500M MAU):** Free on-device QVAC AI (voice-note transcription, live translation, local agents) + zero-hosting Pear Mini-Apps.
  4. **Horizon 4 (500M → 1B+ MAU):** Meet-grade P2P 4K calling, TB-scale file delivery, and self-hosted enterprise/sovereign blind peers.
* **Top 3 Risks & Mitigations:**
  1. *Mobile P2P physics & 256.7 MB APK bloat* → `Autobase` hardening, inline `<4 KB` `blind-push` hydration, automatic `blind-relay` TCP/443 fallback, modular asset delivery.
  2. *Helper-node continuity & 1B storage economics* → Two-tier `blind-peer` TTL/GC cache + direct `Hypercore` resync + QR-linked desktop seeding + "Bring Your Own Blind Peer" (`pear blind-peer start`).
  3. *Closed-source trust penalty* → Cryptographic threat-model whitepaper, independent full-app audit, opt-in IP-relay mode, and staged open-sourcing.

---

## Part 2: Technical Deep Dive (`max 2 pages`, PDF)

* **Choice:** **Problem 1 — Reliable message delivery and notifications when the recipient's device is offline or the app is closed** (explicitly coupled with linked-desktop seeding from Problem 3).
* **Upfront Prioritisation Rationale Box (concise 4–5 lines):** Ranks all four brief options against the 1B-user funnel—explaining why **Problem 1** unblocks daily mobile habit first, how **Problem 3** (QR-linked desktop seeding) reinforces it, how **Problem 4** (poor-network call quality—sharing the same `blind-push`/`CallKit` wakeup and `blind-relay` transport layer, plus adaptive simulcast/jitter/low-bitrate codec resilience) follows immediately, and why **Problem 2** (1,000+ group topology) belongs in Stage 3.
* **Why It Is Hard in Serverless P2P (`docs.pears.com`):**
  * iOS/Android suspend background sockets and throttle keepalives (`Bare` `suspend`/`resume`/`wakeup` lifecycle).
  * `blind-push` strips inline payloads above **~4 KB**, forcing a wake-to-replicate swarm handshake that produces "ghost notifications" when CGNAT or `Autobase` stalls (`#374`, `#380`, `#381`, `#386`) interrupt sync.
  * Symmetric NATs and UDP-blocked Wi-Fi require seamless encrypted relay fallback.
* **Real-World Architectural Parallel:** Contrasting legacy P2P **Skype** (supernode collapse on mobile sleep → centralised cloud/Video Messaging failover) against Holepunch's **zero-trust Sovereign-Edge Hybrid P2P** (`Hypercore`, `Autobase`, `protomux-wakeup`, `blind-peering`, `blind-push-gateway`, `blind-relay`).
* **Product Decision, UX & Accepted Trade-offs:**
  * **Two-Tier Blind-Peer Caching:** Longer encrypted retention for lightweight `Autobase` text/state + **bounded TTL & size-capped cache (`--max-storage`) with garbage collection** for heavy `Hyperblobs` media, backed by automatic `Hypercore` bitfield P2P resync when peers/linked desktops overlap online.
  * **Inline Hydration + Honest UI States:** Decrypt `<4 KB` text inline inside Notification Service Extensions / FCM handlers; surface calm, honest states (*Encrypted Locally → Mirrored on Blind Peer → Wakeup Sent → Delivered*; *"Large video available when sender or desktop peer is online"*).
  * **Accepted Trade-offs:** Pragmatic reliance on Apple APNs / Google FCM for mobile wakeups (metadata-minimised, zero plaintext), finite hosted media-cache windows, and explicit operator diversity (`pick: 2`+ + custom `pear blind-peer start`).

---

## Part 3: AI-Built Clickable Prototype (`Web App on GitHub Pages + <=3 min Video`)

* **Design Grounding:** Informed by hands-on review of current Keet Android & Desktop UI (matching real visual patterns while fixing key friction points).
* **Core Flow — *"Sub-60s Zero-Seed Invite → Honest P2P Chat & Media Sync"*:**
  1. Recipient opens an invite link (`keet.io/r/...`) with a clean preview, creates a local cryptographic identity silently (`@handle` + biometric passkey), and sends their first message in under 60 seconds—deferring the 24-word backup until they link a second device or opt into security reminders.
  2. Interactive simulator panel lets reviewers toggle live states: **Peer Online (Direct P2P)**, **Phone Asleep (`blind-push` `<4 KB` inline vs. >4 KB wake-to-sync)**, **Blind-Peer TTL Expired (`Hypercore` direct resync on overlap)**, and **Linked Desktop Seeder Active**.

---

## Part 4: First Two 2-Week Sprints *(Parked until Parts 1–3 are shaped)*

* Will translate Parts 1–3 into two 2-week sprints (5–8 tickets each with acceptance criteria), partitioned across **Mobile (RN/Expo + `bare-kit`)**, **Desktop (`pear-runtime`)**, and **Core P2P**, with explicit **Stable vs. Experimental** gating and Sprint-2 exit KPIs.
