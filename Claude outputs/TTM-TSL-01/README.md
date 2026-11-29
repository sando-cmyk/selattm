# TTM-TSL-01: Temporary Speed Limits in TTM

Built 30 Nov 2026 in the live course format, in the repo at `public/courses/ttm-tsl-01/` (same structure, styles, Next-button gate, sequence lock, SCORM/localStorage progress, knowledge checks, rotating final and completion page as TTM-FB-01 and NZGTTM-VRU-01). Status: **on sale – $55 + GST, Stripe price `price_1UhFx60flJvw3UeNVhNpbVNX` (30 Nov 2026).**

**Length:** about 30 minutes. 18 narrated slides (~1 min each), four knowledge checks (4, 5, 5 and 4 questions) and a 12-question final.

## Structure

- Module 1 – The Legal Framework (slides 1–5) → `quiz1.html`
- Module 2 – Choosing the Right Speed (slides 6–10) → `quiz2.html`
- Module 3 – Signs, Timing and Removal (slides 11–14) → `quiz3.html`
- Module 4 – On Site: Install, Record, Monitor (slides 15–18) → `quiz4.html`
- `final.html`: 21-question bank (5–6 per module). Each attempt draws 12, at least 3 per module, answers shuffled. 80% = 10/12 to pass.
- `complete.html` writes to `submissions` with courseId `ttm-tsl-01` and code `TTM-TSL-01`.

Interactive slides: 4 (four TSL triggers, tap cards), 6 (“Is this TSL lawful?” checker), 10 (“Pick the speed”, 5 scenarios), 15 (pre-start checks), 18 (“Spot the problems” audit).

## Sources

- **Land Transport Rule: Setting of Speed Limits 2024** (signed copy in `NZGTTM\Rules`). In force 30 Oct 2024. The Setting of Speed Limits Amendment 2024 (in force 15 Jan 2025) only adds road classes to the speed-limit reversals; it does not change Section 7, so the folder copy is current for this course. Clauses used: 1.4, 2.1(5), 2.4, 2.10–2.11, 4.2, 4.3, 7.1–7.9, 8.1–8.2, 9.1.
- **NZGTTM** (Waka Kotahi, CC BY 4.0): approver of TSLs, TSL record of implementation (critical for Police prosecution), monitoring compliance, human-activity (30/50/70) and environment-based speed selection, sign visibility table, 30 km/h lane capacity (1,500 vph).
- **NZTA Speed management guide: Road to Zero edition – additional technical information** (in `NZGTTM\Specs`): Table 1, recommended maximum intervals between speed limit signs (60 km/h 2.0 km, 70 2.4, 80 2.7, 90 3.0), used on slide 11. Written for permanent/seasonal limits under the 2022 Rule; the course presents it as a ceiling, not a spacing to aim for.
- **NZGTTM basis-of-dimensions guidance note**: operating speed vs speed limit; frequency of TSL signs as a measure to reduce operating speed.

## Narration

Scripts are in `TTM-TSL-01-narration-scripts.txt` (next to this README) and are already each slide's transcript.

**Recorded (Joseph, 30 Nov 2026): all 18 slides.** Converted from .m4a to MP3 (mono, 96 kbps, loudness-normalised to -16 LUFS) and saved as `audio/m{module}/{slide}.mp3`. Slides 12, 16 and 18 were re-sent the same day, and slide 11 was re-recorded to cover the NZTA sign-interval table after the first zip had duplicates of 15 and 17 in their place. Each animated point has `data-cue-sec` set from the recording: a speech recogniser was matched to the script and each point appears where the phrase that introduces it starts. If a slide is re-recorded, its timings need regenerating.

No welcome video – slide 1 uses an animated banner.

## Known gaps / to confirm (Joseph)

- **Record of implementation:** slide 16 lists sensible minimum fields; swap in the actual RCA/Sela form if there is one.
- **Pick the speed (slide 10):** answers follow the NZGTTM targets. Check card 3 (barrier, 70–80 km/h) matches how you’d want it taught.
- **NZGTTM still cites the 2022 Rule** – the course tells learners to quote the 2024 Rule.
- Price: `"price": 55` (NZD + GST) is a placeholder – confirm with Craig.

## Where everything is (repo)

- Course: `public/courses/ttm-tsl-01/` (manifest `status: active`, price $55, Stripe `price_1UhFx60flJvw3UeNVhNpbVNX`).
- Catalog: `courses-import.json`, `public/data/courses.json`, `public/courses/Courses.txt`, `public/js/course-map.js`, store outline in `public/js/course-summaries.js`.
- Store: static card in `store.html`; in the TMP Planners and RCA / TAO tabs as Recommended and in Frontline as an option. Replaces the old "coming soon" NZGTTM-TSL-01 card.
- This README and the narration scripts: `Claude outputs/TTM-TSL-01/`.

## Deploy (Craig)

1. `git add -A` (or the paths in the commit message), `git commit -F .git-commit-msg-tsl.txt`, `git push`, `firebase deploy --only hosting`.
2. `node scripts/sync-courses.js` so Firestore has the course (this also pushes any other pending catalog changes).
3. Buy or grant once and run through to confirm the result reaches the admin certificate panel.
