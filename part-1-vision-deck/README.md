# Part 1 — Keet Board Vision Deck

**Requirement:** Board presentation answering *"How does Keet get from where it is today to 1 billion users, and what are we building first?"* (**max 8 slides**).

---

## Contents

- **[keet-board-vision-deck.pdf](keet-board-vision-deck.pdf)** — Clean **8-slide** Board submission PDF (`16:9` dark theme, plain-English executive narrative).
- **[slides.md](slides.md)** — Slidev source for the 8 core slides with speaker/presenter notes and click build cues.
- **[keet-board-vision-presenter.pdf](keet-board-vision-presenter.pdf)** — **11-slide** live Q&A edition combining Slides 1–8 with 3 technical reserve appendices (`Appendix A: Two-Tier Blind-Peer TTL Mechanics`, `Appendix B: Poor-Network Call Quality & Media Transport`, `Appendix C: Binary Diet & Week-1 Discovery`).
- **[appendix.md](appendix.md)** & **[presenter.md](presenter.md)** — Slidev sources for the Q&A reserve slides.
- **[board-tech-glossary.md](board-tech-glossary.md)** — Board plain-English to Holepunch/Keet technical lookup table plus Slide 6 MAU maths reconciliation.

---

## Running & Exporting Locally

```bash
npm install
npm run dev            # Interactive presentation + presenter view
npm run export         # Re-exports keet-board-vision-deck.pdf (8 pages)
npm run export:presenter # Re-exports keet-board-vision-presenter.pdf (11 pages)
```
