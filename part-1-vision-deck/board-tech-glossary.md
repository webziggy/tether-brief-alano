# Board ↔ Technical Glossary (Part 1 Vision Deck Companion)

> **Purpose:** Keep this beside you during your 15-minute live presentation + Q&A. The 8-slide deck deliberately uses plain English suited to a non-technical board audience; this cheat-sheet lets you translate cleanly back and forth to exact Holepunch / Keet primitives whenever Keet PMs, the Head of Platform, the VP of Product, or the CTO probe beneath the surface.

---

## 1. Plain-English Board Term → Holepunch / Keet Technical Equivalent

| On-Slide Board Term | Slides | Exact Technical / Holepunch Stack Term | Why We Simplified for the Board |
| :--- | :--- | :--- | :--- |
| **Helper caches / Locked helper nodes / Thin helper nodes** | 1, 2, 4, 7, 8 | **`blind-peer`** servers (paired with `blind-peering` `pick: 2`), plus stateless **`blind-relay`** and **`blind-push-gateway`** | Avoids sounding like crypto mining nodes; immediately communicates *zero keys ("locked")* and *short-lived availability ("cache")*. |
| **Alerts that show the message / Ghost notifications** | 3, 5, 8 | **`blind-push` (~4 KB inline payload limit)** + iOS Notification Service Extension / Android FCM + wake-to-replicate hydration | Board members recognise empty-screen push bugs immediately without needing to parse APNs/FCM extension lifecycles. |
| **Auto-heal stalled group sync** | 3, 5, 8 | **`Autobase` / `Autobee`** multi-writer causal DAG linearisation fixes + `Hypercore` sparse replication | Captures the user-facing symptom (chats stalling or opening empty) covered in detail in Part 2. |
| **Works on strict Wi-Fi & mobile data** | 5 | Symmetric CGNAT / UDP-blocked network traversal via automatic **`blind-relay`** + TCP/443 failover (`Hyperswarm` / `libudx`) | Focuses on the everyday outcome (corporate/hotel/mobile networks) rather than NAT hole-punching terminology. |
| **No file caps / Raw multi-GB files directly** | 2, 4, 7 | **`Hyperblobs`** (64 KB chunked blobs) + **`Hyperdrive`** sparse peer-to-peer streaming | Communicates the user win over WhatsApp compression and cloud storage paywalls. |
| **Two-tier helper cache (text longer, media TTL)** | 7 | Pin tiny `Autobase` text/state logs longer on `blind-peer`; apply rolling TTL + LRU eviction (`--max-storage`) on heavy `Hyperblobs` media | Makes the financial scaling physics obvious: keep text DAGs intact, never warehouse user videos at 1B scale. |
| **Auto-resync / Linked laptop = free personal backup** | 4, 7 | Multi-device **`Corestore`** sync + **`Hypercore` bitfields** auto-backfilling missing blocks when two peers (or phone + desktop) overlap online in **`Hyperswarm`** | Turns an abstract P2P feature into a tangible user/cost win (paired laptop acts as a longer-online, high-storage private mirror — not 24/7 when asleep). |
| **Bring your own helper / Optional team helper node** | 7, 8 | Self-hosted `blind-peer` (`pear blind-peer start`) or dedicated team/enterprise `blind-peering` groups (`{ key, group }`) | Signals zero vendor lock-in and business continuity without a heavy DevOps pitch. |
| **Freemium personal helper** | 7 | Dedicated consumer-paid pinned **`blind-peer`** (no media TTL expiry; bidirectional outbound seeding + inbound room catch-up mirror for phone-only users, payable via micro-subscription or WDK USDT) | Gives non-crypto/laptop-free consumers an easy iCloud-style upgrade cue while keeping encrypted keys strictly on user devices. |
| **Slim iOS/sideload &amp; on-demand AI packs** | 3, 5, 6 | Modular Asset Delivery + **`Hyperdrive`** lazy-loaded **`QVAC`** model weights, language packs, and native `.so`/ABI trimming (`bare-kit` + RN/Expo) + Android 8/9 floor check | Google Play already serves a `~71 MB` per-device split, whereas iOS (`~238.6 MB`) and standalone sideload `.xapk`/APK files (`~256.7 MB` for blocked regions/BLE shares) remain heavy. |
| **Free AI / Free offline voice notes & translation (`QVAC`)** | 5, 6 | **QVAC (`QuantumVerse Automatic Computer`)** — Tether's own open-source, on-device ("Stable Intelligence") AI SDK running local speech-to-text, translation, and summaries directly on user hardware with zero cloud AI servers | Positions Tether's proprietary local-AI pillar as an everyday non-crypto consumer hook with zero per-query cloud API cost. |
| **Zero-hosting mini-apps** | 6 | **`pear-runtime`** (Pear v3) local-first web/desktop/mobile apps distributed P2P without cloud servers | Highlights the developer/platform moat without explaining Pear v3 packaging history. |
| **Cross-border USDT/BTC payouts & remittances with @handles & no extra fee coins** | 5, 6 | Tether **`WDK`** (Wallet Development Kit) non-custodial integration + **gas token / fee abstraction** (relayers/paymasters let users pay fees in USDT or via Lightning instead of buying separate `ETH`/`TRX` native coins for network "gas") + `@tether.me` handle resolution | Avoids crypto-wallet-first framing and cryptic US crypto "gas" jargon for a general board while keeping the technical hook in Presenter Notes. |
| **Privacy-safe crash/sync metrics** | 3, 5 | Opt-in, identifier-stripped runtime telemetry (replacing removed v4.24 feedback forms; measuring wake latency, NAT punch %, crash signatures) | Directly addresses Keet's blind spot without raising surveillance concerns. |
| **IP-hiding relay toggle** | 8 | Forced relay routing (`blind-relay` / multi-hop / Tor-style transport option) to mask peer IPs in threat-model rooms | Plain-English framing of the classic P2P IP-exposure mitigation. |
| **MAU / Daily-monthly stickiness** | 1, 2, 6 | **Monthly Active Users (`MAU`)** = distinct users active at least once in 30 days (vs. raw cumulative installs); **Daily Active Users (`DAU`) / `MAU`** = daily engagement stickiness ratio | Standard product growth yardstick showing active retention rather than forgotten app downloads. |

---

## 2. Reverse Lookup: Exact Stack Name → Where It Appears

* **`Autobase` / `Autobee` / `Hypercore`:** Slides 3, 5, 7 (Notes) + **Appendix A** + **Part 2 Deep Dive**.
* **`blind-peer` / `blind-peering`:** Slides 1, 2, 7, 8 (Notes) + **Appendix A** + **Part 2 Deep Dive**.
* **`blind-relay` / `libudx` / `Hyperswarm` / `HyperDHT`:** Slides 2, 5, 7, 8 (Notes) + **Appendices A & B**.
* **`blind-push` / `blind-push-gateway`:** Slides 3, 5, 7, 8 (Notes) + **Appendix B** + **Part 2 Deep Dive**.
* **`Hyperblobs` / `Hyperdrive`:** Slides 2, 7 (Notes) + **Appendices A & C**.
* **`Bare` / `bare-kit` / React Native + Expo / `pear-runtime`:** Slides 3, 5, 6, 7 (Notes) + **Appendix C**.
* **`QVAC` & `WDK`:** Slides 5, 6 (Notes) + **Appendix C**.

---

## 3. Slide 6 Growth Path Maths & Sanity-Check Assumptions

> **Important framing note:** Internal Keet DAU/MAU, retention curves, and Tether conversion funnels are private. These targets are **explicit top-down planning bounds** anchored on public benchmarks, ready to be calibrated with Engineering and Business in Week 1.

| Stage | Target Range | How the Numbers Add Up (Public Anchors & Logic) |
| :--- | :--- | :--- |
| **Stage 1: Reliable Wedge** | **`~2.5M → 20M MAU`** | **Starting baseline:** ~2.5M public Android installs (~600K/30d install pace; active MAU today is smaller, unverified). **Getting to 20M:** Fixing mobile push wakeups, `<60s` onboarding, slimming `~239 MB` iOS and `~256 MB` standalone APK packages (beyond the `~71 MB` Play Store split), and supporting Android 8/9 turns blocked-corridor / creator / team installs + 1-to-N room invites into retained MAU — still well below Signal's `~70–100M MAU` privacy-led ceiling. |

> **Binary-Size Reality Check (`71 MB` Play Store vs. `256.7 MB` APK trackers):** If an engineer notes Google Play already downloads **`~71 MB`**, clarify cleanly: Google Play delivers a compressed, device-specific Android App Bundle (`.aab`) split (also showing `4.1★` across `~9K` reviews), whereas third-party APK mirrors (`APKPure` / `APKFab`) report the bundled universal `.xapk`/APK (`~255.5–256.7 MB`) — which *is* what matters for **sideloading in Google-blocked markets and offline Bluetooth APK sharing**, alongside the **`~238.6 MB` iOS App Store binary** and **Android 10+ minimum**.
| **Stage 2: Chat + Payouts** | **`20M → 80M MAU`** | **Arithmetic:** `20M` Stage-1 base + **`~14M–42M` Tether USDT crossover** (converting 10–30% of Tether's `~139M` public on-chain USDT holders, without assuming exchange-custodied accounts switch) + **`~18M–20M` continued organic Stage-1 invite growth** = **`~80M MAU`**. Explicitly keeps Stage 2 realistic and aligned with the amber banner on Slide 6. |
| **Stage 3: Free AI & Mini-Apps** | **`80M → 450M MAU`** | **Why the big inflection happens here (not in Stage 2):** Crossing ~100M breaks past Signal/crypto limits via **everyday non-crypto pulls** — free offline **QVAC** voice-to-text/translation (saving consumers paid AI subscriptions) + zero-hosting **Pear** mini-apps (the WeChat/Telegram ecosystem loop without server bills). Roughly ~45% of Telegram's `~1B` scale. |
| **Stage 4: Global Default** | **`450M → 1B+ MAU`** | **Closing the last gap:** Winning mainstream families and organisations once Meet-grade 4K calling, TB raw file rooms, battery parity with WhatsApp, and "bring your own helper" self-hosted backups make Keet a low-compromise everyday default. |

---

## 4. Quick Framing Line If Asked About Tone
> *"I intentionally kept the main 8 slides in plain English for a board-level strategic conversation, and moved the Holepunch stack mapping — `Autobase`, `Hyperblobs`, `blind-peer`, `blind-push-gateway`, and `bare-kit` — into my speaker notes, reserve appendices, and the Part 2 technical deep dive."*
