---
theme: default
title: "Keet: From Early Adopters to 1 Billion Users"
colorSchema: dark
highlighter: shiki
drawings:
  persist: false
transition: fade-out
mdc: true
css: unocss
---

<div class="eyebrow">Board Vision · Senior Technical Product Manager, Keet</div>

<h1 class="!text-[1.72rem] !leading-[1.18] !mb-2.5">Privacy gets you to ~100 million users.<br />Everyday usefulness gets you to 1 billion.</h1>

<div class="subtitle mb-5">How Keet turns peer-to-peer from a niche privacy pitch into an unblockable, lower-cost messaging default</div>

<div class="grid grid-cols-3 gap-4 mt-4">
  <div v-click="1" class="card py-4 px-4">
    <div class="kpi-num text-emerald-400">~70–100M</div>
    <div class="kpi-label">Privacy-Only Ceiling (Signal Est.)</div>
    <p class="mt-2.5 mb-0 text-[13px] leading-relaxed text-slate-300">Most people will not learn a seventh chat app just for encryption. Keet needs clear everyday utility.</p>
  </div>
  <div v-click="2" class="card py-4 px-4">
    <div class="kpi-num text-sky-400">~2.5M → 1B</div>
    <div class="kpi-label">Android Installs Today (~600K/mo)</div>
    <p class="mt-2.5 mb-0 text-[13px] leading-relaxed text-slate-300">Organic demand is rising fast, but mobile reliability, setup friction, and app size still leak new users.</p>
  </div>
  <div v-click="3" class="card py-4 px-4">
    <div class="kpi-num text-white">~90%+ Lower</div>
    <div class="kpi-label">Server Cost vs. Cloud Messengers</div>
    <p class="mt-2.5 mb-0 text-[13px] leading-relaxed text-slate-300">Calls and large files go straight between user devices — avoiding a huge central cloud bill at scale.</p>
  </div>
</div>

<div v-click="4" class="card-amber mt-5 py-3 px-4 text-xs leading-relaxed">
  <strong class="text-amber-300">Explicit Assumptions:</strong> Internal Keet active-user counts, retention, and helper-server costs are not public. Figures here use public app-store trackers (~2.5M Android installs, <code>1M+</code> Play bracket), Keet v4.27.2 live testing &amp; release notes, <code>docs.pears.com</code>, and public Signal/Tether figures — to validate with Keet teams in Week 1.
</div>

<div class="footer-note">
  <span>Slide 1 of 8</span>
  <span>alan.ogilvie@gmail.com</span>
</div>

<!--
PRESENTER NOTES (Slide 1 · ~75s):
- Thesis: Signal (~70–100M MAU) proves privacy alone hits a ceiling. Reaching 1B needs everyday usefulness + mobile reliability.
- Cost edge & caveat (~90%+ lower): Calls & direct/laptop transfers skip central servers; `helper-server` caches (= Holepunch `blind-peer` / `blind-relay` / `blind-push-gateway`) expire heavy media via TTL (Slide 7) so mobile sleep/CGNAT doesn't rebuild a Meta-sized storage bill.
- Counting users without tracking: App/Play Store active installs, aggregate push tokens, DHT/helper traffic, and OTA checks — Slide 5 adds opt-in stripped crash/sync metrics.
- Explicit assumptions: External baselines only; verify internal DAU/MAU and infra bills in Week 1.
-->

---

<div class="eyebrow">Why People Switch</div>

## WhatsApp and Telegram are hitting trust, block, and cost walls

<div class="subtitle">Peer-to-peer is not a compromise — it gives Keet three things centralised apps cannot match.</div>

<table>
  <thead>
    <tr>
      <th class="text-left">App</th>
      <th class="text-left">Public Scale</th>
      <th class="text-left">Where They Fall Short</th>
      <th class="text-left">Why Keet Wins</th>
    </tr>
  </thead>
  <tbody>
    <tr v-click="1">
      <td><strong>WhatsApp</strong></td>
      <td>~3B+ MAU</td>
      <td>Tied to your phone number; Meta metadata; compresses video/files; blocked in countries like Russia; can't offer open digital dollars.</td>
      <td><strong>No phone number needed</strong>, harder to block, <strong>full-quality files</strong>, ready for digital cash.</td>
    </tr>
    <tr v-click="2">
      <td><strong>Telegram</strong></td>
      <td>1B+ MAU</td>
      <td>Normal chats &amp; <strong>all groups are not end-to-end encrypted</strong> by default; centrally throttled or blocked.</td>
      <td><strong>Private by default</strong> in DMs and groups — no central chat history to inspect or leak.</td>
    </tr>
    <tr v-click="3">
      <td><strong>Signal</strong></td>
      <td>~70–100M MAU</td>
      <td>Phone-number sign-up; central AWS bill (~$50M/yr today → <strong>$500M+/yr</strong> at 1B users).</td>
      <td><strong>Peers carry video &amp; big files</strong> directly — Tether only funds thin helper nodes.</td>
    </tr>
    <tr v-click="4">
      <td><strong>Other P2P / Privacy Apps</strong></td>
      <td>Niche (~1M–115M)</td>
      <td>Leak server graphs (Matrix), lack mature group video (SimpleX/Session), or stalled (<strong>Briar</strong> entered maintenance mode July 2026).</td>
      <td><strong>Phone + Desktop + HD calls</strong> + huge rooms + offline Bluetooth chat.</td>
    </tr>
  </tbody>
</table>

<div v-click="5" class="grid grid-cols-3 gap-3.5 mt-5 text-xs leading-relaxed">
  <div class="card-emerald py-3 px-4"><strong class="text-emerald-300">1. Harder to block:</strong> No central website or server IP for governments to switch off.</div>
  <div class="card-emerald py-3 px-4"><strong class="text-emerald-300">2. No file caps:</strong> Send raw multi-GB videos and archives straight device-to-device.</div>
  <div class="card-emerald py-3 px-4"><strong class="text-emerald-300">3. Built to stay free:</strong> No ads or data harvesting needed to pay for central media storage.</div>
</div>

<div class="footer-note">
  <span>Slide 2 of 8</span>
  <span>Why Users Switch &amp; P2P Edge</span>
</div>

<!--
PRESENTER NOTES (Slide 2 · ~90s):
- Keep this punchy and non-technical for the board: why would anyone move off WhatsApp or Telegram?
- Highlight three simple truths: (1) Telegram groups aren't E2EE by default; (2) WhatsApp/Telegram get blocked by states (e.g., Russia Feb–Apr 2026) and WhatsApp compresses everything while locking you to a SIM; (3) Signal's central server bill (~$0.50–$0.71/MAU/yr) doesn't scale cleanly to 1B without donations or ads.
- Note Briar entering maintenance mode in July 2026 leaves Android/protest users looking for a cross-platform P2P home.
- Technical receipts if asked: "Thin helper nodes" = Holepunch blind-peer servers (encrypted cache helpers with zero keys), plus blind-relay & blind-push-gateway. Hyperblobs/Hyperdrive stream multi-GB files directly via sparse replication; HyperDHT/Hyperswarm route without fixed server IPs.
-->

---

<div class="eyebrow">Where We Stand Today</div>

## Downloads are growing, but mobile friction leaks users fast

<div class="subtitle">Keet ships fast and handles massive rooms — yet everyday phone reliability still breaks user trust.</div>

<div class="grid grid-cols-2 gap-4 mt-3">
  <div v-click="1" class="card-sky py-3 px-4">
    <h3>What Is Already Working</h3>
    <ul class="text-[12.5px] leading-snug mt-2 space-y-2">
      <li><strong>Real pull:</strong> ~2.5M Android installs (~600K in the last 30 days; 4.1★ Play Store / 4.5★ App Store) — growing in Russia, Turkey, Mexico, and the UK.</li>
      <li><strong>Proven scale:</strong> Public rooms already handle thousands of concurrent users without central media servers.</li>
      <li><strong>Strong pace:</strong> Weekly releases adding seedless signup, Bluetooth chat, light mode, and local translation.</li>
    </ul>
  </div>
  <div v-click="2" class="card py-3 px-4">
    <h3 class="text-rose-400">What Loses Mainstream Users</h3>
    <ul class="text-[12.5px] leading-snug mt-2 space-y-1.5">
      <li><strong>"Ghost notifications":</strong> Phone buzzes, chat opens empty because the waking phone failed to sync (top Play Store complaint).</li>
      <li><strong>Cold-start friction:</strong> Mandatory-digit <code>@handles</code> stall signup; first rooms hang on <em>"Loading..."</em> instead of effortless invites.</li>
      <li><strong>Heavy iOS &amp; sideload size:</strong> ~239 MB iOS &amp; ~256 MB full APK (vs. ~71 MB Play split), plus an Android 10+ floor.</li>
      <li><strong>Hidden safety &amp; trust gaps:</strong> Closed-source client deters advocates; key backups &amp; background sync sit buried in Settings.</li>
    </ul>
  </div>
</div>

<div v-click="3" class="card-amber mt-3 py-2.5 px-4 text-[12.5px] leading-snug">
  <strong class="text-amber-300">Rule #1:</strong> Fix mobile alerts, 60-second setup, and app size <em>before</em> spending effort driving mass-market downloads.
</div>

<div class="footer-note">
  <span>Slide 3 of 8</span>
  <span>Honest Baseline Audit</span>
</div>

<!--
PRESENTER NOTES (Slide 3 · ~90s):
- Praise the team first: weekly shipments, v4.27.2 already removed the upfront 24-word wall (keys generate silently on-device), added `Error Log` on Profile, Autobee upgrade (v4.22), bare-kit isolation, Pear v3 pear-runtime OTA, BLE offline chat.
- Explain what *still* breaks mainstream onboarding from live v4.27.2 testing: `@handle` requires a digit (spinning on "Reserving username..."), joining `Keet News` sat at `0 member · Loading messages...` -> `Taking longer than expected` (~12s), `Running in background` defaults OFF in Settings, and encrypted recovery backup nudges sit buried in Privacy & Security instead of firing after first chat.
- Top Play Store complaint (Nov 21, 2026; 219 helpful votes): 4 days of ghost notifications and broken group sync. Technical receipts: `blind-push` strips inline payloads above ~4 KB, forcing wake-to-replicate over CGNAT, while automated runtime health telemetry is still missing beyond manual Error Log.
- Also note binary footprint accurately: Google Play already delivers a ~71 MB compressed device split (4.1★ across ~9K reviews), whereas iOS (~238.6 MB) and standalone/sideloaded `.xapk`/APK packages (~256.7 MB — used in blocked countries and offline BLE APK sharing) remain heavy, alongside an Android 10+ OS minimum.
-->

---

<div class="eyebrow">Who We Win First</div>

## Start with cross-border teams, creators, and users hit by app blocks

<div class="subtitle">Focus first on people who feel WhatsApp and Telegram limits painfully today — and pull others in with them.</div>

<div class="grid grid-cols-2 gap-4 mt-4">
  <div v-click="1" class="card-emerald py-4 px-5 flex flex-col justify-between">
    <div>
      <h3>Why This Group Switches Now</h3>
      <ul class="text-[13px] leading-relaxed mt-3 space-y-3">
        <li><strong>Send huge raw files free:</strong> Remote teams, agencies, and creators move large videos and project packs without compression or cloud paywalls.</li>
        <li><strong>Works without a phone number or VPN:</strong> Keeps people connected in throttled corridors where centralised apps fail.</li>
        <li><strong>Built-in 1-to-N spread:</strong> Sharing one room or multi-GB deliverable pulls clients and collaborators onto Keet.</li>
      </ul>
    </div>
    <div class="mt-4 pt-3 border-t border-emerald-500/20 text-xs text-emerald-300/90">
      Result: organic user pull without paid ad spend.
    </div>
  </div>
  <div v-click="2" class="card py-4 px-5 flex flex-col justify-between">
    <div>
      <h3>Built-In Technical Bonus</h3>
      <p class="text-[13px] leading-relaxed mt-2.5 text-slate-200">Unlike casual users with one budget phone, this group naturally uses <strong>a laptop alongside their phone</strong>.</p>
      <div v-click="3" class="card-sky mt-4 py-3 px-4 text-[13px] leading-relaxed">
        <strong class="text-sky-300">Linked Laptop = Free Personal Backup</strong><br/>
        Pairing a laptop by QR gives their phone a longer-online (not 24/7) private mirror — catching most offline media sync with zero server cost.
      </div>
    </div>
    <p class="text-xs leading-relaxed mt-4 mb-0 text-slate-400"><strong>Week-1 Discovery:</strong> Verify real retention, crash patterns, and helper load with Keet engineers and business leads before locking multi-quarter bets.</p>
  </div>
</div>

<div class="footer-note">
  <span>Slide 4 of 8</span>
  <span>Stage-1 Wedge</span>
</div>

<!--
PRESENTER NOTES (Slide 4 · ~90s):
- Avoid pitching "everyone everywhere on Day 1." Pick a sharp beachhead where Keet's P2P strengths are an immediate practical win.
- Emphasise the desktop+mobile pairing bonus (tested live on Android + Mac in v4.27.2 — QR linking works, though linked devices currently show raw hashes like `4w95q84m...` instead of friendly names like `MacBook Pro`): laptops sit open on Wi-Fi for hours acting as longer-online (not 24/7) high-storage seeders — while multi-day helper TTLs and group peer overlap cover closed-lid downtime.
- Reiterate the collaborative Week-1 commitment from the cover letter: investigate directly with engineering, design, marketing, and business first.
-->

---

<div class="eyebrow">What We Build First (First 90 Days)</div>

## Protect everyday chat as "Stable"; ring-fence new bets as "Experimental"

<div class="subtitle">Never break 1:1 messaging or calls while shipping bold features at speed.</div>

<div class="grid grid-cols-2 gap-4 mt-4">
  <div v-click="1" class="card-emerald py-4 px-5">
    <div class="flex items-center justify-between mb-3">
      <h3 class="!mb-0 text-emerald-300">Core Stable (Must Never Break)</h3>
      <span class="badge badge-stable">Zero-Regression Bar</span>
    </div>
    <ul class="text-[12.5px] leading-relaxed space-y-2">
      <li><strong>Alerts that show the message:</strong> Deliver short texts inside the wakeup alert itself and auto-heal stalled group sync.</li>
      <li><strong>Works on strict Wi-Fi &amp; mobile data:</strong> Automatic encrypted relay fallback when firewalls block direct connections.</li>
      <li><strong>Fast first join &amp; prompted backup:</strong> Drop digit rules on <code>@handles</code>, cut room-load stalls, and prompt 1-tap backup after first chat.</li>
      <li><strong>Slim iOS/sideload &amp; health checks:</strong> Trim ~239–256 MB iOS/offline packs via on-demand loading, support older Androids, and add privacy-safe health metrics.</li>
    </ul>
  </div>
  <div v-click="2" class="card-amber py-4 px-5 flex flex-col justify-between">
    <div>
      <div class="flex items-center justify-between mb-3">
        <h3 class="!mb-0 text-amber-300">Experimental (Badged &amp; Opt-In)</h3>
        <span class="badge badge-exp">Safe Sandbox</span>
      </div>
      <ul class="text-[12.5px] leading-relaxed space-y-2">
        <li><strong>Offline Bluetooth chat &amp; mega-rooms:</strong> Rapidly test local mesh and 1,000+ viewer broadcasts without risking daily chats.</li>
        <li><strong>Early digital-dollar payments:</strong> Pilot in-chat USDT/Bitcoin transfers inside safe regional and UX guardrails.</li>
        <li><strong>On-demand local AI packs:</strong> Stream offline voice-to-text and translation packs only when a user wants them.</li>
      </ul>
    </div>
    <div class="mt-4 p-3 rounded bg-slate-900/70 text-xs leading-relaxed text-slate-300">
      <strong>Clean Team Split:</strong> Mirrors Keet's real teams — <strong>Mobile</strong> (React Native/Expo), <strong>Desktop</strong>, and <strong>Core P2P</strong>.
    </div>
  </div>
</div>

<div class="footer-note">
  <span>Slide 5 of 8</span>
  <span>First 90 Days &amp; Quality Tiers</span>
</div>

<!--
PRESENTER NOTES (Slide 5 · ~90s):
- Plain-English translation of our P0/P1 priorities and Stable vs. Experimental commitment.
- Technical receipts if asked: Core Stable covers multi-writer sync freeze fixes, inline <4 KB decryption inside iOS Notification Service Extension / Android FCM handlers, automatic TCP/443 blind-relay failover, smart adaptive background mode (rather than hiding `Running in background` OFF in Settings), stripped opt-in runtime telemetry beyond manual `Error Log`, `@handle`/cold-join polish, modular on-demand packs to slim iOS (~239 MB) and standalone APK (~256 MB) builds beyond the ~71 MB Play split, and Android 8/9 support.
- Note how splitting work across Mobile (RN/Expo + bare-kit), Desktop (pear-runtime), and P2P Core aligns cleanly with Tether's actual org chart.
-->

---

<div class="eyebrow">Growth Path &amp; Metrics</div>

## Four stages from today's wedge to 1 billion users

<div class="subtitle">Each stage earns the next — moving from early-adopter utility to digital dollars, free AI, and global default.</div>

<div class="grid grid-cols-11 gap-1.5 items-stretch mt-4">
  <div v-click="1" class="col-span-2 card-sky py-3.5 px-3 flex flex-col justify-between">
    <div>
      <div class="text-xs font-bold text-sky-300">STAGE 1</div>
      <div class="text-sm font-extrabold text-white mt-0.5">Reliable Wedge</div>
      <div class="text-xs text-emerald-300 font-semibold mt-0.5">~2.5M → 20M MAU</div>
      <p class="text-[11.5px] leading-relaxed text-slate-300 mt-2.5">Fix mobile alerts, 60s invite, slim iOS/sideload, laptop pairing.</p>
    </div>
    <div class="mt-3 pt-2.5 border-t border-slate-700/60 text-[10.5px] leading-snug text-slate-300">
      <strong>Track:</strong> &lt;60s join %, &lt;5s alert delivery %, D7/D30 retention
    </div>
  </div>
  <div v-click="2" class="stage-arrow">→</div>
  <div v-click="2" class="col-span-2 card py-3.5 px-3 flex flex-col justify-between">
    <div>
      <div class="text-xs font-bold text-sky-300">STAGE 2</div>
      <div class="text-sm font-extrabold text-white mt-0.5">Chat + Payouts</div>
      <div class="text-xs text-emerald-300 font-semibold mt-0.5">20M → 80M MAU</div>
      <p class="text-[11.5px] leading-relaxed text-slate-300 mt-2.5">Cross-border USDT/BTC payouts &amp; remittances with @handles &amp; no extra fee coins.</p>
    </div>
    <div class="mt-3 pt-2.5 border-t border-slate-700/60 text-[10.5px] leading-snug text-slate-300">
      <strong>Track:</strong> Wallet activation %, payment invites, Android alert parity
    </div>
  </div>
  <div v-click="3" class="stage-arrow">→</div>
  <div v-click="3" class="col-span-2 card py-3.5 px-3 flex flex-col justify-between">
    <div>
      <div class="text-xs font-bold text-sky-300">STAGE 3</div>
      <div class="text-sm font-extrabold text-white mt-0.5">Free AI &amp; Mini-Apps</div>
      <div class="text-xs text-emerald-300 font-semibold mt-0.5">80M → 450M MAU</div>
      <p class="text-[11.5px] leading-relaxed text-slate-300 mt-2.5">Free offline voice notes &amp; translation + zero-hosting mini-apps.</p>
    </div>
    <div class="mt-3 pt-2.5 border-t border-slate-700/60 text-[10.5px] leading-snug text-slate-300">
      <strong>Track:</strong> Daily/monthly stickiness, weekly AI use, mini-app creators
    </div>
  </div>
  <div v-click="4" class="stage-arrow">→</div>
  <div v-click="4" class="col-span-2 card-emerald py-3.5 px-3 flex flex-col justify-between">
    <div>
      <div class="text-xs font-bold text-emerald-300">STAGE 4</div>
      <div class="text-sm font-extrabold text-white mt-0.5">Global Default</div>
      <div class="text-xs text-emerald-300 font-semibold mt-0.5">450M → 1B+ MAU</div>
      <p class="text-[11.5px] leading-relaxed text-slate-300 mt-2.5">Meet-grade 4K calls, TB file rooms, self-hosted team backups.</p>
    </div>
    <div class="mt-3 pt-2.5 border-t border-emerald-700/50 text-[10.5px] leading-snug text-slate-200">
      <strong>Track:</strong> Global MAU, org backups, battery parity vs. WhatsApp
    </div>
  </div>
</div>

<div v-click="5" class="card-amber mt-4 py-3 px-4 text-xs leading-relaxed">
  <strong class="text-amber-300">Why Stage 3 Matters Most:</strong> Even converting 10–30% of Tether's ~139M on-chain USDT holders reaches ~14M–42M users. Reaching 1B requires <strong>everyday non-crypto pulls</strong> — free private AI that works offline, plus mini-apps with zero server bills.
</div>

<div class="footer-note">
  <span>Slide 6 of 8</span>
  <span>Growth Path &amp; Metrics</span>
</div>

<!--
PRESENTER NOTES (Slide 6 · ~100s):
- MAU = Monthly Active Users (distinct active users in a 30-day window, not forgotten downloads).
- QVAC (Stage 3 "Free AI"): Stands for **QuantumVerse Automatic Computer** — Tether's own open-source, on-device private AI platform (runs voice-to-text & translation directly on the user's phone/laptop with zero cloud API bills or privacy leaks).
- Mini-apps (Stage 3): Lightweight tools (bill-splitters, bookings, polls, creator shops) running *inside* Keet rooms like Telegram/WeChat Mini Apps — except distributed P2P via `pear-runtime`/`Hyperdrive` with zero cloud hosting bills or app-store gatekeepers.
- Walk left-to-right across the four horizons so the board sees realistic compounding, not a magic hockey stick.
- Stage-2 maths (`20M -> 80M`): `20M` Stage-1 wedge base + `~14M–42M` from converting 10–30% of Tether's ~139M on-chain USDT holders + ongoing 1-to-N organic spread = `~80M MAU` (reconciles directly with the amber callout; Stage 3's non-crypto AI & mini-apps do the heavy lifting from `80M -> 450M`).
- Terminology note ("no extra fee coins" in Stage 2): Means **no separate gas token / gas abstraction** — normally blockchains force senders to hold a second native coin (`ETH`, `TRX`) just for transaction fees; Tether **WDK** handles gas/fee abstraction (deducting fees in USDT or via sponsored relayers/Lightning) so users only ever touch USDT/BTC.
-->

---

<div class="eyebrow">How It Scales</div>

## Keep media off central servers; use small, expiring "helper caches" only when phones sleep

<div class="subtitle">Honest P2P physics: separate dumb, locked availability helpers from plaintext custody and heavy storage costs.</div>

<div v-click="1" class="card mt-3 mb-4 py-4 px-4">
  <div class="grid grid-cols-11 gap-2 items-center text-center">
    <div class="col-span-3 rounded-lg border border-sky-400/70 bg-[#162238] p-3">
      <div class="text-[13px] font-bold text-sky-300">Your Phone &amp; Laptop</div>
      <div class="text-xs text-slate-200 mt-1.5">Holds keys &amp; full chat history</div>
      <div class="text-[11px] text-slate-400 mt-1">Laptop acts as free personal backup</div>
    </div>
    <div class="col-span-1 flex flex-col items-center justify-center px-1">
      <div class="text-[10px] font-bold text-emerald-300 leading-tight">Direct P2P</div>
      <div class="text-base font-bold text-emerald-400 leading-none my-0.5">&#8644;</div>
      <div class="text-[9px] text-slate-400 leading-tight">Calls &amp; resync</div>
    </div>
    <div class="col-span-3 rounded-lg border border-emerald-400/70 bg-[#162238] p-3">
      <div class="text-[13px] font-bold text-emerald-300">Friend's Devices</div>
      <div class="text-xs text-slate-200 mt-1.5">Syncs missing media directly</div>
      <div class="text-[11px] text-slate-400 mt-1">Zero central cloud bandwidth</div>
    </div>
    <div v-click="2" class="col-span-1 flex flex-col items-center justify-center px-1">
      <div class="text-[10px] font-bold text-amber-300 leading-tight">Asleep?</div>
      <div class="text-sm font-bold text-amber-400 leading-none my-0.5">&dash;&rarr;</div>
      <div class="text-[9px] text-slate-400 leading-tight">Blind cache</div>
    </div>
    <div v-click="2" class="col-span-3 rounded-lg border border-amber-400/70 bg-[#1f1a14] p-3 text-left">
      <div class="text-[13px] font-bold text-amber-300 text-center">Locked Helper Nodes</div>
      <ul class="text-[11px] text-slate-200 mt-1.5 space-y-0.5 list-disc pl-4 mb-0">
        <li>Zero keys (blind cache)</li>
        <li>Text held longer; media TTL</li>
        <li>Freemium personal / team node</li>
      </ul>
    </div>
  </div>
</div>

<div class="grid grid-cols-3 gap-4 text-[12.5px] leading-relaxed">
  <div v-click="3" class="card py-3.5 px-4"><strong>1. No central media archive:</strong> Live video calls and multi-GB files go directly peer-to-peer — zero cloud storage tax.</div>
  <div v-click="4" class="card py-3.5 px-4"><strong>2. Two-tier helper cache:</strong> Helpers keep recent encrypted texts longer, while photos/videos expire cleanly after a short pickup window.</div>
  <div v-click="5" class="card py-3.5 px-4"><strong>3. Auto-resync &amp; freemium upside:</strong> Expired media re-syncs when peers overlap — or phone-only users add a micro-paid <strong>Personal Helper</strong> (zero lock-in).</div>
</div>

<div class="footer-note">
  <span>Slide 7 of 8</span>
  <span>Sustainable 1B Economics</span>
</div>

<!--
PRESENTER NOTES (Slide 7 · ~95s):
- Terminology note: "Helper caches" / "Locked Helper Nodes" = Holepunch `blind-peer` servers (`blind-peer` + `blind-relay` + `blind-push-gateway`).
- Two-tier rule: Text DAGs stay intact on helpers longer (kilobytes); heavy `Hyperblobs` media uses rolling TTLs + `--max-storage` GC. `Hypercore` bitfields backfill expired files when peers or paired laptops overlap online.
- Freemium upside ("Personal Helper"): Phone-only consumers with no laptop can micro-pay (~$1–2/mo or USDT via WDK) for a pinned **Personal Blind Peer** (`blind-peering` `{ key, group }`, zero decryption keys) that works both ways: (1) keeps serving your files while your phone is off, and (2) stays online in your rooms to pre-cache friends' messages/media ready for you when you reconnect. Core 1:1 text alerts stay 100% free.
- Technical receipts if asked: Direct = Bare + Autobase + Hyperswarm/libudx + Hyperblobs; Blind = `blind-peer` (`pick: 2`), `blind-relay`, `blind-push-gateway`; teams can self-host `pear blind-peer start`.
-->

---

<div class="eyebrow">Risks &amp; Execution</div>

## Top 3 risks to 1 billion users — and how we handle each one

<div class="subtitle">Clear mitigations for mobile OS gatekeepers, helper continuity, and the open-source trust gap.</div>

<div class="grid grid-cols-3 gap-4 mt-4">
  <div v-click="1" class="card py-4 px-4 flex flex-col justify-between">
    <div>
      <div class="text-xs font-bold text-rose-400">RISK 1 · MOBILE PHYSICS</div>
      <h3 class="!text-white mt-1.5">Phones kill background apps</h3>
      <p class="text-[12.5px] leading-relaxed text-slate-300 mt-1.5">Android OEM battery savers and Apple/Google push rules cause missed alerts and empty-chat wakes.</p>
    </div>
    <div class="mt-3 pt-3 border-t border-slate-700/60 text-xs leading-relaxed text-emerald-300">
      <strong>Mitigation:</strong> Pack short text inside wakeup alerts, fix group-sync stalls, keep push gateways open/replaceable, and keep Bluetooth offline fallback.
    </div>
  </div>
  <div v-click="2" class="card py-4 px-4 flex flex-col justify-between">
    <div>
      <div class="text-xs font-bold text-amber-400">RISK 2 · COST &amp; CONTINUITY</div>
      <h3 class="!text-white mt-1.5">Helper storage &amp; outages</h3>
      <p class="text-[12.5px] leading-relaxed text-slate-300 mt-1.5">Caching everyone's video forever blows up costs; relying on one operator creates a single point of failure.</p>
    </div>
    <div class="mt-3 pt-3 border-t border-slate-700/60 text-xs leading-relaxed text-emerald-300">
      <strong>Mitigation:</strong> Expiring media cache (TTL + cleanup), paired-laptop backups, diverse helper providers, and "bring your own helper" for teams.
    </div>
  </div>
  <div v-click="3" class="card py-4 px-4 flex flex-col justify-between">
    <div>
      <div class="text-xs font-bold text-sky-400">RISK 3 · TRUST &amp; RULES</div>
      <h3 class="!text-white mt-1.5">Closed code &amp; payment law</h3>
      <p class="text-[12.5px] leading-relaxed text-slate-300 mt-1.5">Closed-source client &amp; no public audit deter privacy advocates; adding digital dollars brings regional compliance rules.</p>
    </div>
    <div class="mt-3 pt-3 border-t border-slate-700/60 text-xs leading-relaxed text-emerald-300">
      <strong>Mitigation:</strong> Publish security spec + independent audit, open-source the core in stages, add an IP-hiding relay toggle, and geo-fence optional payments.
    </div>
  </div>
</div>

<div v-click="4" class="card-emerald mt-4 py-3 px-4 text-xs leading-relaxed">
  <strong class="text-emerald-300">Board Summary:</strong> Fix mobile alerts, 60-second setup, and app size first — win cross-border creators &amp; teams, keep media off central servers, and layer payouts, free local AI, and mini-apps to scale Keet to 1 billion users.
</div>

<div class="footer-note">
  <span>Slide 8 of 8</span>
  <span>Risks &amp; Mitigations</span>
</div>

<!--
PRESENTER NOTES (Slide 8 · ~90s):
- Close cleanly on the three concrete risks rather than pretending P2P is magic.
- Note Risk 2 ties directly to business continuity: Keet separates data custody (always on user devices) from replaceable availability helpers — unlike WhatsApp/Slack where a server outage kills access to everything.
- IP-hiding relay toggle (Risk 3): Direct `Hyperswarm` connections normally expose peer IPs. Opt-in toggle (especially in large public/untrusted rooms) forces traffic through encrypted `blind-relay` (`relayThrough`) hops so strangers only see the relay's IP, while keeping fast zero-relay direct P2P as default for trusted contacts.
- Q&A note on enterprise/sovereign helpers & compliance: Even if an enterprise or government runs its own blind peers, the node stays mathematically blind (zero decryption keys; never add dual-key node inspection, which turns blind caches into honeypots). Regulated compliance/FOIA archiving belongs explicitly at the room edge (a visibly badged Records/Archive peer or MDM on issued devices), reinforcing why staged open-sourcing of the client matters so users know no hidden escrow exists.
- Invite Q&A and keep Appendix A–C ready in presenter mode if probed on two-tier TTL mechanics, poor-network calling/QUIC lessons, or slimming iOS/sideload packages and expanding older-Android reach.
-->
