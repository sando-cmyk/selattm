# Task for Claude Code: SELA book page with sign-in, saved answers and admin view

Project folder: C:\Users\overw\Sando's Advisory Ltd\Communication site - Documents\Templates\selattm\selattm
(selattm.com, Firebase Hosting + Firestore). Read COMMANDS-REFERENCE.md and
COURSE-BUILD-SPEC.md for how this project works.

## What this delivers

- https://selattm.com/books/sela/ shows Craig's book "SELA: How an ICU Bed,
  Whitebait Fritters, and an Army of AIs Built a Civil Disruptor" only to
  signed-in users. Free, no purchase.
- Readers answer the seven Sela Field Questions. "Submit my answers" saves
  them to Firestore `book_answers/{uid}` and unlocks "Download your copy (PDF)".
- The first submission also adds a BOOK-02 record to `submissions` (same
  shape as course completions), so it shows on the learner's profile.
- Admins see all answers in admin.html > Book Answers, with a CSV download.

## Step 1: unpack the new files

The zip `selattm-sela-book.zip` (in this folder) contains new files only.
Unzip it into this folder so these exist:

    public/books/sela/index.html
    public/books/sela/sela-founders-edition.pdf
    public/js/admin-book-answers.js

Check none of them overwrote an existing file.

## Step 2: firestore.rules

Add this block inside `match /databases/{database}/documents { ... }`,
next to the `submissions` rule:

    // -- SELA book: Field Question answers (books/sela/) --------------
    // One doc per learner. A learner can create and update only their own;
    // admins can read everyone's (admin.html > Book Answers).
    match /book_answers/{uid} {
      allow read: if request.auth != null &&
        (request.auth.uid == uid ||
         exists(/databases/$(database)/documents/admins/$(request.auth.uid)));
      allow create, update: if request.auth != null && request.auth.uid == uid &&
        request.resource.data.userId == uid &&
        request.resource.data.keys().hasOnly(['userId', 'email', 'name', 'bookId',
          'answers', 'submitCount', 'submittedAt', 'firstSubmittedAt']) &&
        request.resource.data.answers.keys().hasOnly(['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7']);
      allow delete: if request.auth != null &&
        exists(/databases/$(database)/documents/admins/$(request.auth.uid));
    }

The admin check assumes admins are documents in `admins/{uid}` (see
FIRESTORE-LOCKDOWN-PLAN.md). Check how the live rules identify admins and
use that same check if it differs. Also confirm the existing `submissions`
rule lets a signed-in user create a record where `userId` is their own uid;
the book page relies on that.

## Step 3: public/login.html

Find:

    const NEXT_ALLOWED = ["rca.html", "enterprise.html", "learner.html", "wallet.html"];

Change to:

    const NEXT_ALLOWED = ["rca.html", "enterprise.html", "learner.html", "wallet.html", "books/sela/"];

This sends readers back to the book after they sign in (the book links to
/login.html?next=books/sela/).

## Step 4: public/admin.html, add the Book Answers tab

a) In the tab menu, after the "Workplace Assessments" button, add:

    <button class="admin-tab" role="tab" data-tab="book">Book Answers <span class="tab-count" id="tab-count-book"></span></button>

b) Just before `<div class="tab-panel" id="tab-courses" data-tab="courses" hidden>`, add:

    <div class="tab-panel" id="tab-book" data-tab="book" hidden>
      <!-- SELA book Field Question answers (js/admin-book-answers.js) -->
      <section class="panel-card">
        <h2>Book Answers</h2>
        <p class="subtitle">Answers to the seven Sela Field Questions from the SELA Founder's Edition (selattm.com/books/sela/), saved when a learner presses Submit. Select <strong>View</strong> to read a learner's answers.</p>
        <div style="display:flex;gap:10px;margin-bottom:12px;flex-wrap:wrap;">
          <input id="book-answers-search" type="search" placeholder="Search name, email or learner ID..." style="flex:1 1 260px;padding:10px;border-radius:6px;" />
          <button id="btn-refresh-book-answers" class="btn-action">Refresh</button>
          <button id="btn-csv-book-answers" class="btn-action">Download CSV</button>
        </div>
        <div class="table-container">
          <table>
            <thead><tr><th>Learner</th><th>Last submitted</th><th>Times</th><th>First submitted</th><th></th></tr></thead>
            <tbody id="book-answers-tbody">
              <tr><td colspan="5" style="text-align:center;color:var(--text-muted);">Loading...</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>

c) After `<script type="module" src="./js/admin-workplace.js"></script>`, add:

    <script type="module" src="./js/admin-book-answers.js"></script>

## Step 5: check before deploying

- The book page and admin module import `auth` and `onAuthStateChanged`
  from /js/firebase-init.js, and Firestore functions from
  https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js.
  Confirm firebase-init.js exports `auth` and `onAuthStateChanged` and uses
  SDK 10.12.0. If the version differs, change the gstatic URLs to match.
- Check the book page on a ~390px-wide phone view: signed out shows only the
  "Sign in to read the book" panel.

## Step 6: commit and deploy

Show Craig `git status` and the diff for firestore.rules, login.html and
admin.html first. Then:

    git add -A
    git commit -m "SELA book: sign-in to read, answers saved to learner record, admin Book Answers tab"
    git push
    firebase deploy --only firestore:rules
    firebase deploy --only hosting

## Step 7: test live

1. Signed out, https://selattm.com/books/sela/ shows "Sign in to read the
   book", not the book.
2. Sign in with a non-admin test account: you return to the book.
3. Answer all seven, Submit: "Saved to your learner record" and the download
   button appear; the PDF downloads.
4. admin.html > Book Answers (as admin): the test learner is listed, View
   shows all seven answers, Download CSV works.

If Submit says it couldn't save, the rule from Step 2 isn't live.

## Optional: Course Library listing (ask Craig first)

Add to courses-import.json after the book-01 entry:

    {
      "id": "book-02",
      "code": "BOOK-02",
      "title": "SELA: How an ICU Bed, Whitebait Fritters, and an Army of AIs Built a Civil Disruptor",
      "description": "Craig (Sando) Sanders' founder's story of Sela Civil Advisory. Free with a selattm.com account: read online, answer the seven Sela Field Questions and download your copy.",
      "category": "Guides",
      "price": 0,
      "currency": "NZD",
      "status": "active",
      "externalUrl": "/books/sela/"
    },

`node scripts/sync-courses.js` OVERWRITES the live course list with this
file. Before running it, compare courses-import.json with the live
`courses` collection and tell Craig about any differences.

## Notes

- A BOOK-02 entry appears in Results & Certificates after a first
  submission. It's a book; no certificate needs issuing.
- The PDF is a normal hosted file; its link is visible in the page code.
  Fully locking it would need a Cloud Function (not part of this task).
