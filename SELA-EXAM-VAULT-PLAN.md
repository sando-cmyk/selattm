# Sela Implementation Exam & Blueprint Vault — Plan

Status: PLAN ONLY (nothing built). Drafted 30 Nov 2026 alongside BOOK-02.

## What the book promises (Chapter 8)

1. Go to **Sela Skills (selaskills.com)**.
2. Register a free account.
3. Enter the seven Sela Field Question answers and pass the short **Sela Implementation Exam**.
4. The vault unlocks: **Master Context Markdown Blueprints**, **multi-LLM cross-examination
   templates**, and the **structural guides** for turning ideas into live systems.
5. Exam answers must not be easy to spoil, so nothing that grades the exam may ship to the browser.

Today none of this exists. The book's two "Go to Sela Skills" links point at selaskills.com,
which isn't connected to this site yet.

## Design in one line

A new `/skills/` area on the existing Firebase site. It reuses the site's accounts (login.html),
grades everything in a Cloud Function, records the pass in Firestore, and gates vault files in
Storage on that record. It uses the same `firestore.exists()` pattern storage.rules already uses
for admins.

## Learner flow

| Step | Page | What happens |
|---|---|---|
| 1 | `/skills/` (selaskills.com lands here) | Explains the vault. "Sign in / Register" goes to login.html and returns here. |
| 2 | `/skills/` signed in | Seven Field Question boxes, prefilled from the book's `sela-field-answers-v1` localStorage if present (same browser). |
| 3 | Submit answers | Callable `checkFieldAnswers`: lenient match per question. Pass all 7 → unlocks the exam. Failures name the question numbers only, never the expected answer. |
| 4 | `/skills/exam.html` | Callable `startSkillsExam` returns ~10 questions drawn from a bank, with no answers. Learner answers, then `submitSkillsExam` grades. |
| 5 | Pass (≥ 80%) | Function writes `vault_access/{uid}`. Page shows the vault. |
| 6 | `/skills/vault.html` | Lists the files. Downloads come straight from Storage, allowed by rules only when `vault_access/{uid}` exists. |

## Field Question checking (step 3)

The answers are printed in a free book, so this is a reading check, not security. Use
normalised keyword matching (lower-case, strip punctuation) and accept reasonable wording:

| Q | Accept if it contains |
|---|---|
| 1 | whitebait (+ fritter) |
| 2 | rock / stronghold / place of safety **and** Gael / mum / mother |
| 3 | karmic propagation |
| 4 | RISS (or Roading Industry Support Services) |
| 5 | search engine |
| 6 | Holyfield |
| 7 | brush (them) aside / brushed aside |

The key lives only in `functions/` (or an admin-only Firestore doc), never in `public/`.

## The exam (step 4): the real gate

- **Bank:** 25–30 questions written by Craig/Joseph. Applied, not recall: "which file would you
  update when pricing changes", "how would you cross-examine model A's output with model B", "what
  belongs in a master context file vs a chat thread". Mostly multiple-choice, plus 2–3 short
  scenario picks.
- **Draw:** 10 random questions per attempt, with shuffled options. The server keeps
  `skills_exam_attempts/{attemptId}` holding the drawn IDs, so the client can't pick its own.
- **Grading:** server-side only, pass mark 8/10. The result shows the score and which topics were
  missed, not the right answers.
- **Limits:** 3 attempts per 24 h per account. Each attempt expires 60 min after it starts.
- **Record:** on pass, write `vault_access/{uid}` `{ passedAt, score, attemptId }`, plus an
  `attempts` entry so it shows in admin like other courses.

## The vault (steps 5–6)

- Storage path `vault/sela-blueprints/v1/{file}`. New storage.rules block:
  read if `request.auth != null && firestore.exists(/databases/(default)/documents/vault_access/$(request.auth.uid))`,
  no client writes (admins upload in the console).
- Firestore `vault_access/{uid}`: owner and admins can read; no client writes, since only the
  function creates it.
- Version the folder (`v1/`, `v2/`) so updated blueprints don't break old links.
- Optional: stamp each download with the learner ID (a Markdown front-matter line added by a
  function) so leaked copies can be traced, which backs up the book's "we'll hunt you down" line.

## Content that has to be written (the long pole)

None of the vault content exists in this repo yet. Craig needs to supply:
1. Master Context Markdown Blueprint template(s): company DNA, pricing logic, brand voice, safety theorem.
2. Multi-LLM cross-examination templates: the "never let one contractor mark their own homework" prompts.
3. Structural guide: idea → plain-text spec → live system.
4. The 25–30 question exam bank, with answer key and topic tags.

## Build pieces (in this repo)

| Piece | Where |
|---|---|
| `checkFieldAnswers`, `startSkillsExam`, `submitSkillsExam` callables (region australia-southeast1, like `rcaLookup`) | `functions/index.js` |
| `skills_exam_attempts`, `vault_access` rules | `firestore.rules` |
| `vault/` rule | `storage.rules` |
| `/skills/index.html`, `exam.html`, `vault.html` using the shared header/footer | `public/skills/` |
| Admin: who has vault access, reset attempts | `public/js/admin-*.js` (later) |
| Point the book's links at `/skills/` until selaskills.com is live | `public/books/sela/index.html` |

Deploy: `firebase deploy --only functions,firestore:rules,storage,hosting`.

## Decisions needed

1. **selaskills.com:** (a) add it as a custom domain on the `selattm-ba765` Hosting site
   with a redirect to `/skills/` (recommended: one codebase, same logins), (b) a separate Firebase
   Hosting site, or (c) a registrar redirect only. Who owns the domain registration?
2. **Accounts:** reuse the existing site login (recommended), or keep Skills accounts separate.
3. **Pass mark / attempt limits:** 80% and 3 per day suggested.
4. **Certificate:** should passing produce a Record of Learning / wallet entry like the courses, or just unlock the vault?
5. **Who writes** the exam bank and the vault files, and by when.

## Rough order

1. Decide 1–5 above. 2. Craig drafts the exam bank and vault v1. 3. Build functions and rules,
then test in the emulator. 4. Build the pages. 5. Connect selaskills.com. 6. Update the book's
links and deploy.
