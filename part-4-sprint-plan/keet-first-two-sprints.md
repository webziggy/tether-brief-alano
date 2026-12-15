# First Two 2-Week Sprints: Execution Plan

**Part 4 · Alan Ogilvie (`alan.ogilvie@gmail.com`)** · Grounded in Parts 1–3 and Keet v4.27.2 testing

> **Assumptions & Way of Working:**
> - **Cadence:** Two 2-week Scrum sprints for Mobile and Desktop. Core P2P works to the same 2-week sprint goals alongside a lightweight Kanban lane for urgent relay or crash triage, rather than forcing operational infra work into rigid sprint ceremonies.
> - **Teams & Quality:** Three parallel tracks (**Mobile** `React Native / Expo` + native, **Desktop** `RN / Expo` + Pear, and **Core P2P** `Bare` / Holepunch), where unit tests and peer code reviews are standard across all engineers, backed by embedded QA engineers with access to an internal OEM device pool (or cloud device lab).
> - **Planning Ingest & Technical Detail:** Internal velocity, crash baselines, and hosting costs are not public. For this brief I have included a little more technical detail up front than I normally would on paper; in practice I spend time with Engineering first to agree boundaries before being prescriptive, and treat every story and T-shirt size (`S / M / L`) here as Week-1 planning ingest. Once sized, items may split, roll over, or surface new requirements for subsequent sprints.
> - **Scope Balance (`[Part 2 & 3]` Spine + `[Part 1 Vision]`):** These first two sprints translate the Part 1 board vision into execution. The main P0 thread delivers the **Part 2 & 3** offline alert, relay, and honest-sync fixes, while parallel track capacity picks up key **Part 1** Stage-1 fixes and `Experimental` groundwork, tagged on every ticket below.

---

## 1. Splitting Work Across Mobile, Desktop & Core P2P

To keep all three tracks shipping inside two short 2-week sprints without blocking on Core P2P plumbing, work follows four practical rules:

1. **Days 1–2 Contract Freeze:** Agree the core-to-app delivery states up front (`text-ready`, `held-by-helper`, `waiting-for-peer`, `mirror-failover`, `ttl-days-left`, `relay-active`).
2. **Parallel Build:** Mobile and Desktop build UI states against mock events from Day 3 while Core P2P implements the helper and push work underneath.
3. **Write UI Once:** Shared `React Native / Expo` components cover both mobile and desktop wherever layouts allow.
4. **Shared Quality & Embedded QA:** Unit tests, contract checks, and peer reviews sit with every engineer on each track as standard Definition of Done, while embedded QA runs cross-platform regression and physical OEM battery/network soak checks in-sprint (rather than stacking up at Day 10) before anything promotes to `Core Stable`.

---

## 2. Measuring Success Without Breaking "No Data Collected"

Keet promises *"The chat app that knows nothing about you"*, backed by **Google Play ("No data collected")** and **Apple App Store ("Data Not Collected")** disclosures. Because the client app is also **closed source**, users cannot audit the binary themselves, so spotting any background `"phoning home"` endpoint (even an anonymous one) puts trust at risk immediately.

To verify Sprint 1–2 acceptance criteria without adding tracking to public `Core Stable` releases, measurement splits across four safe layers:

| Layer | Where It Runs | What It Verifies | Known Limitation |
| :--- | :--- | :--- | :--- |
| **Lab & OEM Soak Rigs** | Internal instrumented builds on real phones (Samsung, Xiaomi, Pixel, iPhone) + strict Wi-Fi / CGNAT sims | `<5s` push-to-read time, blank-chat-on-tap %, `<60s` onboarding, relay failover speed | Controlled test conditions rather than live user networks |
| **Closed Beta (`TestFlight` / Play Closed Track)** | Separate volunteer tester builds (never the public store binary) | Real-world wake latency, moderated `@handle`/join checks, `Experimental` stability | Beta testers skew more technical than mainstream users |
| **Helper & Gateway Counters** | Stateless `blind-peer` / `blind-push-gateway` infrastructure counters | APNs/FCM dispatch vs. bounce rates, `<= 4 KB` vs. proof-only ratio, `blind-relay` volume, TTL eviction load | Sees server/gateway hops only; cannot see direct P2P or lock-screen rendering |
| **OS Vitals + Local `Error Log`** | App Store Connect, Play Android Vitals, and Keet's on-device `Error Log` | Production crash, ANR, and background battery regressions (OS opt-in), plus user-shared plaintext diagnostics | Aggregate OS health only; local logs stay on-device unless the user exports them |

> **Note on Future Opt-In Production Metrics:** If Leadership later wants strictly anonymous, opt-in usage telemetry in public releases, that is a joint **Product, Security, Legal, and Marketing** decision: off by default, accurately reflected in Store disclosures, and paired with an inspectable on-device payload (or open-sourced diagnostics module) so users never suspect hidden tracking.

---

## 3. Sprint 1 (Weeks 1–2): Baselines, Notification Fix & Cold Start

**Sprint 1 Goal:** Set privacy-safe wake baselines across lab, Closed Beta, and gateway counters, fix `"ghost notifications"` for compact messages (`<= 4 KB` local decrypt + fast relay), and remove cold-start onboarding friction under `Core Stable`.

### S1-1 · Privacy-Safe Delivery Baselines `[Part 2 & 3]`
- **Track:** `Core P2P + Mobile` · **Tier:** `Core Stable` *(public binary keeps zero background telemetry)* · **Size:** `M`
- **Story:** As a TPM and P2P engineer, I need real wake-latency and failover numbers from staging and Closed Beta so we stop relying on guesswork and manual bug reports.
- **Acceptance Criteria:**
  1. Closed Beta and lab builds log wake-to-read latency buckets, relay fallback %, and background wake crashes; `Core Stable` store builds remain telemetry-free.
  2. `blind-push-gateway` and `blind-peer` emit stateless aggregate counts (APNs/FCM delivery outcomes, `<= 4 KB` vs. proof-only split, relay usage) with zero PII or IP logs.
  3. Upgrade Settings `Error Log` with a readable on-device summary users can inspect before copying into a support ticket.

### S1-2 · Helper `<= 4 KB` Push Packing & Wake Proof Fallback `[Part 2 & 3]`
- **Track:** `Core P2P` · **Tier:** `Core Stable` · **Size:** `L`
- **Story:** As a recipient with Keet closed, I want short encrypted messages carried straight inside the push payload when they fit Apple and Google's ~4 KB limit so my phone does not have to wake the full swarm for two lines of text.
- **Acceptance Criteria:**
  1. Encrypted payloads fitting APNs/FCM's 4,096-byte budget ride inside `blind-push`; larger messages fall back to a compact wake proof.
  2. Security review confirms neither `blind-peer` nor `blind-push-gateway` holds decryption keys or reads message content.

### S1-3 · On-Device Lock-Screen Decryption (`iOS` & `Android`) `[Part 2 & 3]`
- **Track:** `Mobile` · **Tier:** `Core Stable` · **Size:** `L`
- **Story:** As a mobile user with a locked phone, I want Keet to decrypt compact push payloads locally so my lock screen shows the actual message instead of a generic alert.
- **Acceptance Criteria:**
  1. iOS and Android notification handlers decrypt `<= 4 KB` payloads on-device using stored room keys and display sender plus message text.
  2. Proof-only pushes (over 4 KB) or decrypt misses show a neutral fallback (*"New encrypted update: opening to sync"*) and trigger background pre-fetch.
  3. Respects OS and Keet lock-screen preview hiding (*Private Mode*).

### S1-4 · Fast Relay Failover & Text-First Chat Hydration `[Part 2 & 3]`
- **Track:** `Core P2P + Mobile` · **Tier:** `Core Stable` · **Size:** `L`
- **Story:** As someone tapping a notification behind strict hotel Wi-Fi or 4G CGNAT, I want Keet to switch straight to encrypted relay and load text ahead of heavy video so chats rarely open blank.
- **Acceptance Criteria:**
  1. Blocked UDP hole-punch attempts fail over promptly to `blind-relay` without multi-second UI hangs.
  2. Text history (`Autobase`) syncs before media blobs (`Hyperblobs`) when opening a room cold.
  3. On strict Wi-Fi / CGNAT soak rigs, `>= 90%` of text bursts render in `<5s` from notification tap.

### S1-5 · Sub-60s Onboarding & Room-Join Fix `[Part 1 Vision]`
- **Track:** `Mobile + Desktop` · **Tier:** `Core Stable` · **Size:** `M`
- **Story:** As a newly invited user, I want straightforward `@handle` picking and fast initial room loading so I can send my first message in under 60 seconds.
- **Acceptance Criteria:**
  1. Drop forced trailing digits on `@handle` creation; offer optional dictionary word-pair suggestions and handle non-English characters reliably.
  2. Newly joined rooms surface initial helper/room context promptly rather than stalling on a blank loading state.
  3. Fresh install to first sent message measures `<60s` in QA and moderated Closed Beta walkthroughs.

### S1-6 · Contextual Background Prompt & Binary-Size Audit `[Part 2 & 3 + Part 1]`
- **Track:** `Mobile` · **Tier:** `Experimental` *(Behind Flag)* · **Size:** `S`
- **Story:** As a mobile user, I want battery optimisation protected by default while seeing a background-running prompt only when a large transfer needs it, plus a clear map of where our standalone ~240–255 MB app bloat sits.
- **Acceptance Criteria:**
  1. `Running in background` stays **OFF** by default, prompting contextually only on large media fetches (`>25 MB`) or repeated missed wakes.
  2. Deliver a package-size breakdown comparing the `~71 MB` Google Play install against standalone APK and iOS IPA builds to scope Sprint 2 cuts.

### S1-7 · Helper Storage Telemetry & Mega-Room / BLE Harnesses `[Part 2 & 3 + Part 1]`
- **Track:** `Desktop + Core P2P` · **Tier:** `Experimental` *(Internal / Flagged)* · **Size:** `M`
- **Story:** As a Platform PM, I need staging helper storage figures and isolated test harnesses for Bluetooth chat and 1,000+ rooms so we tune Sprint 2 expiry caps safely.
- **Acceptance Criteria:**
  1. Staging `blind-peer` reports text vs. media disk split and verifies multi-day TTL eviction never breaks causal chat history.
  2. Automated `Experimental` smoke tests cover Bluetooth nearby mode and 1,000+ room joins, decoupled from `Core Stable` releases.

---

## 4. Sprint 2 (Weeks 3–4): Sync Status UX, Helper Caps & Trust Fixes

**Sprint 2 Goal:** Ship the Part 3 delivery and media status experience into `Core Stable` across Mobile and Desktop, enforce bounded two-tier helper retention with automatic mirror failover, trim standalone package size, and keep Stage-2/3 bets isolated in `Experimental`.

### S2-1 · Bounded Two-Tier Helper Retention & Mirror Failover `[Part 2 & 3]`
- **Track:** `Core P2P` · **Tier:** `Core Stable` · **Size:** `L`
- **Story:** As we grow user count, hosted `blind-peer` nodes need to retain tiny text logs longer than heavy media and fail over automatically between mirrors so infra costs stay predictable.
- **Acceptance Criteria:**
  1. Text metadata pins longer than `Hyperblobs` media (configurable multi-day TTL + per-room size cap); media expiry never corrupts chat order and backfills automatically when peers reconnect directly.
  2. Killing the primary helper in staging promotes the backup mirror (`pick: 2`) in `<2s` with no user action.
  3. Staging cost-per-room projection confirms bounded retention stays inside Week-1 helper infra targets.

### S2-2 · Honest Delivery & Media Status UI (`Part 3` Parity) `[Part 2 & 3]`
- **Track:** `Mobile + Desktop (Shared RN/Expo)` · **Tier:** `Core Stable` · **Size:** `M`
- **Story:** As someone messaging offline contacts, I want clear status cues instead of stuck spinners so I know whether a message is held on a helper or waiting on a peer for large files.
- **Acceptance Criteria:**
  1. Offline messages show **`Held by encrypted helper`** and switch to **`Direct P2P`** once peers connect directly.
  2. Large media shows helper countdown (`Cached on helper · Xd left`), flips to **`Waiting for sender or friend online`** post-TTL, and shows `%` progress during direct backfill.
  3. Shared UI components verified across iOS, Android, and Desktop.

### S2-3 · Real-Device OEM Battery & Strict-Network Soak `[Part 2 & 3]`
- **Track:** `Mobile` · **Tier:** `Core Stable` · **Size:** `M`
- **Story:** As a mobile user on Samsung, Xiaomi, Pixel, or iPhone, I need wake reliability verified against vendor battery limits and weak networks before release.
- **Acceptance Criteria:**
  1. Soak matrix covers Samsung OneUI, Xiaomi MIUI, Pixel, and locked iOS across home Wi-Fi, 4G/5G CGNAT, and UDP-blocked Wi-Fi.
  2. Promotion blocks if blank-chat-on-tap rates miss target or Play Android Vitals / App Store Organizer flag battery or hang regressions.

### S2-4 · Readable Device Labels & Post-Chat Backup Prompt `[Part 1 Vision]`
- **Track:** `Mobile + Desktop` · **Tier:** `Core Stable` · **Size:** `S`
- **Story:** As a user pairing my phone and laptop, I want recognisable device names instead of raw key strings, and a reminder to save my recovery key once I have actually started chatting.
- **Acceptance Criteria:**
  1. Linked-device screens show editable hostnames (`Work MacBook`, `Pixel 8`) with raw key details tucked under advanced info.
  2. Surface the encrypted backup prompt once right after a user's first sent or received chat, never blocking signup.

### S2-5 · Modular Binary Diet Phase 1 `[Part 1 Vision]`
- **Track:** `Mobile` · **Tier:** `Core Stable` · **Size:** `M`
- **Story:** As an iOS or sideload user on metered data, I want heavy optional assets fetched on demand so base app size drops without hurting Android's Play Store split.
- **Acceptance Criteria:**
  1. Move top non-core assets identified in Sprint 1 to on-demand download while keeping the `~71 MB` Play Store install intact.
  2. Cut standalone APK and iOS IPA footprint by `>= 20%` on release candidates, and document older Android OS support trade-offs.

### S2-6 · Personal / BYO Helper Settings `[Part 2 & 3]`
- **Track:** `Desktop + Core P2P` · **Tier:** `Experimental` *(Badged & Opt-In)* · **Size:** `M`
- **Story:** As a power user or small team, I want an opt-in setting to plug in a self-hosted `blind-peer` key (or test a 24/7 Personal Helper slot) so large files stay seeded while my phone sleeps.
- **Acceptance Criteria:**
  1. Feature-flagged under `Experimental` settings; accepts a custom `blind-peer` address for room pinning with zero impact on `Core Stable` push or battery SLAs.

### S2-7 · On-Demand `QVAC` Packs & `WDK` Payments Sandbox `[Part 1 Vision]`
- **Track:** `Mobile + Core P2P` · **Tier:** `Experimental` *(Badged & Opt-In)* · **Size:** `M`
- **Story:** As an international user, I want to opt into offline `QVAC` translation packs on demand and preview fee-abstracted `WDK` USDT/BTC transfers inside safe beta guardrails.
- **Acceptance Criteria:**
  1. `QVAC` voice/translation packs download via `Hyperdrive` only on opt-in (`0 MB` added to base install).
  2. Testnet `WDK` transfer flow runs inside geo-gated beta settings, isolated from `Core Stable` error budgets.

---

## 5. `Core Stable` vs. `Experimental` Governance

| Channel | Included From Sprints 1–2 | Promotion Rule & Guardrail |
| :--- | :--- | :--- |
| **`Core Stable`** *(Default)* | `S1-1` Baselines *(zero prod telemetry)* · `S1-2/3` `<= 4 KB` lock-screen push · `S1-4` Fast relay + text-first sync · `S1-5` `<60s` onboarding · `S2-1` Two-tier cache & Mirror #2 · `S2-2` Honest status UI · `S2-3` OEM soak · `S2-4` Device labels & post-chat backup · `S2-5` Binary diet | **Zero-regression bar:** Keeps `"No data collected"` intact on public stores; blocks release if soak `<5s` hydration, OS crash/ANR vitals, or idle battery drain regress. |
| **`Experimental`** *(Opt-In)* | `S1-6` Contextual battery prompt · `S1-7` Mega-room/BLE harnesses · `S2-6` Personal/BYO Helper UI · `S2-7` On-demand `QVAC` & `WDK` sandbox | Feature-flagged off by default; separate error budget from 1:1 messaging and calls; graduates only after 2 weeks of clean Closed Beta soak data. |

---

## 6. Commercial & Cost Impact

Because internal hosting bills, push-gateway volumes, and QA lab budgets are private, I would sit down with Engineering **ahead of sprint planning** to run a quick **capacity planning and cost-modelling exercise**, even for small UI or protocol tweaks (such as changing helper TTLs, mirror counts, or push retry rates) that can carry real infrastructure cost at scale. Sprint 1 establishes those staging baselines before Sprint 2 limits are locked:

- **Protecting P2P Unit Economics (`S1-7`, `S2-1`):** Separating tiny `Autobase` text logs from bounded `Hyperblobs` media caps prevents hosted `blind-peer` storage from snowballing into a centralised cloud media bill as MAU scales.
- **Push & Relay Bandwidth Discipline (`S1-2`, `S1-4`):** Packing `<= 4 KB` messages into `blind-push` delivers short texts over existing OS push pipes without waking full P2P connections, while `blind-relay` carries only UDP-blocked traffic rather than becoming a universal proxy.
- **Distribution Cost & Metered Conversion (`S1-6`, `S2-5`, `S2-7`):** Cutting `>= 20%` off standalone APK/iOS downloads and fetching `QVAC` language packs on demand trims binary/model egress and reduces user drop-off on metered mobile data in emerging markets.
- **Commercial Upside Without `Core Stable` Drag (`S2-6`, `S2-7`):** Keeping BYO/Personal Helper settings and `WDK` payment tests inside `Experimental` lets us test consumer helper upsells and Stage-2 wallet pull without adding support or compliance cost to daily messaging.

---

## 7. End-of-Sprint-2 Exit Scorecard

At Week 4, Engineering, Design, and Product review five signals (each tied to a privacy-safe source) to decide whether to push **Stage 1 scaling** or run a follow-up hardening sprint:

| Metric | End-of-Sprint-2 Target | How Measured | Trigger If Missed |
| :--- | :--- | :--- | :--- |
| **Push-to-Read (`<5s`)** | **`>= 95%`** decrypt `<= 4 KB` inline or hydrate text in `<5s` | **Lab Soak Matrix + Closed Beta** (`S1-1`) cross-checked with **`blind-push-gateway`** `<= 4 KB` split | Hold Stage-2 work; prioritise wake/relay latency in a follow-up hardening sprint. |
| **Blank-Chat-on-Tap ("Ghost" Bug)** | **`>= 80%` relative drop** vs. Sprint 1 Week-1 soak/beta baseline | **Lab Soak Matrix + Closed Beta** diagnostics + user-exported **`Error Log`** snapshots | Hold broad growth push; audit `Autobase` catch-up stalls first. |
| **Cold-Start `<60s` First Message** | **`>= 85%`** of fresh installs send first message in `<60s` | **QA Walkthroughs + Moderated Closed Beta** sessions (zero production funnel tracking) | Prioritise remaining handle/room-join friction in a future sprint. |
| **Package Size & OEM Battery** | **`>= 20%` cut** on standalone APK/iOS + **no idle battery regression** vs. `v4.27.2` | **Candidate Binary Diff** + **Play Android Vitals / App Store Connect** + OEM soak rig | Keep contextual background prompt gated and strip further bundled assets. |
| **Tier Isolation (`Stable` vs. `Experimental`)** | **0 `Core Stable` P0/P1 outages** caused by `Experimental` tickets | **Closed Beta Crash Logs + OS Store Vitals** + flag audit | Tighten kill switches and QA gating before adding `QVAC`/`WDK` beta load. |
