# Keet, Holepunch, Pear & Tether: Ecosystem Assessment & 1-Billion-User Vision Research

> **Purpose:** Ground the **Keet Product Challenge** (Parts 1–4) in verified public documentation (`docs.pears.com`, `keet.io`, `github.com/holepunchto`, `tether.io`), public developer and mobile user feedback, and explicit strategic assumptions.

---

## 1. Why Start With "Today → 1 Billion Users" First?

Starting with the **1-billion-user board question** before locking the technical deep dive (Part 2), clickable prototype (Part 3), or Sprint 1–2 tickets (Part 4) forces clear product discipline:

1. **P2P is a mechanism, not a consumer reason to switch.** Billions of people do not abandon WhatsApp or Telegram for ideological purity alone. Only once we define *who switches first and why serverless P2P solves an urgent problem they cannot solve elsewhere* does it become obvious which technical bottleneck blocks that adoption.
2. **It forces ruthless prioritisation.** Keet currently sits around **1M+ cumulative downloads** (with reported early-2026 growth surges of 150%+). Moving three orders of magnitude—from ~1M downloads to 1B active users—requires clear **stage-gates** where each wedge earns the next.
3. **It unifies Parts 1–4 into one story.** Once the initial wedge and 1B path are locked, the Part 2 technical decision, Part 3 prototype flow, and Part 4 sprint backlog follow directly as the first domino.

---

## 2. The Stack & Strategic Context (Verified Public Sources)

### Tether's "Resilience Stack"
Tether CEO **Paolo Ardoino** and Holepunch CEO **Mathias Buus** (`mafintosh`) frame Keet as the communications layer inside a three-part, local-first stack (`tether.io`, `keet.io`, TechCrunch / Decrypt / CIO reporting):

| Pillar | Product / SDK | Strategic Role |
| :--- | :--- | :--- |
| **Communications** | **Keet** + **Holepunch / Pear** | Serverless, end-to-end encrypted chat, HD voice/video calls, and unlimited P2P file transfer with zero central user database. |
| **Value / Finance** | **WDK (Wallet Development Kit)** + **USDT / BTC / Lightning** | Self-custodial stablecoin and Bitcoin transfers embedded into apps, devices, and AI agents without bank or platform intermediaries. |
| **Intelligence** | **QVAC (QuantumVerse Automatic Computer)** | Open-source, on-device local AI SDK (JS/TS, Python, Kotlin) powering offline translation, speech recognition, and personal assistants without cloud inference APIs. |

*Note:* Leadership has also publicly committed to **open-sourcing Keet** (building on already open-source Holepunch/Pear modules) to enable independent security verification and developer ecosystem pull.

### How Holepunch / Pear / Bare / Keet Fit Together (`docs.pears.com` & `github.com/holepunchto`)

1. **Bare Runtime (`docs.pears.com`):** Minimal, embeddable, cross-platform JavaScript runtime (`libuv` + `libudx`) built for mobile, desktop, and CLI. Implements a native lifecycle state machine (`suspend`, `resume`, `idle`, `wakeup`, plus `Bare.wakeup()`) to pause and wake background event loops on constrained mobile OSes.
2. **Mobile & Desktop Architecture (`bare-kit`, `react-native-bare-kit`, `bare-expo`, `bare-rpc`):**
   * UI runs in **React Native with Expo** (view runtime / Hermes) across mobile and desktop (`keet-appling` / Pear desktop shell).
   * P2P logic runs inside an isolated background **Bare worklet**, communicating with the UI over typed duplex IPC (`bare-rpc`).
3. **Storage & Multi-Writer Sync (`Corestore`, `Hypercore`, `Hyperbee`, `Hyperdrive`, `Hyperblobs`, `Autobase`):**
   * **Hypercore:** Append-only, Merkle-verified cryptographic logs supporting sparse replication.
   * **Hyperblobs & Hyperdrive:** Binary blob chunking (`Hyperblobs`) and virtual POSIX-style filesystem (`Hyperdrive` + `Hyperbee` metadata index) supporting sparse, on-demand media streaming.
   * **Autobase:** Multi-writer causal DAG merging each participant's local Hypercore into a deterministic `apply(nodes, view)` state machine (e.g. a room's chat log or membership state) without a central server.
4. **Discovery & Encrypted Transport (`HyperDHT`, `Hyperswarm`, `Protomux`):**
   * **HyperDHT / Hyperswarm:** Ephemeral UDP hole-punching (~95% consumer NATs; Noise-encrypted secret streams) and 32-byte topic discovery, falling back to DHT relay nodes (`blind-relay` / `relayThrough`) on symmetric/carrier NATs.
   * **Protomux & `protomux-wakeup`:** Multiplexes replication and lightweight wake-up hints over a single encrypted stream.
5. **Offline Availability & Mobile Push (`blind-peer`, `blind-peering`, `blind-push`, `blind-push-gateway`):**
   * **`blind-peer` / `blind-peering` (`pear blind-peer start`):** Always-on storage nodes that pin and serve encrypted Hypercores/Autobases **without holding decryption keys** (`blind.addAutobaseBackground(autobase1)`, default `pick: 2` mirrors).
   * **`blind-push` & `blind-push-gateway`:** Bridges Hypercore cryptographic proofs/RPC wake-up signals over Hyperswarm to **Apple APNs** and **Google FCM** so sleeping mobile apps can be alerted without handing plaintext or social-graph metadata to a central messaging server.

---

## 3. Assessment of Keet's Current Product State & Roadmap

### What Keet Has Already Proven & Shipped (Recent Mobile Releases `v4.25`–`v4.27`)
From `keet.io`, Apple App Store / Google Play listings, and `github.com/holepunchto/keet-mobile-releases`:

* **Scale & Proof Points:** Surpassed **1M+ cumulative downloads** across iOS, Android, macOS, Windows, and Linux; recorded **150%+ download surges** in early 2026; large public community swarms (e.g. crypto/news rooms) have sustained **1,700 to 12,000+ concurrent peers** without central cloud servers.
* **Recent Product Velocity (`v4.25`–`v4.27`):**
  * **Onboarding & Identity:** Redesigned onboarding (`v4.26`), QR/sync-link multi-device linking, Bluetooth proximity discovery, contact aliases/notes, and in-chat contact sharing (`v4.25`).
  * **Groups & Moderation:** Direct group creation by contact or username (`v4.27`), admin controls to restrict file sharing, hide member lists, and mark videos non-downloadable (`v4.27`), plus member promotion.
  * **Calling & UX Polish:** Adaptive group-call video scaling and "speaking while muted" reminders (`v4.25`–`v4.26`), light theme (`v4.27`), deep-link fixes, duplicate-notification bug fixes (`v4.25`), and media viewer updates.

### Inferred Current Roadmap Direction
1. **Mainstream UX Catch-Up:** Closing table-stakes consumer gaps (light mode, onboarding simplification, group admin controls, contact sharing, notification reliability).
2. **Ecosystem Convergence (2025–2026+):** Embedding **Tether WDK** (in-chat self-custodial USDT/BTC/Lightning payments) and **QVAC** (local-first AI translation/transcription), plus completing Keet's open-source release.
3. **Mobile Reliability Hardening:** Stabilising `blind-peering` + `blind-push-gateway` + `Bare` worklet lifecycles on iOS/Android so Keet feels as dependable as centralised messengers.

---

## 4. Main Challenges Observed in Public Material

### A. Mobile User Feedback (App Store, Google Play, Reddit `r/homelab` / `r/foss` / `r/securemessenger`)
* **Ratings & Praise (~4.5/5 on iOS App Store):** Privacy-conscious users love zero phone-number/email registration, unlimited P2P file transfers, and true serverless sovereignty.
* **Android Notification & Battery Friction:** While recent updates improved iOS push reliability, Android users repeatedly report **missed or delayed notifications** due to aggressive OEM battery-optimisation killing background sockets, often requiring manual battery-exemption tweaks. Running DHT/swarm worklets also triggers noticeably higher battery drain than WhatsApp/Telegram.
* **Offline Sync & Connection Stalls:** Users report messages loading slowly, delayed sync when peers drop offline, frozen/dropped media transfers behind strict NATs, and occasional video-call drops on shifting mobile networks.
* **Self-Custody Onboarding Anxiety:** 24-word seed phrases empower sovereignty but intimidate mainstream users—lose your phrase and last device, and identity/history are permanently unrecoverable.
* **Media/UI Rough Edges:** Minor friction around in-app file/PDF rendering, emoji/text layout glitches, and room-discovery latency compared to instant cloud-cached apps.

### B. Developer & Technical Community Feedback (GitHub `holepunchto/*`, Hacker News, Dev Blogs)
* **The Push Notification Paradox (HN Critique):** iOS APNs and Android FCM are inherently centralised gatekeepers. Bridging them via `blind-push-gateway` mitigates content exposure, yet still creates tension around push metadata, reliability under OS throttling, and dependence on gateway operators.
* **Cellular CGNAT & Network Handoffs (HN Critique):** Consumer Wi-Fi NAT traversal works well, but rapid Wi-Fi ↔ 4G/5G handoffs, short carrier NAT timeouts, and symmetric CGNAT force fallback to DHT relays (up to 3 hops), hurting call latency and throughput.
* **IP/Swarm Metadata Visibility:** Without onion routing, joining a public Hyperswarm topic reveals participating IP addresses to peers in that swarm unless mediated carefully.
* **Autobase Multi-Writer Edge Cases (`holepunchto/autobase`):** Public GitHub issues highlight real distributed-state complexity—such as `_appendBatch` busy-looping on missing/undecodable blocks, `signedLength` convergence stalls across multiple indexers, and offline indexers blocking non-indexer writes.
* **Bare & Corestore DX Friction:** Developers moving from Node.js hit `Corestore` `db/LOCK` resource contention if background workers fail to tear down cleanly (`Pear.teardown`), native npm module incompatibilities in `Bare`, steep cryptographic/key-management overhead, and no native browser execution without WebSocket-to-DHT relays (`@hyperswarm/dht-relay`).

### C. Synthesis: The 4 Structural Bottlenecks Between 1M and 1B Users
1. **The "Silent Missed Message" Trust Killer:** If a normal user sends a message or calls someone on Android/iOS and it silently fails to wake the recipient—or stalls syncing—they immediately revert to WhatsApp.
2. **Zero-Friction Network Effect & Invite Cold Start:** WhatsApp wins because your phonebook is already there. Keet's 24-word phrase + P2P invite link creates cold-start friction unless the *recipient* gets immediate value in under 60 seconds without crypto jargon.
3. **Asymmetric Reliability Between Desktop and Mobile:** Desktop P2P shines (always-on power, stable Wi-Fi/Ethernet); mobile is hostile (sleep states, CGNAT, battery limits). Yet 1B-user scale is overwhelmingly **mobile-first**.
4. **The "Why Switch?" Pull:** Privacy alone caps out in the tens of millions (Signal's ceiling is instructive). Reaching 1B requires a **functional utility advantage** that WhatsApp/Telegram *cannot* structurally offer.

---

## 5. Vision Framework: "How Does Keet Get From Today to 1 Billion Users?"

### Explicit Assumptions (Since Internal Keet Telemetry Is Private)
* **A1:** Current active footprint is roughly in the **low hundreds of thousands of WAU/MAU** behind the **1M+ cumulative downloads** headline, skewed toward desktop, crypto/privacy early adopters, and technical communities.
* **A2:** **iOS + Android** represent <20% of sticky daily messaging volume today compared to desktop, largely because mobile notifications, battery drain, and offline sync still lag centralised rivals.
* **A3:** Tether has unmatched distribution leverage in **emerging markets** (hundreds of millions of USDT users across LatAm, MENA, Southeast Asia, and Africa) plus financial capacity to subsidise default **blind peer / blind push** infrastructure as a zero-knowledge public utility.

### Core Strategic Thesis: *Why P2P Is an Advantage, Not a Limitation*
WhatsApp and Telegram are **privacy-compromised by architecture and incentive**:
* Centralised servers retain social-graph metadata, enforce file-size caps/compression, remain subject to state blocking/subpoenas, and lock users into platform-controlled accounts and payment rails.
* **Keet's structural moat:** Zero central social graph, zero server-side content storage, **unrestricted direct file/media transfer**, **local-first resilience** (works on LAN/Bluetooth/local mesh even under internet throttling), and native composability with **self-custodial USDT (WDK)** and **on-device AI (QVAC)** without cloud surveillance.

### Candidate First Wedges (Selecting One Crisp Primary Wedge for Part 1)

| Candidate Wedge | Why They Switch From WhatsApp/Telegram | Why P2P Is a Functional Moat | Risk / Watch-Out |
| :--- | :--- | :--- | :--- |
| **Option A (Strongest Commercial + Tether Fit): Cross-Border Freelancers, Remote Teams & Emerging-Market USDT Commerce** | WhatsApp compresses files, leaks business metadata, and separates chat from cross-border USD settlement; Telegram lacks true default E2EE and faces regional bans. | Unlimited raw file/video sharing + serverless P2P trust + instant **in-chat self-custodial USDT (WDK)** and **offline QVAC translation** across borders. | Must ensure first-time mobile join + USDT UX feels effortless, not "crypto-only". |
| **Option B: High-Trust Media, Field & Creator/Developer Communities** | Sharing massive raw video/design/code bundles without cloud paywalls or compression, plus censorship-resistant group rooms (1,700–12,000+ peers already proven). | Direct P2P transfer removes cloud storage costs/limits; Blind Peering preserves availability without central moderation/takedown risk. | Smaller total addressable base than Option A unless bridged to mainstream consumers. |
| **Option C: Privacy-First Families & Micro-Groups in Censored / Low-Trust Regions** | Phone-numberless anonymity + immunity to SIM-swap or state server shutdowns. | No phone number required; Bluetooth/local-mesh resilience + zero central user directory. | Harder viral loop without phonebook discovery; risk of positioning as "just another Signal". |

### Recommended 4-Stage Growth Arc (Wedge → 1 Billion Users)

1. **Stage 1 — Win the Wedge (1M → 10M WAU): Cross-Border Builders, Remote Teams & Emerging-Market Power Users**
   * *Product focus:* Nail **Stable** core mobile messaging/calls (blind-peered offline delivery + deterministic APNs/FCM wakeups) + sub-60-second **Invite-to-First-Message** without 24-word friction upfront.
   * *Why it spreads:* Every cross-border collaboration or raw-file share invites a client/teammate into a Keet room (*1-to-N pull*).
   * *Stage Metrics:* **D1/D7/D30 retention**, **Invite-to-Joined-Room conversion (<60s)**, **Offline-message delivery SLA (<5s on wakeup)**, **Call setup success rate**.
2. **Stage 2 — Tether Ecosystem Flywheel (10M → 100M WAU): Chat + Self-Custodial Value (WDK)**
   * *Product focus:* Embed **WDK (USDT/BTC/Lightning)** directly inside trusted 1:1 and merchant/community rooms alongside **QVAC** real-time local translation.
   * *Distribution lever:* Tap Tether's existing **hundreds of millions of USDT users** in inflation-hit / remittance-heavy markets where WhatsApp cannot natively settle self-custodial dollars.
   * *Stage Metrics:* **Room-to-Wallet activation**, **P2P payment-assisted invite velocity (K-factor)**, **Android background notification delivery rate**.
3. **Stage 3 — Mainstream Community & Local-AI Pull (100M → 400M WAU): Sovereign Groups & Private AI**
   * *Product focus:* Scale large moderated rooms (1,000+ participants, non-downloadable media, tiered sync) + **QVAC** on-device summaries, voice transcription, and smart assistants that *never* upload chats to cloud AI labs.
   * *Stage Metrics:* **DAU/MAU stickiness**, **Multi-device link rate**, **QVAC local-feature weekly engagement**.
4. **Stage 4 — Mass Consumer Default (400M → 1B Users): Open Protocol & Everyday Portability**
   * *Product focus:* Open-source Keet + **Pear Runtime** third-party mini-apps inside rooms (commerce, gaming, local services—the serverless answer to WeChat mini-programs) + effortless social identity portability.
   * *Stage Metrics:* **Global MAU**, **Organic vs. Tether-assisted share of new joins**, **Crash-free sessions (>99.9%)**, **Mobile battery overhead parity with WhatsApp**.

---

## 6. Blockchain vs. P2P Media & History Storage (Availability Risks & Mitigations)

### A. Does Keet Store Photos, Video Files, or Chat History on a Blockchain?
**No.** Keet uses cryptographic keys and Merkle hashes—similar in spirit to crypto primitives—and sits inside Tether's ecosystem, **but it does not use a blockchain for chat or media**:

* **Why a Blockchain is *not* used for chat or media:** A blockchain (like Bitcoin or Ethereum) is a single global ledger where thousands of computers reach consensus on every entry. Storing private photos, video messages, or chat logs on a global blockchain would be prohibitively slow, expensive, and permanent.
* **How Keet actually stores chat history, photos, and videos (`docs.pears.com`):**
  1. **Participant devices (`Corestore` + `Hypercore` + `Autobase`):** Messages are appended to each user's signed, encrypted `Hypercore` log stored locally. **Autobase** merges participants' logs into one ordered conversation timeline on their devices.
  2. **Photos, video files & video messages (`Hyperblobs` + `Hyperdrive`):** Large media files are chunked into encrypted 64 KB blocks inside `Hyperblobs` (indexed in `Hyperdrive` / `Hyperbee`). Peers pull only needed chunks directly from online peers (**sparse replication**).
  3. **What Blind Peers (`blind-peer`) actually do:** Always-on storage nodes (`pear blind-peer start` / `blind-peer-cli`) temporarily cache encrypted `Hypercore` and `Hyperblobs` chunks while recipients are offline. They hold **zero decryption keys** and enforce finite disk quotas (e.g. `blind-peer-cli --max-storage`, defaulting to `100000` MB / ~100 GB per node).
* **Where Blockchain *does* appear in Tether's ecosystem:** Only when **WDK** settles **USDT or Bitcoin** transfers—financial settlement touches a blockchain; messages, photos, and videos stay strictly P2P.

### B. Availability & Business-Continuity Reality: What Breaks If Helper Nodes Go Offline?
Decentralisation removes **data ownership and lock-in**, not **infrastructure physics**. Someone still pays for electricity, disk, and bandwidth on always-on helper nodes:

| Dependency | What Breaks in Blockchain / Web3 | What Breaks in Keet / Holepunch |
| :--- | :--- | :--- |
| **Always-on storage / pinning** | Off-chain files (e.g. IPFS assets) vanish if pinning payments stop. | **Blind peers (`blind-peer`)** stop caching offline messages/media if default operators shut down or hit `--max-storage` limits. Live online-to-online transfers still work, but async delivery degrades. |
| **Gateways & mobile wakeups** | Web3 apps break if hosted RPC nodes (Infura/Alchemy) or frontends go down. | **`blind-push-gateway` + Apple APNs / Google FCM:** If Holepunch's push gateway shuts down—or Apple/Google revoke push access—sleeping phones stop ringing/buzzing when closed. |
| **Network entry & relays** | Nodes struggle to join if seed nodes vanish. | **DHT bootstrap & relay nodes:** Brand-new installs rely on bootstrap hostnames/IPs to enter `HyperDHT`, and ~5% of users behind strict symmetric/carrier NATs need relay peers. |
| **Identity recovery** | Lose your wallet seed phrase and funds are unrecoverable. | Lose your **24-word recovery phrase** *and* your last synced device, and identity/history are permanently unrecoverable. |

### C. Why Graceful Degradation Beats Centralised Clouds (and Concrete Mitigations)
Unlike WhatsApp or Telegram—where if central servers go down or are blocked, **the entire service dies instantly**—Keet degrades gracefully and can harden every weak link:

1. **Two-Tier Blind-Peer Retention (Economic Sustainability at 1B Scale):**
   * *Lightweight text & `Autobase` causal state:* Retain longer on hosted blind peers + linked desktop devices so multi-writer linearisation never stalls on missing middle blocks.
   * *Heavy media (`Hyperblobs` — photos, static videos, video messages):* Enforce an explicit **cache TTL and size cap** on Keet-hosted blind peers with garbage collection (`--max-storage`), then rely on automatic **`Hypercore` bitfield resync** whenever sender/desktop peers overlap online—surfaced honestly in the UI (*"Available when sender or desktop peer is online"*).
2. **Linked Desktop as a Free Personal Seeder:** Prompt users who install Keet on a laptop or home computer to pair it via QR sync so it acts as an always-on private seeder for their phone.
3. **"Bring Your Own Blind Peer" & Multi-Operator Diversity:** Spread default `{ key, group }` blind peers (`pick: 2`+) across independent providers/regions, and let teams, NGOs, or families plug in their own `pear blind-peer start` key with zero lock-in.
4. **Push Gateway Independence & Local-First Fallbacks:** Keep `blind-push-gateway` federated/open-source while preserving local Wi-Fi / LAN / Bluetooth discovery when external internet or APNs/FCM are unreachable.
5. **Progressive Self-Custody Backup:** Let recipients join and chat in under 60 seconds, then prompt QR multi-device linking and 24-word backup once they have real history worth protecting.

---

## 7. Working Spine & Part 2 Problem-Selection Matrix

### Evaluating All Four Part 2 Options

| Part 2 Option | Core Bottleneck | Fit With 1B-User Vision & Part 3 Prototype | Role in Deliverables |
| :--- | :--- | :--- | :--- |
| **1. Offline delivery & mobile notifications** | `Bare` suspension, APNs/FCM wakeups, `blind-peering` + `blind-push-gateway` | **Primary Choice:** Unblocks daily mobile retention for Stage 1 and pairs directly with a clickable onboarding + honest-delivery prototype (Part 3). | **Main focus of Part 2** (drawing on prior P2P-to-mobile Video Messaging lessons). |
| **2. Group chats & calls at 1,000+ participants** | Mesh collapse past ~3–4 video streams; `Autobase` multi-indexer convergence | Stage 3 community scale (1,700–12,000+ text/broadcast peers exist; large live video requires tree/SFU/audio-first rules). | Summarised in Part 2 prioritisation box & Part 1 Stage-3 roadmap. |
| **3. Seamless multi-device sync** | Linking devices via QR without central account server; avoiding split-brain history | **Tightly coupled partner to Option 1** (linked desktop acts as user's own always-on seeder). | Woven into Option 1 architecture & Part 1/Part 4 retention loop. |
| **4. Call quality on poor mobile networks** | Symmetric CGNAT (~5% relay fallback), cell handoffs, jitter, FEC, adaptive bitrate | Critical for call stickiness and real-time UDP/QUIC transport resilience. | Addressed concisely in Part 2's **prioritisation rationale** + Part 4 **Stable** calling guardrails (keeping Part 2 within its 2-page cap). |

### Coupled Execution Plan Across Parts 1–4
* **Part 1 (Board Deck, <=8 slides):** Wedge → 4-stage 1B path → P2P structural moat → Top 3 risks & mitigations.
* **Part 2 (Technical Deep Dive, <=2 pages):** Prioritisation box (why Problem 1 first) → **Problem 1** (`Bare.wakeup()`, `Autobase`, `protomux-wakeup`, `blind-peering` two-tier TTL/resync, `blind-push-gateway`) → UX & accepted trade-offs.
* **Part 3 (AI-Built Prototype):** Interactive web app (GitHub Pages) demonstrating **Sub-60s Zero-Seed Onboarding + Honest Offline Delivery & Media Cache States**.
* **Part 4 (First Two Sprints):** Mobile (RN/Expo + `bare-kit`) / Desktop (`keet-appling`) / Core P2P ownership split with explicit **Stable vs. Experimental** gating and Sprint 2 exit metrics.
