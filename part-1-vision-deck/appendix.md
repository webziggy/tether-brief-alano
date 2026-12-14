---

<div class="eyebrow">Appendix A · Deep Dive Companion (Part 2)</div>

## Two-Tier Blind-Peer Cache, TTL Eviction & Direct Resync Mechanics

<div class="subtitle">Keeping blind peers financially bounded without breaking Autobase causal chat history.</div>

<div class="grid grid-cols-2 gap-4 mt-4">
  <div class="card py-4 px-5">
    <h3>Why Text & Media Cannot Share One Eviction Rule</h3>
    <ul class="text-[13px] leading-relaxed mt-3 space-y-3">
      <li><strong><code>Autobase</code> Causal Logs (Tiny, Must Stay Intact):</strong> Each room merges participants' <code>Hypercore</code> logs into a causal DAG. Deleting middle text blocks before an offline peer syncs stalls linearisation.</li>
      <li><strong><code>Hyperblobs</code> Media (Heavy, Safe to Expire):</strong> Photos, voice notes, and video files are chunked (64 KB blocks) and fetched via sparse replication—evicting old media from hosted blind peers never corrupts chat order.</li>
    </ul>
  </div>
  <div class="card-emerald py-4 px-5">
    <h3>Operational Rules at 1B Scale</h3>
    <ul class="text-[13px] leading-relaxed mt-3 space-y-2.5">
      <li><strong>Hosted Blind Peers (<code>--max-storage</code>):</strong> Pin <code>Autobase</code> text/state longer; apply a rolling TTL + file-size cap on <code>Hyperblobs</code> media with LRU garbage collection.</li>
      <li><strong>Automatic Direct Overlap Resync:</strong> When two peers (or a user's QR-linked desktop) overlap online in <code>Hyperswarm</code>, <code>Hypercore</code> bitfields auto-backfill expired media directly.</li>
      <li><strong>Honest UI Contract:</strong> Surface calm states (<em>"Mirrored for offline pickup"</em> vs. <em>"Waiting for sender or desktop to fetch 400 MB video"</em>).</li>
    </ul>
  </div>
</div>

<div class="footer-note">
  <span>Appendix A (Q&A Reserve)</span>
  <span>Blind-Peer Economics & Resync</span>
</div>

<!--
Speaker Notes (Appendix A):
- Use if Paolo, Christine, or Head of Platform asks how Keet avoids a Meta-scale storage bill at 1B users or what happens when a blind peer hits storage limits.
-->

---

<div class="eyebrow">Appendix B · Calling & Transport Resilience (Q&A Reserve)</div>

## Poor-Network Call Quality: Shared Plumbing & Media Transport Lessons

<div class="subtitle">Solving Problem 1 unlocks Problem 4's wakeup and NAT-relay floor — then media transport closes the gap to Zoom/Meet.</div>

<div class="grid grid-cols-2 gap-4 mt-4">
  <div class="card-sky py-4 px-5">
    <h3>Shared P0 Plumbing (Chat + Calling)</h3>
    <ul class="text-[13px] leading-relaxed mt-3 space-y-2.5">
      <li><strong>Reliable Incoming Ring:</strong> Replace "join-a-room" missed calls with deterministic <code>CallKit</code> / Android <code>ConnectionService</code> wakeups over <code>blind-push-gateway</code>.</li>
      <li><strong>Automatic Relay & TCP/443 Failover:</strong> Eliminate symmetric CGNAT & hotel/corporate UDP blackouts before media negotiation even starts.</li>
      <li><strong>Mobile Audio Routing Hygiene:</strong> Lock Bluetooth/earpiece/silent-mode regressions under the <strong>Core Stable</strong> SLA.</li>
    </ul>
  </div>
  <div class="card py-4 px-5">
    <h3>Degraded-Link Media Resilience (Next Wave)</h3>
    <ul class="text-[13px] leading-relaxed mt-3 space-y-2.5">
      <li><strong>Audio-First & Causal Lip-Sync Priority:</strong> Protect Opus voice continuity above all else under congestion; pause or drop video frames cleanly instead of freezing audio.</li>
      <li><strong>Multi-Lane Simulcast + Perceptual Video Degradation:</strong> Fast client-driven bitrate down-stepping, adaptive jitter buffering / clock-drift micro-resampling, and aggressive chroma/background bandwidth savings on 2G/3G links.</li>
      <li><strong>Skype / BBC Operational Lesson:</strong> Measure packet loss, RTT, and relay hop counts via stripped opt-in telemetry before tuning codec ladders.</li>
    </ul>
  </div>
</div>

<div class="footer-note">
  <span>Appendix B (Q&A Reserve)</span>
  <span>Calling Quality & Transport</span>
</div>

<!--
Speaker Notes (Appendix B):
- Use if asked why we prioritised Offline Delivery (Problem 1) ahead of Poor-Network Calling (Problem 4), or to bridge naturally into hands-on QUIC datagram / simulcast / low-bandwidth codec work.
-->

---

<div class="eyebrow">Appendix C · Binary Diet & Week-1 Discovery (Q&A Reserve)</div>

## Slimming ~239 MB iOS / ~256 MB Sideloads & Week-1 Discovery

<div class="subtitle">Closing the emerging-market conversion gap while validating assumptions directly with Keet teams.</div>

<div class="grid grid-cols-2 gap-4 mt-4">
  <div class="card py-4 px-5">
    <h3>Binary Diet & Older-Android Reach</h3>
    <ul class="text-[13px] leading-relaxed mt-3 space-y-2.5">
      <li><strong>Play Split vs. Full Packages:</strong> Google Play already delivers a ~71 MB compressed device split (4.1★), whereas iOS (~238.6 MB) and standalone/sideloaded APK/XAPK bundles (~256.7 MB for blocked corridors &amp; BLE APK shares) remain heavy alongside an Android 10+ floor.</li>
      <li><strong>Modular Split Strategy:</strong> Move QVAC model weights, language packs, sticker bundles, and optional media codecs out of base installs into on-demand Asset Delivery / <code>Hyperdrive</code> lazy-loading.</li>
      <li><strong>ABI &amp; OS Floor Audit:</strong> Strip unused native <code>.so</code> slices across RN + <code>bare-kit</code> and evaluate Android 8/9 support to unlock metered emerging-market handsets & fast BLE APK sharing.</li>
    </ul>
  </div>
  <div class="card-amber py-4 px-5">
    <h3>First-Week Questions for Engineering & Business</h3>
    <ol class="text-[13px] leading-relaxed mt-3 space-y-2.5">
      <li>What are true D1/D7/D30 retention & push-to-hydrate failure rates behind the ~600K/30d install surge?</li>
      <li>What is the exact byte breakdown across the ~71 MB Play split, ~256.7 MB universal APK, and 238.6 MB IPA?</li>
      <li>What are current blind-peer / blind-push capacity limits, unit costs, and top <code>Autobase</code> crash signatures?</li>
      <li>How does leadership want Keet handles and <code>@tether.me</code> / Tether Wallet identities to converge?</li>
    </ol>
  </div>
</div>

<div class="footer-note">
  <span>Appendix C (Q&A Reserve)</span>
  <span>Binary Diet & Week-1 Discovery</span>
</div>

<!--
Speaker Notes (Appendix C):
- Reinforces the cover-letter commitment: come in with sharp hypotheses, then immediately audit real telemetry and codebase breakdowns with engineering, design, and business before locking multi-quarter commitments.
-->
