# Part 4: First Two 2-Week Sprints

**Requirement:** Lay out the first two 2-week sprints for the Keet product and engineering teams (`Mobile`, `Desktop`, and `Core P2P`): sprint goals, 5–8 tickets per sprint with acceptance criteria, strict separation between `Core Stable` and `Experimental`, and how progress is measured at the end of Sprint 2.

---

## Contents

- **[keet-first-two-sprints.pdf](keet-first-two-sprints.pdf)**: Final formatted **7-page A4** execution plan PDF.
- **[keet-first-two-sprints.md](keet-first-two-sprints.md)**: Markdown source written in UK English at Senior Technical PM altitude.

---

## Key Highlights

- **Way of Working & Ingest Framing:** Assumes 2-week Scrum sprints for Mobile (`React Native / Expo`) and Desktop (`RN / Expo` + Pear), paired with 2-week goals and a lightweight Kanban triage lane for Core P2P (`Bare` / Holepunch). Tickets are framed as collaborative Week-1 planning ingest with provisional T-shirt sizes (`S / M / L`), shared quality ownership (unit tests, contract checks, peer code reviews across every engineer), embedded QA throughout each sprint, and explicit **`[Part 2 & 3]`** vs. **`[Part 1 Vision]`** scope tags separating the offline-delivery spine from broader Stage-1/Experimental work.
- **Privacy-Safe Measurement (`"No Data Collected"`):** Accounts for Keet's zero-tracking Play/App Store disclosures and closed-source client binary by separating measurement across lab/OEM soak rigs, Closed Beta volunteer builds, stateless `blind-peer` / `blind-push-gateway` aggregates, and OS Store Vitals plus an inspectable local `Error Log` export.
- **Sprint 1 (`Weeks 1–2`):** Establishes privacy-safe baselines (`S1-1`), implements helper-initiated `<= 4 KB` `blind-push` packing (`S1-2`) with on-device lock-screen decryption (`S1-3`), fast `blind-relay` failover + text-first sync (`S1-4`), and `<60s` onboarding fixes (`S1-5`), while isolating background-prompt/binary audits (`S1-6`) and helper TTL/mega-room/BLE harnesses (`S1-7`) in `Experimental`.
- **Sprint 2 (`Weeks 3–4`):** Delivers bounded two-tier helper retention with `<2s` mirror failover (`S2-1`), Part 3 Honest Delivery & Media Status UI parity (`S2-2`), real-device OEM battery/network soak gating (`S2-3`), friendly device labels + post-chat backup prompt (`S2-4`), and Modular Binary Diet Phase 1 (`S2-5`), alongside `Experimental` Personal/BYO Helper settings (`S2-6`) and on-demand `QVAC` / testnet `WDK` sandboxes (`S2-7`).
- **Commercial Guardrails & Exit Scorecard:** Covers pre-planning engineering capacity/cost modelling, P2P helper unit economics, and five quantitative End-of-Sprint-2 exit signals tied to explicit non-tracking verification sources.
