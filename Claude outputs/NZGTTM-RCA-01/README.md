# NZGTTM-RCA-01: Reviewing a Risk-Based TMP for RCAs

Built 30 Nov 2026 in the live course format (same structure, styles, Next-button gate, sequence lock, narration sync, SCORM/localStorage progress, knowledge checks, rotating final and completion page as TTM-TSL-01), in the repo at `public/courses/nzgttm-rca-01/`.

**Status: on sale – $85 + GST, Stripe price `price_1UhHUy0flJvw3UeNeL17May1` (30 Nov 2026).** Step 5 · Reviewing TMPs in the RCA / TAO tab (its "Coming soon" entry removed), static store card after TTM-TSL-01, line in `Courses.txt`.

**Length:** about 50 minutes. 19 narrated slides, four knowledge checks (4, 5, 4 and 5 questions) and a 12-question final.

## Structure

- Module 1 – The RCA's Role Under the NZGTTM (slides 1–5) → `quiz1.html`
- Module 2 – Processing the Request: The Review (slides 6–10) → `quiz2.html`
- Module 3 – Regulatory Approval Without Approving the Design (slides 11–14) → `quiz3.html`
- Module 4 – Red Flags and Feedback That Improves the Next TMP (slides 15–19) → `quiz4.html`
- `final.html`: 22-question bank (5–6 per module). Each attempt draws 12, at least 3 per module, answers shuffled. 80% = 10/12 to pass.
- `complete.html` writes to `submissions` with courseId `nzgttm-rca-01` and code `NZGTTM-RCA-01`.

Interactive slides: 3 (three duties, tabs), 5 ("Whose call is it?", 5 scenarios), 7 (areas to scan), 8 (the three TMP forms, tabs), 9 (eight review questions), 11 (what you authorise), 12 (directive or consultative?), 14 (RFI-to-veto ladder), 15 (ten red flags), 16 (worked review: kerb replacement outside a school, 7 extracts), 17 (pick the better feedback, 3 pairs), 18 (re-review and records).

## Sources

- **NZGTTM Part 2** (NZTA, CC BY 4.0): organisational responsibilities and TAO veto (p.24), "if you create the risk, you manage the risk" (p.21), planning workflow and levels of planning (p.25), lowest total risk and hierarchy of controls (pp.32–33), TMDs and the end of road levels (pp.35–36), TMP contents and the risk register recording reviewer feedback (pp.38–39), risk review (p.40), network access coordination and regulatory approval (pp.41–43).
- **NZTA** NZGTTM FAQ (RCA/contractor 3Cs; contracting PCBU mediates disputes) and sector webinar 1 (RCA can remove regulatory approval).
- **Auckland Transport CAR Processing Guidelines v1.0 (Aug 2025)**: peer-review steps, independent risk areas, eight comprehensive review questions, directive vs consultative feedback, conditions not to direct risk management, draft risk appetite (adapted on slide 10, labelled as one RCA's example).
- **Ashburton DC NZGTTM operational flowchart v1.4** (RCA should not approve the design or detail; RFI) and **QLDC NZGTTM TMP and risk review checklist** (red-flag wording).
- Land Transport Rule: Setting of Speed Limits 2024 (s.7, clause 7.2(2)), Traffic Control Devices Rule 2004, Local Government Act 1974 Sch 10 cl 11, Railways Act 2005 s.75.

## Narration

**Recorded (Joseph, 30 Nov 2026): all 19 slides (slides 15 and 10 sent separately the same day).** Converted from .m4a to MP3 (mono, 96 kbps, loudness-normalised to -16 LUFS) and saved as `audio/m{module}/{slide}.mp3`. Each animated point has `data-cue-sec` set from the recording (speech recogniser aligned to the script; each point appears where the phrase that introduces it starts). If a slide is re-recorded, its timings need regenerating.


## To confirm (Joseph)

- The worked review on slide 16 (kerb replacement outside a school) and the "better feedback" pairs on slide 17: check the reviewer's calls match how you want RCAs taught.
- Slide 10 uses AT's draft risk appetite as an example. Swap in another RCA's (or a Sela default) if preferred.

## Deploy

Push + `firebase deploy --only hosting`, then `node scripts/sync-courses.js` so Firestore gets the course (that sync also pushes every other pending change in `courses-import.json`). Then buy or grant once and run through to the certificate panel.

## Tested

Playwright at 390 px against the built files: sequence lock bounces a forward jump to slide 1; Next gate locks and unlocks on the reading timer with no audio; every hotspot, tab, step card and choice widget works; all four checks fail on wrong answers and pass on correct ones; final draws 12 with ≥3 per module and passes; completion page reports ready and runs the submissions path; menu shows 100%. With the recordings: Next stays locked until the narration ends, and points appear on cue. No JS errors. All pages pass an HTML tag-balance check and `node --check` on every script.
