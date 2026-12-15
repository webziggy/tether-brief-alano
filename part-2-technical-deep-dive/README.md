# Part 2 — Technical Deep Dive: Offline Delivery & Mobile Alerts

**Requirement:** Pick **one** of the four technical challenges using `docs.pears.com` and public Holepunch material, explain why it is hard in a serverless P2P architecture, map relevant stack components, evaluate options, and state the product decision + accepted trade-offs (**max 2 pages**).

---

## Contents

- **[keet-technical-deep-dive.pdf](keet-technical-deep-dive.pdf)** — Final **2-page A4** submission PDF (including Mermaid delivery flow diagram).
- **[keet-technical-deep-dive.md](keet-technical-deep-dive.md)** — Markdown source written in UK English at Senior Technical PM altitude.

---

## Selected Problem & Thesis

- **Chosen Problem:** **#1 — Reliable message delivery and notifications when the recipient's device is offline or the app is closed.**
- **Core Product Decision:** Use zero-key `blind-peer` helpers to trigger encrypted `blind-push` notifications via `blind-push-gateway` → Apple APNs / Google FCM (`4,096-byte` hard limit). Short messages (`<= 4 KB`) decrypt locally on-device before the OS banner displays; larger updates wake silent sync with immediate encrypted `blind-relay` failover and **text-first `Autobase` hydration** ahead of bounded-TTL `Hyperblobs` media, leaving continuous Android background swarming OFF by default to protect battery life.
