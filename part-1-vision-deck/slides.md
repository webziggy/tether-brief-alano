---
theme: default
title: "Keet: From Early Adopters to 1 Billion Users"
colorSchema: dark
highlighter: shiki
drawings:
  persist: false
transition: slide-left
mdc: true
css: unocss
---

<div class="eyebrow">Board Vision Deck · Senior Technical Product Manager, Keet</div>

# Keet: From Early Adopters to 1 Billion Users

<div class="subtitle">Sovereign peer-to-peer communications — compounded by reliable mobile utility, global reach, and local intelligence</div>

<div class="grid grid-cols-3 gap-3 mt-4">
  <div class="card">
    <div class="kpi-num text-emerald-400">~70–100M</div>
    <div class="kpi-label">Privacy-Only Ceiling (Signal Est.)</div>
    <p class="mt-2 text-xs text-slate-300">Privacy alone never crosses 1B. Keet must deliver functional utility centralised apps structurally cannot offer.</p>
  </div>
  <div class="card">
    <div class="kpi-num text-sky-400">400× Gap</div>
    <div class="kpi-label">~2.5M Android Installs → 1B Users</div>
    <p class="mt-2 text-xs text-slate-300">Recent ~600K/30d install momentum leaks on mobile async sync, 256.7 MB binary bloat, and 24-word onboarding friction.</p>
  </div>
  <div class="card">
    <div class="kpi-num text-white">90%–98%</div>
    <div class="kpi-label">Illustrative Infra Cost Advantage</div>
    <p class="mt-2 text-xs text-slate-300">Offloading heavy calls and media to peer devices keeps 1B helper costs far below linear centralised E2EE clouds.</p>
  </div>
</div>

<div class="card-amber mt-5 text-xs">
  <strong class="text-amber-300">Explicit Assumptions (Undisclosed Internal Telemetry):</strong> Internal Keet DAU/MAU, retention curves, and blind-infrastructure spend are not public. Baseline figures derive from public store trackers (~2.5M AppBrain Android installs; <code>1M+</code> Google Play tier), <code>keet-mobile-releases</code> (v4.27.1), <code>docs.pears.com</code>, and published Tether/Signal estimates. First-week priority is validating these directly with Keet engineering, design, and business.
</div>

<div class="footer-note">
  <span>Keet Board Vision · Slide 1 of 8</span>
  <span>Confidential Candidate Submission</span>
</div>

<!--
Speaker Notes (Slide 1 · ~90s):
- Start directly with the board question: how do we get from today to 1B users, and what do we build first?
- Establish credibility through candour: Signal's ~70–100M estimated MAU proves "privacy only" has a ceiling.
- Frame our explicit assumptions upfront — we don't have internal retention or blind-peer cost data yet, and Week 1 starts by validating those with engineering and product peers.
-->

---

<div class="eyebrow">Market & Architecture Differentiation</div>

## Why Users Switch: Competitor Ceilings & Keet's P2P Advantage

<div class="subtitle">P2P is not a limitation to apologise for — it removes central chokepoints, media caps, and surveillance economics.</div>

| Platform | Scale (Public Est.) | Structural Limitation | Why Keet's P2P Model Wins |
| :--- | :--- | :--- | :--- |
| **WhatsApp** | ~3.0B–3.3B MAU | Phone/SIM lock-in; Meta social-graph metadata; media compression; state DNS/IP blocks (e.g. Russia Feb 2026); cannot offer permissionless dollars. | **Zero phone-number lock-in**, unblockable DHT routing, **unlimited raw file/video transfer**, and WDK readiness. |
| **Telegram** | 1.0B+ MAU | Standard chats & **all groups are not E2EE by default**; centrally throttled/blocked. | **True default E2EE** across 1:1s, groups, and broadcast rooms with zero central plaintext database. |
| **Signal** | ~70–100M MAU | Phone-number coupling; AWS server bill (~$50M/yr → **~$500M–$714M/yr** at 1B MAU). | **No central media/relay cloud tax** — user devices carry bandwidth while Tether funds thin blind helpers. |
| **Matrix / SimpleX / Session / Briar** | Niche (~1M–115M accts) | Matrix leaks federation graphs; SimpleX/Session lack mature HD group calling; **Briar entered maintenance mode (July 2026)**, Android-only, no calls. | **Cross-platform (iOS, Android, Desktop)** + HD video calls + mega-rooms + offline Bluetooth mesh. |

<div class="grid grid-cols-3 gap-3 mt-3 text-xs">
  <div class="card-emerald"><strong class="text-emerald-300">Unblockable Reach:</strong> No central server IP/DNS to take down; works without VPNs in throttled corridors.</div>
  <div class="card-emerald"><strong class="text-emerald-300">Unthrottled Media:</strong> <code>Hyperblobs</code> & <code>Hyperdrive</code> stream multi-GB raw files directly with zero cloud caps.</div>
  <div class="card-emerald"><strong class="text-emerald-300">Local-First Resilience:</strong> Offline BLE nearby chat + LAN sync work even when external internet drops.</div>
</div>

<div class="footer-note">
  <span>Keet Board Vision · Slide 2 of 8</span>
  <span>Why Switch & Why P2P Wins</span>
</div>

<!--
Speaker Notes (Slide 2 · ~90s):
- Walk left-to-right on why incumbents have structural ceilings, not just UX bugs.
- Emphasise Telegram's non-E2EE group default and Signal's linear AWS cost curve at 1B scale.
- Note Briar entering maintenance mode in July 2026 leaves mobile/censorship users looking for an active cross-platform P2P home.
-->

---

<div class="eyebrow">Current Product Baseline (Dec 2026)</div>

## Honest Audit: Real Organic Pull, Blocked by a Leaky Mobile Bucket

<div class="subtitle">Keet ships weekly and has proven P2P room scale, yet four mobile friction walls bleed early retention.</div>

<div class="grid grid-cols-2 gap-4 mt-2">
  <div class="card-sky">
    <h3>What Is Working Today</h3>
    <ul class="text-xs mt-2">
      <li><strong>Install Momentum:</strong> ~2.5M Android installs (~600K in trailing 30d); 4.5★ App Store / ~4.4–4.5★ Android; strong rank pull in Russia (#51), Turkey (#85), Mexico (#97), UK (#36), Australia (#32).</li>
      <li><strong>Core P2P Proof:</strong> Large swarms scaling to thousands+ concurrent peers, <code>bare-kit</code> worklet isolation, Pear v3 <code>pear-runtime</code> OTA, and BLE mesh (v4.23+).</li>
      <li><strong>Rapid Table-Stakes Cadence:</strong> Autobee engine upgrade (v4.22), light mode, polls, group admin controls, QVAC local DM translation (v4.18+).</li>
    </ul>
  </div>
  <div class="card">
    <h3 class="text-rose-400">What Leaks Mainstream Users</h3>
    <ul class="text-xs mt-2">
      <li><strong>Ghost Notifications & Sync Stalls:</strong> Top-voted Google Play review (Nov 2026) cites 4-day group sync failure & empty chats on push open — driven by <code>blind-push</code>'s <strong>~4 KB payload cap</strong> + open <code>Autobase</code> freeze edge cases.</li>
      <li><strong>Onboarding & Linking Drop-Off:</strong> 24-word seed friction and opaque invite keys trigger <em>"How do I message you?"</em> churn; QR multi-device linking still stalls.</li>
      <li><strong>256.7 MB Mobile Bloat:</strong> Nearly <strong>5× Telegram (53.7 MB) / Signal (54.6 MB)</strong>; excludes Android 8/9 and metered emerging-market installs.</li>
      <li><strong>Telemetry & Trust Gap:</strong> v4.24 removed error forms; closed-source client + no published full-app audit deter advocates.</li>
    </ul>
  </div>
</div>

<div class="card-amber mt-3 text-xs">
  <strong class="text-amber-300">PM Rule:</strong> Pouring paid or Tether-channel acquisition into a leaky mobile bucket wastes distribution. Fixing async delivery, onboarding, and binary weight comes <em>before</em> growth scaling.
</div>

<div class="footer-note">
  <span>Keet Board Vision · Slide 3 of 8</span>
  <span>Baseline & Retention Bottlenecks</span>
</div>

<!--
Speaker Notes (Slide 3 · ~90s):
- Give credit to the engineering cadence (weekly releases, Autobee migration, bare-kit, Pear v3).
- Be surgical on why ~600K/month downloads aren't compounding into mainstream MAU yet: ghost notifications on mobile wake, 24-word friction, and a 256.7 MB APK.
-->

---

<div class="eyebrow">Stage-1 Market Selection</div>

## First Segment We Win: Cross-Border Builders, Creators & High-Trust Corridors

<div class="subtitle">Win users who feel WhatsApp/Telegram limits acutely today and naturally pull others into rooms.</div>

<div class="grid grid-cols-2 gap-4 mt-2">
  <div class="card-emerald">
    <h3>Why This Wedge Wins First</h3>
    <ul class="text-xs mt-2">
      <li><strong>Immediate Functional Need:</strong> Remote agencies, open-source/crypto builders, journalists, and creators routinely share raw video, design packs, and large archives that hit WhatsApp compression and Slack/Drive paywalls.</li>
      <li><strong>Censorship & SIM-Independence Pull:</strong> Displaced users in throttled regions (plus former Briar/Telegram cohorts) need VPN-free DHT calling and chat without phone numbers.</li>
      <li><strong>Built-In 1-to-N Viral Pull:</strong> Every shared project room or multi-GB file drop pulls external clients, partners, and community members into Keet.</li>
    </ul>
  </div>
  <div class="card">
    <h3>The Hidden Architectural Bonus</h3>
    <p class="text-xs mt-2 text-slate-200">Unlike casual consumers who only install on one budget Android phone, cross-border knowledge workers and creators use <strong>Desktop + Mobile together</strong>.</p>
    <div class="card-sky mt-3 text-xs">
      <strong class="text-sky-300">Linked Desktop = Free Always-On Seeder:</strong><br/>
      Pairing a user's laptop/desktop via QR gives their mobile app an encrypted personal mirror — solving offline media sync and reducing reliance on hosted blind peers.
    </div>
    <p class="text-xs mt-3 text-slate-400"><strong>Week-1 Discovery Gate:</strong> Validate exact D1/D7 retention, crash causes, and blind-peer load with Keet engineering, design, and business before locking multi-quarter bets.</p>
  </div>
</div>

<div class="footer-note">
  <span>Keet Board Vision · Slide 4 of 8</span>
  <span>Stage-1 Wedge & Viral Pull</span>
</div>

<!--
Speaker Notes (Slide 4 · ~90s):
- Explain why we avoid "everyone everywhere" on Day 1: pick a wedge where raw file transfer + VPN-free reachability solve real pain immediately.
- Highlight the desktop+mobile pairing advantage: it solves mobile P2P physics cleanly for early cohorts.
-->

---

<div class="eyebrow">What We Build First (First 90 Days)</div>

## Lock a "Core Stable" Mobile Floor Before Scaling Acquisition

<div class="subtitle">Strict separation between non-negotiable Stable reliability and clearly badged Experimental innovation.</div>

<div class="grid grid-cols-2 gap-4 mt-2">
  <div class="card-emerald">
    <div class="flex items-center justify-between mb-2">
      <h3 class="!mb-0 text-emerald-300">Core Stable SLA</h3>
      <span class="badge badge-stable">Zero-Regression Gate</span>
    </div>
    <ul class="text-xs">
      <li><strong>Reliable Wakeups & Sync:</strong> Harden <code>Autobase</code> liveness + inline decrypt <code>&lt;4 KB</code> text inside iOS NSE / Android FCM handlers so notifications never open an empty chat.</li>
      <li><strong>Auto Relay Failover:</strong> Seamless UDP → <code>blind-relay</code> + TCP/443 fallback on corporate/hotel Wi-Fi.</li>
      <li><strong>Sub-60s Zero-Seed Onboarding:</strong> Silent local key creation + passkey/biometric entry + web invite preview; defer 24-word backup until desktop link or wallet opt-in.</li>
      <li><strong>Opt-In Stripped Diagnostics & Binary Diet:</strong> Privacy-safe P2P telemetry (closing v4.24 blind spot) + split assets to drive APK toward <code>&lt;80 MB</code>.</li>
    </ul>
  </div>
  <div class="card-amber">
    <div class="flex items-center justify-between mb-2">
      <h3 class="!mb-0 text-amber-300">Experimental Tier</h3>
      <span class="badge badge-exp">Opt-In / Badged</span>
    </div>
    <ul class="text-xs">
      <li><strong>BLE Offline Mesh & Mega-Room Broadcast Calls:</strong> Rapid iteration without jeopardising 1:1 / small-group messaging or call stability.</li>
      <li><strong>In-Chat WDK Payment Previews:</strong> Early USDT/BTC/Lightning test flows gated away from core chat regressions and regional compliance boundaries.</li>
      <li><strong>On-Demand QVAC Voice & Model Packs:</strong> Downloadable offline transcription/translation packs lazy-loaded via <code>Hyperdrive</code> so core APK stays lean.</li>
    </ul>
    <div class="mt-3 p-2 rounded bg-slate-900/70 text-xs text-slate-300">
      <strong>Engineering Ownership Mirror:</strong> Executed cleanly across <strong>Mobile (RN/Expo + <code>bare-kit</code>)</strong>, <strong>Desktop (<code>pear-runtime</code>)</strong>, and <strong>P2P Core</strong>.
    </div>
  </div>
</div>

<div class="footer-note">
  <span>Keet Board Vision · Slide 5 of 8</span>
  <span>Immediate Execution Priorities</span>
</div>

<!--
Speaker Notes (Slide 5 · ~90s):
- Echo directly what I committed in my cover letter: Stable vs. Experimental separation.
- Make it concrete: Core Stable owns wakeup delivery, relay failover, sub-60s invite, stripped diagnostics, and APK size; Experimental holds BLE mesh, mega-rooms, WDK, and QVAC packs.
-->

---

<div class="eyebrow">Compounding Growth Strategy</div>

## Four-Stage Path from Wedge to 1 Billion Users (+ Stage Metrics)

<div class="subtitle !mb-2">Each horizon compounds an unfair advantage WhatsApp and Telegram cannot legally or economically copy.</div>

<table class="compact-table">
  <thead>
    <tr>
      <th style="width: 19%">Stage &amp; Target</th>
      <th style="width: 30%">Product Unlock</th>
      <th style="width: 24%">Distribution Engine</th>
      <th style="width: 27%">Stage-Gate Metrics</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>1. Reliable Wedge</strong><br/><em>~2.5M → 15–25M MAU</em></td>
      <td>Core Stable mobile sync/push, <code>&lt;80 MB</code> APK, sub-60s invite, QR desktop seeding</td>
      <td>Cross-border file/room invites; censored-region organic demand</td>
      <td>• Invite-to-first-msg <code>&lt;60s</code> %<br/>• Wake-to-deliver <code>&lt;5s</code> (<code>≥99.5%</code>)<br/>• D7/D30 retention &amp; crash-free %</td>
    </tr>
    <tr>
      <td><strong>2. Digital Dollar Chat</strong><br/><em>25M → 150M MAU</em></td>
      <td>Native non-custodial <strong>WDK</strong> (USDT/BTC/Lightning, gas paid in USDT, <code>@handles</code>)</td>
      <td>Emerging-market remittances &amp; SME commerce via Tether's USDT footprint</td>
      <td>• Room-to-wallet activation %<br/>• Payment-assisted K-factor<br/>• Android notification parity</td>
    </tr>
    <tr>
      <td><strong>3. Local AI &amp; Mini-Apps</strong><br/><em>150M → 500M MAU</em></td>
      <td>Free offline <strong>QVAC</strong> voice transcription &amp; translation (<code>$0</code> cloud) + <strong>Pear Mini-Apps</strong></td>
      <td>Single-player AI utility habit + zero-hosting creator rooms</td>
      <td>• DAU/MAU stickiness<br/>• Weekly QVAC single-player use<br/>• Active mini-app creators</td>
    </tr>
    <tr>
      <td><strong>4. Global Default &amp; Org</strong><br/><em>500M → 1B+ MAU</em></td>
      <td>Meet-grade 4K P2P calls, TB file delivery, <strong>Keet for Organisations</strong> (BYO blind peers)</td>
      <td>Prosumer Zoom/Slack replacement + NGO/enterprise sovereignty</td>
      <td>• Global MAU &amp; multi-device %<br/>• BYO-blind-peer org deploys<br/>• Battery parity vs. WhatsApp</td>
    </tr>
  </tbody>
</table>

<div class="card-sky mt-2.5 text-xs !py-2">
  <strong class="text-sky-300">Discipline Check:</strong> Even 10–30% conversion of Tether's ~139.1M on-chain USDT holders yields ~14M–42M users. Crossing 150M → 1B requires Stage 3's <strong>non-crypto single-player utility</strong> (free offline AI + zero-hosting mini-apps) and Stage 4's prosumer calling/file parity.
</div>

<div class="footer-note">
  <span>Keet Board Vision · Slide 6 of 8</span>
  <span>Growth Path &amp; Stage Metrics</span>
</div>

<!--
Speaker Notes (Slide 6 · ~100s):
- Show why Keet does NOT get to 1B on crypto alone: USDT unlocks Stage 2 (25M–150M), then free local QVAC AI + zero-hosting Pear Mini-Apps break into non-crypto mainstream in Stage 3.
- Point out clear stage-gate metrics at every step so the board sees accountability, not hand-waving.
-->

---

<div class="eyebrow">Technical Backbone & Economics</div>

## Honest Hybrid P2P: Zero-Trust Helpers + Sustainable 1B Storage

<div class="subtitle">Never pretend mobile allows zero infrastructure — separate dumb encrypted availability from plaintext custody and media cost.</div>

<div class="grid grid-cols-2 gap-4 mt-2">
  <div class="card">
    <h3>Two-Plane Architecture (<code>docs.pears.com</code>)</h3>
    <ul class="text-xs mt-2">
      <li><strong>Direct P2P Data Plane:</strong> Plaintext, keys, HD voice/video, and multi-GB <code>Hyperblobs</code> stay device-to-device (<code>Bare</code> + <code>Autobase</code> + <code>Hyperswarm</code>/<code>libudx</code>).</li>
      <li><strong>Zero-Trust Blind Availability Plane:</strong> <code>blind-peer</code>, <code>blind-relay</code>, and <code>blind-push-gateway</code> bridge mobile sleep & CGNAT with <strong>zero decryption keys</strong> and zero social-graph DB.</li>
    </ul>
    <div class="card-sky mt-2 text-xs">
      <strong>Illustrative 1B Cost Edge:</strong> Offloading video calls & archival media keeps helper spend ~90%–98% below Signal's linear AWS curve (~$0.50–$0.71/MAU/yr) — easily fundable within Tether's P&amp;L.
    </div>
  </div>
  <div class="card-emerald">
    <h3>Two-Tier Blind-Peer Retention (No Meta Storage Bill)</h3>
    <ul class="text-xs mt-2">
      <li><strong>Tier 1 — Hot Text & <code>Autobase</code> Causal State:</strong> Lightweight encrypted logs mirrored on default blind peers (<code>pick: 2</code>) + QR-linked desktops so chat timelines never stall.</li>
      <li><strong>Tier 2 — Bounded Media Cache (TTL + GC):</strong> Photos & video messages use explicit size caps and TTL eviction (<code>--max-storage</code>) on Keet-hosted blind peers.</li>
      <li><strong>Automatic Direct Resync:</strong> Once TTL expires, <code>Hypercore</code> bitfields auto-sync missing chunks whenever peers or linked desktops overlap online — shown honestly in UI.</li>
      <li><strong>Zero Lock-In:</strong> Teams & NGOs can plug in self-hosted nodes via <code>pear blind-peer start</code>.</li>
    </ul>
  </div>
</div>

<div class="footer-note">
  <span>Keet Board Vision · Slide 7 of 8</span>
  <span>Hybrid P2P & Unit Economics</span>
</div>

<!--
Speaker Notes (Slide 7 · ~95s):
- Directly address the infrastructure reality: mobile needs blind peers, relays, and push wakeups.
- Highlight the two-tier blind-peer TTL + GC + direct Hypercore bitfield resync insight: it stops Keet from inheriting a multi-billion-dollar cloud video archive bill at 1B users.
-->

---

<div class="eyebrow">Risk Register & Immediate Execution</div>

## Top 3 Risks, Concrete Mitigations & What Happens Next

<div class="subtitle">Confronting mobile OS gatekeepers, helper continuity, and the closed-source trust penalty head-on.</div>

| Biggest Risk | Failure Mode if Unaddressed | Concrete Mitigation |
| :--- | :--- | :--- |
| **1. Mobile OS Sleep & Push Gatekeepers** | Ghost notifications, OEM Android battery kills, and centralised Apple APNs / Google FCM choke points break daily reliability. | Inline `<4 KB` push decryption (`blind-push`), `Autobase` self-healing recovery, open/federated `blind-push-gateway`, plus LAN/BLE offline fallback. |
| **2. Blind-Peer Cost & Continuity Concentration** | Unbounded media storage explodes costs at 1B scale; single-operator blind-peer outages degrade async delivery. | Two-tier media TTL + GC (`--max-storage`), QR-linked desktop seeders, multi-operator `pick: 2`+ diversity, and zero-lock-in **BYO Blind Peer**. |
| **3. Trust Penalty & Regulatory Scope** | Closed-source client & missing independent audit repel advocates; in-chat WDK triggers MiCA / GENIUS compliance risk. | Publish threat-model whitepaper, Tier-1 audit + `SECURITY.md`, opt-in IP-relay toggle, staged core open-sourcing, and strict non-custodial geo-aware WDK gating. |

<div class="card-emerald mt-3 text-xs">
  <strong class="text-emerald-300">Connected Execution Package (Parts 2–4):</strong>
  <strong>Part 2</strong> locks Problem 1 (Offline Delivery &amp; Wakeups) · <strong>Part 3</strong> prototypes Sub-60s Onboarding + Honest P2P States · <strong>Part 4</strong> splits Sprints 1–2 across Mobile, Desktop &amp; Core P2P.
</div>

<div class="footer-note">
  <span>Keet Board Vision · Slide 8 of 8</span>
  <span>Risks, Mitigations & Execution</span>
</div>

<!--
Speaker Notes (Slide 8 · ~90s):
- Close crisply on governance and execution: we don't ignore Apple/Google push dependency, blind-peer continuity, or closed-source skepticism.
- Transition smoothly into Part 2 (Technical Deep Dive on Offline Delivery & Notifications) and invite board/panel Q&A (with Appendix slides ready if probed on TTL math, poor-network calling/QUIC resilience, or APK diet).
-->
