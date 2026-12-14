# Offline Delivery & Mobile Alerts

**Part 2: Technical Deep Dive · Alan Ogilvie (`alan.ogilvie@gmail.com`)** · **Reference:** `docs.pears.com`, `github.com/holepunchto`

> **Explicit Assumptions:** Because Keet's mobile app is closed-source and internal metrics are private, runtime behaviour is inferred from `docs.pears.com`, public Holepunch repos (`blind-peer`, `blind-push`), live Keet v4.27.2 testing, and public user feedback — to verify with Engineering in Week 1.

## 1. Focus: Problem 1 — Offline Delivery & Notifications

This deep dive focuses strictly on **reliable offline delivery and mobile notifications**, Keet's highest-leverage retention fix today (*"ghost notifications"* and blank chats on wake-up are top Play Store complaints). Solving this first also builds the base for the other three areas: **Multi-device sync** shares the same history engine, **1,000+ group rooms** already run on desktop and follow reliable 1:1 mobile habits, and **Poor-network calls** rely on Problem 1's wakeups and relays before tuning audio priority, QUIC datagram transport, and ultra-low-bandwidth perceptual video codecs (recently explored in private GitHub prototypes).

## 2. Why This Is Hard Without Central Servers (And the Skype Lesson)

Centralised apps keep a permanent inbox on company servers holding your messages until your phone wakes. **When I was at Skype**, mobile battery sleep and strict carrier networks broke our old P2P network — pushing presence and asynchronous messaging (including Video Messaging, which I owned) onto Microsoft and Skype servers (plus Azure Storage). That shift triggered serious backlash: centralising data meant Microsoft could access it and had to scan shared photos and videos for legal and compliance reasons. Keet avoids central plaintext, creating three hard physics constraints:

1. **Phones sleep within seconds:** iOS and Android freeze background sockets almost immediately to save battery — and Keet itself leaves Android's *Running in background* off by default for the same reason.
2. **Hard 4 KB push ceiling vs. slow wakeups:** Both Apple (APNs) and Google (FCM) enforce a hard **4 KB (4,096-byte)** limit on remote push payloads (5 KB for VoIP). If a helper sends only a blind wake nudge and the app times out punching through mobile firewalls or queues heavy media ahead of text, the user taps into an empty chat.
3. **Permanent media storage breaks 1B economics:** Keet seems to rely on always-on helper nodes (`blind-peer`) caching encrypted blobs with zero keys. Keeping everyone's videos there forever would rebuild a Meta-sized server bill at 1 billion users.

## 3. Relevant `docs.pears.com` Stack & Delivery Flow

```mermaid
flowchart LR
    S["Sender App<br/>(Phone or Desktop)"] -->|"Encrypted chat & media"| BP["Helper Node (Zero Keys)<br/>Holds encrypted cache"]
    BP -->|"Helper initiates push<br/>(<= 4 KB encrypted)"| PG["Push Relay →<br/>Apple / Google"]
    PG -->|"Small: decrypt on device<br/>Large: wake background sync"| R["Recipient Phone<br/>(App Closed)"]
    S -.->|"When both devices overlap online later: backfill older media directly"| R
```

* **App & Background Peer Engine (`React Native / Expo`, `Bare`):** Shared mobile/desktop UI talking to an isolated peer engine that handles OS sleep, resume, and wake-up events.
* **Shared Encrypted History & Media (`Corestore`, `Autobase`, `Hyperblobs`):** Keeps multi-writer chat order intact without central servers and splits photos/videos into small chunks fetched on demand.
* **Locked Helpers, Relays & Push (`blind-peer`, `blind-relay`, `blind-push`, `blind-push-gateway`):** Zero-key helpers cache rooms temporarily and initiate encrypted pushes (`blind-push`); relays cross strict mobile firewalls; push gateways hand Apple/Google opaque packets without seeing plaintext or friend lists.

## 4. Options Considered & Working With Engineering

| Option | Approach | Verdict & Reasoning |
| :--- | :--- | :--- |
| **A. Direct Peer Only** | No helper nodes or push gateways; both peers must overlap online. | **Rejected:** Zero server cost, fails everyday messaging whenever phones lock. |
| **B. Central Cloud Inbox** | Always-on server storing full message and media queues per account. | **Rejected:** Easy alerts, restores scanning/metadata exposure & ~$500M+/yr cost. |
| **C. Hybrid Locked Helpers + Smart Push** | Replaceable zero-key helpers (`<= 4 KB` push) + fast relay + **two-tier cache** + peer resync. | **Chosen:** Avoids 24/7 phone battery drain while preserving zero-key privacy, low cost, and reliable alerts. |

**Working with Engineering in Week 1:** Rather than prescribing protocol changes upfront, I'd sit with Mobile, Desktop, and P2P Core leads to baseline push drop-offs, relay ratios, and wake crashes — locking shared **Core Stable** targets (such as `<5s` wake-to-read sync and fewer blank taps) separately from **Experimental** work.

## 5. Product Decision: End-to-End Experience & Accepted Trade-offs

* **1. Helper initiates push; phone decrypts short text locally (`<= 4 KB`):** While your phone sleeps, your `blind-peer` watches the room and triggers `blind-push-gateway` → Apple/Google with an encrypted `blind-push` packet. If a short message fits inside Apple/Google's 4 KB ceiling, iOS/Android's notification extension lets Keet decrypt it **with your local key before displaying the banner**, so you read immediately. Bigger updates send only a tiny cryptographic proof that silently wakes background sync.
* **2. Fast tap-to-read hydration (`Text first, fast relay`):** When waking up or tapped, fail over immediately to encrypted `blind-relay` on strict mobile networks instead of stalling on UDP timeouts, and pull tiny `Autobase` text blocks **ahead of** heavy `Hyperblobs` media so opening an alert rarely reveals a blank chat.
* **3. Two-tier helper cache & honest states:** Pin light text longer on helper nodes while applying a multi-day TTL and size cap on photos/videos. Sending shows *"Held by encrypted helper"*; expired media shows *"Waiting for sender or friend online to fetch video"* and backfills on overlap — with an optional 24/7 **Personal Helper**.
* **4. Battery-safe background & silent-drop checks:** Keep continuous swarming off by default so idle phones keep good battery life, prompting *Running in background* only for big queues or repeated missed wakes — backed by opt-in stripped delivery metrics beyond today's manual Error Log.

**Accepted Trade-offs:** (1) *Push & helper continuity:* Apple/Google see coarse push timing and availability uses helper uptime, mitigated by local decryption plus swappable/self-hostable helpers & gateways; (2) *Expiring media:* older media waits for peer overlap after the pickup window — unless cached by a micro-paid **Personal Helper** — protecting **~90%+ lower server costs**; (3) *OEM battery savers:* strict Android power limits can delay silent wakes, eased by lock-screen `<4 KB` decryption and contextual prompts.
