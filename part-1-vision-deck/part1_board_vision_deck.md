# Part 1: Board Vision Deck — *Keet: From Early Adopters to 1 Billion Users*

> **Format Target:** 8-slide widescreen (16:9) Board Deck (PDF) + 15-minute live presentation companion.  
> **Language:** UK English.  
> **Note on Assumptions:** Internal Keet telemetry (MAU, retention, blind-infrastructure spend) is undisclosed; explicit baseline assumptions are stated upfront on Slide 1 and Slide 7.

---

## Slide 1 — Executive Thesis: *Sovereign Communications, Compounded*

**Headline:** Keet reaches 1 billion users not as *"WhatsApp without servers,"* but by turning peer-to-peer into **unblockable, unthrottled everyday utility**.

* **The Strategic Reality:** Privacy alone hits a ceiling around **~70–100M MAU** (Signal's approximate global reach after a decade of trust). To cross 1B users, Keet must give ordinary users functional capabilities centralised apps **cannot** match.
* **Why Keet Can Win Now:**
  1. **Unblockable Reach & Unlimited Direct Sharing:** No central servers to block or throttle; raw files, 4K media, and calls travel directly device-to-device.
  2. **Asymmetric Unit Economics:** Offloading heavy media and calls to user devices keeps 1B-scale helper costs an order of magnitude below centralised E2EE clouds.
  3. **Compounding Tether Multiplier (Stages 2–3):** Native self-custodial digital dollars (**WDK**) and zero-cloud-cost on-device AI (**QVAC**) layered onto a rock-solid messaging core.

> **Explicit Assumptions (No Internal Telemetry):**  
> Grounded on public signals through Dec 2026: ~2.5M estimated Android installs (~600K/30d AppBrain run rate; `1M+` Google Play bracket), `keet-mobile-releases` v4.27.1, `docs.pears.com`, and public Tether/Signal data. Actual Keet DAU/MAU, retention curves, and internal blind-peer spend are treated as undisclosed.

---

## Slide 2 — Why Users Switch: *Competitor Ceilings & Keet's Structural Moat*

**Headline:** Centralised messengers are hitting trust, censorship, and cost walls; P2P rivals lack scale or calling parity.

| Platform | Current Scale | Structural Limitation | Why Keet's P2P Architecture Wins |
| :--- | :--- | :--- | :--- |
| **WhatsApp** | ~3.0B–3.3B MAU | Phone/SIM lock-in; Meta social-graph metadata; media compression; state DNS/IP blocks (e.g. Russia Feb 2026); cannot offer permissionless digital dollars. | **Zero phone-number lock-in**, unblockable DHT routing, **unlimited raw file/video transfer**, and native WDK value compatibility. |
| **Telegram** | 1.0B+ MAU | Standard chats & **all groups are not E2EE by default**; centrally throttled/blocked. | **True default E2EE** across 1:1s, groups, and broadcast rooms with zero central plaintext database. |
| **Signal** | ~70–100M MAU (est.) | Phone-number registration; centrally hosted on AWS (~$50M/yr → **~$500M–$714M/yr** at 1B MAU). | **No central media/relay cloud tax**—peers carry bandwidth while Tether funds thin blind helpers. |
| **Matrix / SimpleX / Session / Briar** | Niche (~1M–115M accts) | Matrix leaks federation metadata; SimpleX/Session lack mature HD group calling; **Briar entered maintenance mode (July 2026)** with no iOS or calls. | **Full cross-platform (iOS, Android, Desktop)** + HD video calling + large rooms + offline Bluetooth mesh. |

**Bottom Line:** P2P is **not** a limitation to apologise for—it is the structural reason Keet avoids central blocks, storage caps, and Meta-style surveillance economics.

---

## Slide 3 — Honest Baseline: *Real Organic Pull, Blocked by a Leaky Mobile Bucket*

**Headline:** Keet already has real organic demand (~600K installs/month), but mobile reliability and onboarding friction leak users before habit forms.

* **What Is Already Working (Evidence):**
  * **~2.5M Android installs** accelerating at **~600K/30 days** (4.5★ App Store / ~4.4–4.5★ Android), with strong rank traction in throttled and cross-border markets (Russia `#51`, Turkey `#85`, Mexico `#97`, UK `#36`, Australia `#32`).
  * Proven P2P scale (rooms reaching thousands to hundreds of thousands of participants), `Bare` worklet isolation (`bare-kit`), Pear v3 `pear-runtime` OTA, and offline BLE mesh (v4.23+).
* **What Blocks Mainstream Retention Today:**
  1. **Mobile Async & Sync Breaks:** Top-voted Google Play feedback highlights multi-day group sync stalls and **"ghost notifications"** (caused when `blind-push` strips >4 KB payloads and wake-to-replicate or `Autobase` stalls fail).
  2. **Onboarding & Discovery Drop-Off:** Leading with a 24-word recovery phrase and cryptographic invite strings creates *"How do I message you?"* churn; multi-device linking still breaks for non-technical users.
  3. **256.7 MB Mobile Footprint:** Nearly **5× heavier** than Telegram (`53.7 MB`) and Signal (`54.6 MB`), excluding Android 8/9 handsets and hurting emerging-market conversion.
  4. **Trust & Telemetry Blind Spots:** v4.24 removed error-reporting forms; closed-source client + undocumented group cryptography repel privacy advocates.

---

## Slide 4 — Our First Wedge: *Who We Win First & Why*

**Headline:** Win **cross-border remote teams, technical creators, and high-trust communities** in high-friction corridors before chasing general consumers.

* **Why This Wedge Switches Immediately (Functional Pull, Not Ideology):**
  1. **Unthrottled Raw Media & Files:** Agencies, developers, field journalists, and creators hit paywalls and compression limits on WhatsApp/Slack—Keet moves multi-GB raw files directly via `Hyperblobs`/`Hyperdrive`.
  2. **VPN-Free Reachability & No SIM Surveillance:** Displaced users and cross-border groups (including cohorts stranded by regional blocks and Briar's exit) need reliable P2P chat and calling without phone numbers.
  3. **Built-In 1-to-N Viral Pull:** One team lead or creator sharing a room or raw media bundle pulls external clients, collaborators, and community members into Keet.
  4. **Natural Desktop + Mobile Pairing:** Knowledge workers run Keet on both laptop and phone—turning their **linked desktop into an always-on personal seeder** that solves mobile offline sync with zero server cost.

* **First-Week Discipline:** Validate wedge telemetry, crash causes, and blind-peer capacity directly with Keet engineering, P2P Core, design, and business before locking multi-quarter bets.

---

## Slide 5 — What We Build First: *Fixing the Floor with Strict Stable vs. Experimental Tiers*

**Headline:** Do not pour acquisition fuel into a leaky bucket—lock a **Core Stable** mobile floor first.

| Tier | Scope (First 90 Days) | User Outcome |
| :--- | :--- | :--- |
| **Core Stable SLA** *(Zero-Regression Gate)* | • **`Autobase` hardening + inline `<4 KB` `blind-push` hydration** (iOS NSE & Android FCM)<br>• **Auto `blind-relay` failover** (adding TCP/443 for UDP-blocked Wi-Fi)<br>• **Sub-60s Zero-Seed Invite & QR Desktop Pairing** (biometric/passkey launch; 24-word backup deferred)<br>• **Stripped, opt-in P2P diagnostics** (replacing v4.24 blind spot) + **APK diet toward `<80 MB`** | Messages buzz and appear in `<5s`; new recipients join and chat in `<60s`; mobile install conversion rises in metered markets. |
| **Experimental** *(Explicitly Badged / Gated)* | • **BLE offline mesh & mega-room broadcast calls**<br>• **Early WDK wallet / in-room payment previews**<br>• **On-demand QVAC voice transcription & model packs** | Rapid innovation continues without destabilising daily 1:1 messaging, small groups, or calls. |

---

## Slide 6 — The 4-Stage Path to 1 Billion Users & Stage Metrics

**Headline:** Four compounding horizons—each earning the distribution and habit loop for the next.

| Stage & Scale Target | Primary Product Engine | Distribution / Viral Loop | North Star & Guardrail Metrics |
| :--- | :--- | :--- | :--- |
| **Stage 1: Win the Wedge**<br>*Today (~2.5M installs) → 15–25M MAU* | **Core Stable Mobile + Sub-60s Onboarding + `<80 MB` APK** | Cross-border file/room invites; censored-market organic pull | • Invite-to-first-message `<60s` conversion<br>• `<5s` wake-to-deliver SLA (`≥99.5%`)<br>• D7 / D30 retention & crash-free rate |
| **Stage 2: Digital Dollar Chat**<br>*25M → 150M MAU* | **Native WDK inside rooms** (USDT/BTC/Lightning + paymaster gas paid in USDT + `@handles`) | Cross-border remittances & SME commerce across Tether's emerging-market footprint | • Room-to-wallet activation %<br>• Payment-assisted invite K-factor<br>• Android notification delivery parity |
| **Stage 3: Free Local AI & Mini-Apps**<br>*150M → 500M MAU* | **QVAC on-device voice transcription & live translation** (`$0` cloud cost) + **Pear P2P Mini-Apps** | Single-player utility magnet (works before all friends switch) + zero-hosting creator rooms | • DAU/MAU stickiness<br>• Weekly QVAC single-player engagement<br>• Active mini-app creators & retention |
| **Stage 4: Global Default & Sovereign Org**<br>*500M → 1B+ MAU* | **Meet-grade 4K P2P calling**, TB file delivery, & **Keet for Organisations** (BYO blind peers) | Prosumer Zoom/Slack replacement + NGO/enterprise/gov sovereignty | • Global MAU & multi-device link rate<br>• Enterprise BYO-blind-peer deployments<br>• Battery parity with WhatsApp |

---

## Slide 7 — Technical Backbone: *Honest Hybrid P2P & Sustainable 1B Economics*

**Headline:** Separate **zero-trust helper availability** from **plaintext custody and heavy media bandwidth**.

* **Two-Plane Architecture (`docs.pears.com`):**
  1. **Direct P2P Data Plane (`Bare` + `Hypercore` + `Autobase` + `Hyperswarm`/`libudx`):** All plaintext, keys, HD video calls, and multi-GB `Hyperblobs` transfers stay directly device-to-device.
  2. **Zero-Trust Blind Availability Plane (`blind-peer`, `blind-relay`, `blind-push-gateway`):** Lightweight always-on helpers bridge mobile sleep and symmetric CGNAT **without decryption keys or social-graph custody**.
* **Preventing a Meta-Scale Storage Bill at 1B Users (Two-Tier Retention):**
  * **Tier 1 (Text & `Autobase` Causal State):** Small encrypted logs cached on default blind peers (`pick: 2`) + users' QR-linked desktops so timelines never stall.
  * **Tier 2 (Photos, Video Messages & Large Files):** Default blind peers act as a **TTL- and size-capped async cache (`--max-storage` + garbage collection)**, while older/larger media resyncs automatically via **`Hypercore` bitfields** whenever peers or linked desktops overlap online—surfaced honestly in the UI.
* **Illustrative Cost Leverage:** Offloading heavy calls and archival media keeps 1B-scale helper costs dramatically below Signal's linear AWS trajectory (`~$0.50–$0.71/MAU/yr`)—easily sustainable inside Tether's ecosystem and reducible to near zero for teams running their own `pear blind-peer start`.

---

## Slide 8 — Top 3 Risks, Concrete Mitigations & Immediate Next Step

**Headline:** Address mobile physics, helper continuity, and trust head-on—no hand-waving.

| Top Risk | Why It Could Derail 1B Scale | Concrete Mitigation |
| :--- | :--- | :--- |
| **1. Mobile Reliability & OS Gatekeepers** | Ghost notifications, Android OEM battery kills, and dependence on Apple APNs / Google FCM for background wakeups. | Inline `<4 KB` push decryption (`blind-push`), `Autobase` self-healing recovery, open/federated `blind-push-gateway`, and LAN/BLE offline messaging fallback. |
| **2. Blind-Peer Cost & Continuity Concentration** | Unlimited media caching breaks unit economics; default operator outages hurt out-of-the-box async delivery. | Two-tier blind-peer TTL + GC (`--max-storage`), QR-linked desktop personal seeders, multi-operator `pick: 2`+ diversity, and zero-lock-in **BYO Blind Peer**. |
| **3. Trust Penalty & Regulatory Scope** | Closed-source client + missing audit alienate security advocates; embedded WDK triggers regional rules (MiCA, GENIUS/USAT). | Publish cryptographic threat-model spec + Tier-1 independent audit + `SECURITY.md`, staged core open-sourcing, opt-in IP-relay toggle, and strict non-custodial geo-aware WDK gating. |

* **Immediate Next Step (Deep Dive → Prototype → Sprints 1–2):** Lock **Problem 1 (Offline Delivery & Notifications)** in the 2-page technical deep dive, prototype **Sub-60s Zero-Seed Onboarding + Honest P2P Delivery**, and execute across Mobile, Desktop, and Core P2P.
