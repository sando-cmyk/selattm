# NZGTTM-SA-02 Long-Term and Unattended Site Assurance

Built 26 Dec 2026 at `public/courses/nzgttm-sa-02/` in the same live format as NZGTTM-INV-01 and NZGTTM-SC-01
(Next gate, sequence lock, narration sync, rotating final, `complete.html` -> `submissions`).

- Audience: assessors, STMSs, planners, and client and RCA staff with long-term or unattended sites. NZGTTM-SA-01 is recommended first, not enforced.
- 25 slides / 6 modules, about 75 minutes (estimate; time it with a few people). Knowledge checks of 5 each; final draws 20 of 36 (at least 3 per module, 16/20 to pass).
- Interactive: G checks with nobody there, name the state, TSL tabs, 12-month date calculator, L1-L6, match the problem, two find-the-faults scenes,
  spot the gaps in the log, no work to stop, the on-call phone call, removal checks, worked example.
- Sources: NZGTTM Part 2 (pp.44-51: inspections, inactive worksites, records, removal); NZGTTM supplementary note "Quality, assurance and control"
  v1.1 (G checks pp.12-13, A3 pp.20-24); Land Transport Rule: Setting of Speed Limits 2024 s.7; REG TTM quarterly reporting guidance 2024 (site states);
  HSWA 2015 s.34 and the 2026 Amendment Act; SELA-RPT-2026-006.
- Classroom version: SELA-TRN-2026-006 to 010 (Craig's `NZGTTM` folder). The online course has the same written scenarios and records exercise, except S3 (slide 25 works through the classroom S3).
- Written assessment (added 27 Dec 2026): `written.html` opens after the final -> Firestore `written_assessments` -> marked in admin.html > Written Assessments
  (`public/js/admin-written.js`) -> unlocks `complete.html`. Five parts, all to be achieved, one resubmission of the parts not achieved. The assessor can void
  a submission to allow another. Email to the assessor: function `notifyOnWrittenAssessment`.
- FIRST TIME ONLY: after deploying, open admin.html > Written Assessments > Load marking guide, and choose `marking-guide-nzgttm-sa-02.json` from this folder.
  It holds the model answers. Never put it under `public/`.
- If you change a question in `js/written-content.js`, change its model answer in the marking guide and load it again.
- Slide 1 presenter video and narration for slides 2-25 are in (27 Dec 2026), with `data-cue-sec` pinned to the recordings.
- Scripts: `NZGTTM-SA-02-narration-scripts.md`, for any re-recording.
- Slide 6's recording had a stray "Okaying after it" at the end; it was trimmed.

Things for Craig and Joseph to check (Sela choices, not NZGTTM or legal requirements):
- Slide 3: "long-term" means more than 28 days. The NZGTTM gives no number.
- Slide 11: the new Sela long-term checks L1-L6, and the new form SELA-FRM-2026-002 (public download in `downloads/`).
- Slide 9: the month 9 prompt before a TSL reaches 12 months.
- Slide 15: a second person at night on the open road unless the safe work method allows lone work. Check it matches Sela's current method.
- Slide 21: the 10-minute step in the escalation ladder, and Sela operations as 027 267 7264.
- Slide 8 already covers the Health and Safety at Work Amendment Act 2026, with a note that it takes effect on 1 April 2027. On or after that date, remove the "until then" wording from the slide and its narration.
- All sites and scenarios are invented for teaching.
- On sale at $145 + GST, Stripe price `price_1Ur1280flJvw3UeNL0o7oI8H` (27 Dec 2026). Confirm in Stripe: NZ$145, one-time, tax exclusive.

Deploy: hosting, firestore:rules and functions:notifyOnWrittenAssessment; then `node scripts/sync-courses.js`; then load the marking guide.
